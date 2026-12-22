---
name: "call-debrief"
description: "Debrief Nixon right after an advising or interview call with a grantee/mentee: ask him a short sequence of questions to distill his read while it's fresh, then fill out the writeup template (Read & Strategy) as a draft with gaps flagged. Use when he says \"debrief\", \"just got off a call with X\", \"help me write up the call\", or asks to fill the template after a call."
---

# Call debrief → writeup

Goal: get Nixon's read out of his head within ~15 minutes of the call, before the transcript and the rubric anchor him, then turn it into a filled-in draft of the writeup template he can edit rather than write from scratch.

**What the debrief serves (added Dec 4, 2026).** The course's goal is that a target share of identified potentially exceptional people (PEPs: 4+ on Commitment, Agency and Sharpness) receive a Career Transition Grant (CTG) by a set date ([goal and reasoning](https://app.notion.com/…); fetch it if the wording or date matters, both change). A PEP can't receive a grant they never apply for, so the application is the step Nixon can move on a call. Every debrief of a PEP must therefore leave three things clear: where they stand on a CTG, what is between them and applying, and the next step with a date. For someone who is not a PEP, say so in one line and don't force a CTG angle.

Two principles:
1. **His gut first, evidence second.** Ask for the read before reading him the transcript. The transcript is for checking and quoting, not for forming the view.
2. **Only ask what the transcript can't answer.** Facts the person said on the call come from the transcript/notes. Questions to Nixon are about what he *felt*, *judged*, or *knows about the ecosystem* (warm intros, BlueDot's menu, his voice).

## Step 0 — Gather inputs (silently, before asking anything)

