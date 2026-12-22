---
name: "pangram-hill-climb"
description: "Hill-climb a writing skill or a single draft against Pangram's AI detector: score, diagnose flagged passages, revise, rescore. Use for \"pangram check\", \"does this read as AI\", \"hill climb write-in-my-voice\"."
---

# Pangram hill-climb

Pangram is the score. The goal is writing that reads like Nixon wrote it, with Pangram as an outside check that the skill's own audit can't give. A lower score reached by making the writing worse is a failure, so every change has to pass the source skill's own audit as well.

Two modes. Pick from the request; if it names a skill, use skill mode.

- **Skill mode**: improve a writing skill (default target: `write-in-my-voice`) so its drafts score better in general.
- **Draft mode**: get one specific draft to pass before it goes out.

## The tool

`mcp__Pangram_MCP__check_for_ai` with `text`, `include_segments: true`, default model (`pangram-4`). If it returns a processing state with a `task_id`, poll with that `task_id`; never resubmit the text (each submission is charged).

Fields that matter in the result:

- `prediction_short` and `headline`: the overall label.
- `fraction_ai`, `fraction_ai_assisted`, `fraction_human`: shares of the text, 0 to 1. `fraction_ai` is the number to climb down.
- `windows[]`: passages with `text`, `label`, `confidence` (Low / Medium / High), `word_count`, and `humanizer_score`.

Read windows by confidence. A greeting or sign-off of a few words comes back Low confidence whatever it says, so ignore Low windows and work on the High ones.

Never call `check_for_similarity` here; it is a separate charged analysis for plagiarism, which is a different question.

## Before any call

1. **Cost.** Every check is charged to Nixon's Pangram credits. Say the planned number of calls in one line before starting (skill mode: about 15 to 20; draft mode: at most 4), then stay inside it. If the budget runs out, stop and report rather than asking for more mid-run.
2. **Confidentiality.** Pangram is a third party. Do not send text containing information about applicants, participants, grantees, job candidates or donors. Replace names and identifying details with placeholders first (keep the same length and shape so the score still means something), or skip the check and say why.
3. **Where this doesn't belong.** Do not use the revise loop on work where the rules require unaided writing or disclosure of AI help (coursework, applications that ask for his own writing). A check-only score is fine there; revising to pass is not. His personal blog posts are his own drafting, so they only ever get a check, never a rewrite.

## Skill mode

1. **Read the target skill** in full, including its reference files and any corrections log.
2. **Calibrate on his real writing.** Score two or three real samples from the skill's own evidence (for `write-in-my-voice`, from `references/samples.md`, names replaced). This is the ceiling: if his real emails come back flagged, Pangram is not informative for that format, so stop and report that instead of climbing. Record the human baseline `fraction_ai`.
3. **Build a test set.** Six realistic prompts that cover the skill's main situations (for `write-in-my-voice`: logistics with a collaborator, a favor request, a reply fixing a mix-up, cold outreach, a Slack request, a pushback). Invent the people and facts. Aim for drafts of 80 words or more where the situation allows, because short text gives Low-confidence results. Set two prompts aside as held-out; do not look at their windows while diagnosing.
4. **Baseline.** Follow the target skill exactly to draft each of the four working prompts, then score each. Record `fraction_ai`, the label, and the High-confidence windows.
5. **Diagnose.** Look across the High windows for what they share, then compare against the real samples from step 2. Name the difference in terms of the writing (for example: every paragraph resolves neatly, reasons are complete and balanced, nothing is left unexplained, no detail only he would know). Write down one hypothesis.
6. **Change the skill, not the text.** Turn the hypothesis into one general instruction for the target skill. A rule that only fixes one test draft is overfitting; a rule you would not want applied to every draft is wrong.
7. **Regenerate and rescore** the four working prompts with the changed skill. Keep the change only if mean `fraction_ai` drops and every draft still passes the target skill's own audit. Otherwise drop it and try a different hypothesis.
8. **Repeat** steps 5 to 7 for at most three rounds, or until the mean is within reach of the human baseline.
9. **Held-out check.** Score the two held-out prompts with the original and the final skill. If the gain doesn't show up there, say the result is probably overfit.
10. **Deliver** the kept changes as proposed edits to the target skill's SKILL.md (for `write-in-my-voice`, add dated lines under "Recent corrections and samples"; its reference files can't be changed from chat). Nothing is changed until Nixon saves the proposal.

## Draft mode

1. Score the draft.
2. If the label is human and `fraction_ai` is at or below 0.1, report the score and stop. (0.1 is a starting threshold; replace it with the human baseline from a skill-mode run once one exists.)
3. Otherwise revise only the High-confidence windows, following the rules below, and rerun the audit of whichever skill produced the draft.
4. Rescore. At most three revision rounds.
5. If it still doesn't pass, stop. Hand back the best-scoring version that passes the voice audit, say plainly that it is still flagged, and offer the route that works best: he types a rough version himself and gets a light edit.

## How to revise

What moves the score honestly:

- **More of his own words.** A rough dump from him, lightly edited, beats any amount of rewriting. Ask for one when a draft is stuck.
- **Specifics only he has.** A real detail, number, or aside in place of a general statement. Never invent one; ask.
- **Shape copied from a real sample.** Take the closest real sample's paragraph lengths, where the ask sits, and what it leaves unsaid, and rebuild the draft on that frame.
- **Cut the connective tissue.** Sentences that only smooth a transition or complete a thought the reader could finish.

What is off the table, because it games the detector and makes the writing worse:

- Deliberate typos, odd punctuation, swapped characters, or random synonym swaps.
- Humanizer or paraphrasing tools. Pangram scores for this separately (`humanizer_score`), and a rising value means the revision is going the wrong way.
- Changing facts, commitments, names, dates, or the ask.
- Adding opinions or personal details he didn't supply.

## Report

Bottom line first, then a small table.

- Skill mode: human baseline, mean `fraction_ai` per round on the working set, held-out before and after, the rules kept and dropped with the reason for each, calls used.
- Draft mode: score per round, the final label, the final text, calls used.

Present every result as evidence about how the text reads, not as proof of who wrote it. State what was not tested.

## What is known so far

- 2026-12-14 probe: one 140-word logistics email drafted from the `write-in-my-voice` style guide scored `fraction_ai` 1.00, label AI, with the body window at High confidence and `humanizer_score` near 0. So his surface habits (FYSA, stated defaults, parenthetical reasons, `Best,`) do not by themselves move the score. One sample only; no human baseline has been run yet, so step 2 of skill mode is still the first thing to do.