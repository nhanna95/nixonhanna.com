---
name: "question-requirements"
description: "Cuts a BlueDot task, plan or system down to what its goal can't survive without, then shows the cuts for veto. Use for \"question the requirements\", \"strip this down\", or scope creep."
---

Adapted from Ben Lukszys's question-requirements skill (CC0) and BlueDot's principle "What is the goal?": question every requirement, delete, simplify, speed up, and only then automate. This skill does the first two steps only.

Subtract only. Never build here.

Default is delete. A part survives only if a specific person needs it to make a decision or get something done, and the goal fails without it. "Nice", "expected", "standard practice", "we've always had it", "cheap to add with AI", "unsure" all mean delete.

## 1. Goal

Infer the goal of this task. Scope = the task itself, not Nixon's broader priorities.

Gather context only until the goal is clear enough to judge what survives. Start with the prompt + conversation. If the task is one of Nixon's projects and the goal is still ambiguous, check the Claude Log (https://app.notion.com/…) and follow its linked goal/handover pages, then the project page. Stop as soon as the goal is clear.

Write two lines, outcomes not actions, with the proposed solution dropped:

- `Goal: <outcome> so that <why>.`
- `Success: <what we'd observe, or the metric, if it worked>.`

Goal still unclear after gathering → make it a crux in step 2.

## 2. Cruxes

Crux = an answer that changes what survives. Everything else is an assumption.

One `AskUserQuestion` call, max 4 questions, one decision per question, recommended option first and marked (Recommended). More than 4 cruxes → keep the 4 most load-bearing, rest become assumptions. Max one follow-up batch.

## 3. Requirements

Numbered, one sentence each, yes/no verifiable. For each, name who needs it and for what decision or action. No named person, or the goal doesn't fail without it → cut. Unsure → cut.

## 4. Delete

Decompose the implied output into components (sections, steps, form questions, automations, meetings, approvals, recurring reports). Per component: does the goal fail without it? No → delete. Unsure → delete.

Repeat passes until one pass deletes nothing.

Then add back ~10% of the deleted count: the cuts you doubted most. Mark them [+]. If nothing is worth adding back, you did not delete enough. Go again.

## 5. Output

Inline only. Open with Nixon's BLUF format:

**[Action requested]** Veto any cuts or say go — recommendation: <go / go with listed add-backs>.

Then:

1. **Goal** — the two lines from step 1.
2. **Minimal output** — surviving components, one line each, add-backs marked [+].
3. **Deleted** — component + reason ≤5 words. If someone else built it or relies on it, name them so they can be told (no hot potatoes). Nixon vetoes here.
4. **Assumptions** — guesses instead of asks.
5. **Riskiest assumption** — the one most likely to sink the goal, and the cheapest way to test it before building.

Wait for go. Record as decided only what Nixon's answer literally settles; everything else stays open. After go, offer once to log the scope decision in Claude Log Notes tagged [decision].