- **Template:** `claude/writeup-template.md` in the attached project. If the project has no template, ask once for one or use the section list below.
- **Rubric:** `cases-rubric.md` (CASES: Commitment, Agency, Sharpness, Expertise, Strategic clarity — score 1–5, quote the rubric level).
- **Background:** `grantee-dossiers.md`, any `claude/<name>-call-sheet.md` prep doc, `bluedot-strategy.md`, `work-trial-brief.md` (or whatever the equivalent brief is for the engagement).
- **Transcript/notes:** check, in order — a `claude/<name>-call-transcript.md` project doc; Granola (`get_meetings` for today, then `get_meeting_transcript` — the BlueDot account only; a call recorded on the old <old-university-email> Granola account isn't reachable, so treat it as "no transcript"); a file Nixon attached. If none exists yet, ask him to paste notes or say "no transcript" and proceed from memory — don't block on it.
- **CTG status:** look up whether they already have a CTG application or grant: Airtable Grants base `<app-id>`, Applications `<tbl-id>`, rows with `Program code` = `CTG`, matched on email. Read status fields only (`Submitted at`, `Stage`, `Decision`). Also note from the transcript whether a CTG came up and what they said about it. If the lookup fails, say "CTG not checked: {error}" rather than guessing.
- **Prior example:** if a finished writeup for another person exists (e.g. `claude/<firstname>-writeup.md`), read it for tone, depth, and the `⚑ NIXON:` flag convention.

Tell him in one line what you found ("Got the transcript from Granola, the template, and the rubric — starting the debrief") and go.

## Step 1 — The debrief (AskUserQuestion, one round at a time)

Use AskUserQuestion with 1–3 questions per round, options where they help him move fast, always leaving room for free text. Keep his answers verbatim in a scratch file as you go — they are the [stated] evidence for section 2 and the voice for section 4. Don't summarise back after each answer; just ask the next one. Skip any question the transcript or his earlier answers already settle.

**Round 1 — Gut read (ask before anything else)**
- "In one honest sentence, what's your read? Strong at ___, weak at ___, over/under-estimating ___." (No "impressive.")
- "What's the one thing that made you sit up — and the one thing that worried you?"

**Round 2 — Bell ring & constraint**
- "If it goes well, what are they doing full-time in 12 months? Name the org/role/mission, not the category."
- "Binding constraint: identification, activation, capital, or direction? Why not the others?" (Offer the four as options.)
- "Is their current direction right, half-right, or wrong?"

**Round 3 — CASES**
For each axis, give your provisional score from the transcript with the rubric line you'd quote, and ask: "Agree, or nudge up/down — and what did you see in the room that supports it?" Do all five in one or two rounds. Specifically probe the borderline ones and any axis the call didn't actually test (e.g. Sharpness when no pushback was given) — ask him to own that gap rather than pad it.

**Round 3b — CTG (ask when CASES puts them at or near PEP; skip if they already have a grant or an open application)**
Open with the facts you already have (application status, and whether the CTG came up on the call), then ask:
- "CTG: should apply now, should apply after ___, or shouldn't / can't?" (Offer as options.)
- "What is actually between them and applying? The bar (evidence of commitment too thin), the want (not ready to leave their job, no clear plan for the time, grant is the wrong shape), a hard block (visa, eligibility), or nobody has asked them yet?"
- "What would move them, and is that something the course could do for every PEP, or only you one-to-one?" (The goal is meant to be hit in a way that scales, so capture this even when the answer is "only me".)

**Round 4 — Strategy inputs only he has**
- "Which one or two named problems should they attach to?"
- "Who should they talk to — and for each, warm or cold, and who at BlueDot makes the intro?"
- "From BlueDot's menu (intros, advising cadence, funding top-up/extension, campus stint, programs): what would you actually offer? Anything you'd explicitly *not* offer?"
- "What's the alternative path you considered and rejected?"

**Round 5 — The conversation**
- "If you had to make the case to them in three sentences, in your own voice, what would you say?" (Capture verbatim; this becomes 4a.)
- "Where will they push back hardest?"
- "What would you ask them to commit to, by when?" For a PEP who should apply and hasn't, offer "apply for a CTG by {date}" as the default answer. If he picks something else, ask why not the application and keep his reason verbatim.

**Round 6 — Gaps**
- "What didn't you get to in 45 minutes? Who would you ask to verify?"
- "Confidence: low / medium / high — and the single thing that would most change your mind?"

Stop early if he says "just write it" — fill what you have and flag the rest.

## Step 2 — Fill the template

Write `claude/<firstname>-writeup.md` to the project (`project_write`, `present_to_user: true`). Rules:
- Follow the template section-for-section (0 Bottom line → 1 Who they are → 2 CASES table + what CASES misses + weaknesses + overall read → 3 Strategy a–f → 4 Conversation a–d → 5 Open questions → Appendix evidence log). Delete the italic guidance text.
- **Every claim traces** to the transcript, the dossier, or something Nixon said in the debrief. Quote verbatim in the evidence log and cite the source in the header line.
- His debrief answers are the spine; the transcript is the evidence. Where his read and the transcript disagree, keep his read and note the tension in a flag.
- Mark judgment calls, gaps, and things only he knows with `⚑ NIXON N:` blocks; star (★) the 3–5 that matter most and count them in the draft banner. Section 4a is always his voice — if he didn't give it, flag it rather than inventing it.
- Score conservatively; say explicitly which axis is under-evidenced.
- **CTG line in the bottom line**, for every PEP or near-PEP: `CTG: {has one / applied / apply now / apply after X / no} · blocker: {bar / want / hard block / not asked} · next step: {what} by {date}`. In section 3, say whether the CTG is the route to full-time for them; if the recommendation is something else, state why not a CTG (put the CTG path in 3f). These are his judgments from Round 3b: if he didn't give them, use a ★ `⚑ NIXON` flag, never your own guess. If they are a PEP and the CTG never came up on the call, flag that with a ★ too.
- Target 2–3 pages. Bottom line ≤ 5 lines. No hedged recommendations — pick one and put the alternative in 3f.
- Header: internal to BlueDot, Nixon Hanna, date, interview time, observer, sources used. Note if internal check-in notes were *not* used (firewall).

## Step 3 — Hand back

SendUserFile the draft, then a short message: bottom line in two lines, the CTG line, the ★ flags he must resolve, and one suggested Slack ping if there's a question the team can answer faster than he can. Offer to append the transcript as a project doc if it isn't one yet. Add a one-line entry to `log.md` if the project keeps one.

**CTG invite in the follow-up.** When his answer is "apply now" and they haven't applied, the follow-up email draft to the person carries the invite to apply, written in his voice (`write-in-my-voice`) and following the CTG-invite rules in `scouting-call-followup`: fetch the [Invite PEP to apply for a CTG](https://app.notion.com/…) template for current wording and links, never use the *Invite* button, and leave the `Invite to apply for CTG?` field to that skill after the email is sent. When his answer is "apply after X", the draft names X and the date instead.

Do not send anything to Slack or email — drafts only.

## Which connector for which workspace

*(Shared block, identical in every skill that touches Notion, Slack, Airtable or tasks. Last revised 2026-10-09, rev 5 — new account.)*

Every connector is first-party and signed in as **nixon@bluedot.org**:

| What | Connector | Notes |
| --- | --- | --- |
| **Claude Log** (private page) | Notion | https://app.notion.com/…. Read with `notion-fetch`; edit one line at a time with `notion-update-page` (`update_content` / `insert_content`), never `replace_content`. |
| **Tasks** (private database "My Tasks") | Notion | data source `collection://<id>`. Read with `notion-query-data-sources`, create with `notion-create-pages`, change with `notion-update-page` `update_properties`. Replaces Google Tasks. |
| **Weekly Reviews** (private parent page) | Notion | https://app.notion.com/… |
| BlueDot team pages | Notion | same connector — the workspace is BlueDot's, so the three pages above must stay **private**; never move or share them. |
| Slack | Slack | **BlueDot Impact only.** MAIA, Kairos, AIS Groups and SPAR Slack are not connected — don't look for them. No unread-counts tool: search the recent window. |
| Mail · Calendar · Drive · Granola | Gmail · Google Calendar · Google Drive · Granola | nixon@bluedot.org. Calendar also carries the subscribed `<personal-gmail>` and `Meetings` calendars; **Cal.com bookings are read from their copies on `Meetings`**. Personal Gmail, hello@nixonhanna.com and MIT mail are not visible. Granola holds only meetings recorded on the BlueDot account. |
| BlueDot operational data | Airtable | BlueDot's bases (Applications, Course runner, CRM, …). Not the SPAR Reading Groups base or any MAIA base. |

Not part of the setup, ever: the personal Notion workspace and old Claude Log, Google Tasks, the (multi) connectors, Cal.com's connector. Never route anything to them or report them as missing.

## When a connector is broken — always say so

*(Shared rule, identical in every connector-using skill. Last revised 2026-10-09, rev 2.)*

A connector is **broken** when a tool this skill relies on is missing from the session, returns an error (expired or rejected token, `unauthorized`, a timeout, a 5xx, a rate limit that survives one retry), or returns not-found for something that certainly exists (the Claude Log, the Tasks database, the primary calendar). **No data is not broken:** an empty inbox or no meetings today is a normal result. Something listed as not part of the setup (Cal.com's connector, the retired connectors) is never broken — don't mention it.

Whenever a connector is broken, every time, with no exceptions for unattended or scheduled runs:

1. **Flag it where Nixon will read it.** One line beginning `⚠️ Connector problem:` that names the connector, says what failed in the tool's own words, says what this run therefore could not do or check, and gives the fix. In a chat reply it goes at the top, before the results. When the skill renders a page or file, follow that skill's own placement rule for the page **and** repeat the line in the chat or delivery message.
2. **Never go quiet.** Do not silently skip the step, do not quietly substitute another source (if a fallback is used, say so and why), and never present partial results as complete.
3. **Do not flail and do not repair.** One retry at most. Never reconnect a connector, edit settings, or touch credentials; fixing it is Nixon's move.

Fix to name in the flag: claude.ai → Settings → Connectors → reconnect that connector. For the Claude Log or Tasks database, a not-found means the page was moved, renamed or deleted — say that rather than "Notion is down".