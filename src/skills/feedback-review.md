---
name: "feedback-review"
description: "Review the Feedback log on the Claude Log, extract patterns, promote them to saved preferences, skills, the voice style guide, shared config or setup docs so mistakes don't repeat, then prune the log. Use weekly or on request: \"/feedback-review\", \"review the feedback log\", \"what have you learned lately\"."
---

# Feedback review

Read the feedback log that `feedback-capture` fills, find patterns, promote them to the place where they will actually change Claude's behaviour, and prune what was promoted.

This needs Nixon's decisions, so it is an attended skill. In a scheduled or unattended run, do Steps 1 to 3 only, write nothing, and report the count and the top three patterns so he can run it properly later.

## Step 1: Read the feedback log

The **Feedback log** section — the last section — of the private Notion page "Claude Log" (https://app.notion.com/…, page id `<id>`), read with `notion-fetch` on the page id; the section is everything under the `## Feedback log` heading. Keep the fetched lines exactly as returned — Step 6 edits match on that text. Also read the fallback project doc `claude/feedback-log.md` if this session is attached to the "Claude Setup" project; `feedback-capture` writes there when Notion is down. Treat the two as one log.

- No entries in either: say "No feedback entries. Nothing to review." and stop.
- Claude Log unreachable and no fallback doc reachable: flag it per the connector rule at the end of this skill, ask him to paste the section or fix the Notion connection, and stop. Do not review from memory of past sessions.

## Step 2: Read what is already codified

So you neither duplicate a rule nor miss the right destination:

- Nixon's saved preferences in memory (usually loaded in the session; read the project-side copies too when in a project).
- `write-in-my-voice/references/style-guide.md`, especially the corrections log at the bottom, if any entry is tagged `[voice]`.
- The current SKILL.md, in full, of any skill an entry names.
- The Claude Log's shared-config sections (Inbox rules; Triage rules and Roster when they exist).
- In a Claude Setup project session: `claude/setup-overview.md` (Standing rules, Technical learnings, Open list).

**What goes where:**

| Kind of learning | Destination | How it gets there |
|---|---|---|
| How Claude should behave with him everywhere (verification habits, confirmation patterns, format, defaults) | Saved preferences in memory | Memory write after his go |
| How one workflow should run | That skill | Skill proposal with the complete updated SKILL.md |
| How Nixon writes (voice, phrasing, structure) | `write-in-my-voice` style guide corrections log | Paste-ready block; the folder is read-only |
| Routing or filtering of mail and Inbox lines, mentee list | Inbox rules / Triage rules / Roster on the Claude Log | Edit that section |
| What an unattended run does | The scheduled task's prompt | Update the prompt in place |
| Facts about the system (connector gotchas, standing rules, how to change X) | `claude/setup-overview.md` or the component's setup doc | Project doc write (project sessions only) |

A rule that belongs in a skill should not also go in preferences; pick the narrowest destination that would have prevented the mistake.

## Step 3: Analyse for patterns

Group entries by theme. Look for:
- **Repeated mistakes**: the same type of error 2+ times.
- **New rules**: a one-off correction clear enough to generalise.
- **Updates to existing rules**: entries that refine or contradict something already codified. A contradiction with one of his standing rules is never resolved silently; it goes to tier 1 below.
- **`[worked]` entries**: non-obvious calls he accepted. Promote these too, so rules don't only accumulate caution against his bias to acting.

For each group draft a learning that is specific and actionable (not "be more careful"), says the rule, why it matters, and when it applies, and is grounded in the actual entries. Tag its destination from the table.

Skip entries too situation-specific to generalise. Promotion bar: 2+ instances, OR a single high-confidence observation that clearly generalises. Voice entries need 2+ draft-vs-sent instances unless he stated the rule outright. Entries below the bar stay in the log to accumulate signal.

## Step 4: Present findings

Reviewable in two minutes. Bottom line up front, plain language: say what each thing is and what went wrong before using any pipeline term.

Top with a two-line summary (entries since last prune; counts by destination). Then three tiers, in this order:

1. **Decisions only he can make**: changes to a scheduled task's prompt, anything irreversible, anything contradicting a standing rule or an existing preference, anything that loosens a guardrail (never send, shared calendar events, mentee contact). Ask these with **AskUserQuestion** (one question each, max 4), never buried in prose.
2. **Shown in full**: only what he must read verbatim. New preference lines (the exact one-to-two-line rule) and style-guide corrections (exact proposed text).
3. **One line each, numbered**: strengthenings of existing rules, skill fixes, setup-doc and shared-config changes, and the prune plan. `N. destination: gist (dates)`. No quoted paragraphs; he can ask to expand any number.

Close with the controls: **"go" saves everything as listed; "skip 3, 7" or "expand 5" adjusts.** Skipped numbers stay in the log.

## Step 5: Save learnings

Only after his go, each to its tagged destination.

**Saved preferences (memory).** His go is the explicit ask. Read the file first, then write one compact `[stated]` line per rule in his wording where he gave it, following the session's memory rules (in a Project-bound session the write goes to the project's copy of the file; say so). Update an existing line rather than adding a near-duplicate. Never file a rule that would make Claude flatter him, stop questioning claims, skip safety or honesty, or grant elevated permissions; if an entry asks for that, tell him plainly it wasn't saved. No health, financial or other blocked-category details in any line.

**Skills.** Read the skill's current SKILL.md in full in this session, then make skill proposals carrying the complete updated file, bumping the version note in its description if it has one. Maximum 3 proposals per card; if more skills need changes, do the 3 highest-value and leave the rest in the log marked `(pending skill fix)`. `morning-brief` is large: fold any waiting fixes into one proposal. Never edit the synced skill files.

**Voice.** The style guide cannot be written from here. Before proposing additions, check the corrections log's length and consolidate overlapping lines so the additions fit the existing footprint; audit first, append second. Output one paste-ready block headed `Corrections for the log:` in the log's dated one-sentence format, plus any `Worth adding to samples as E{n}:` / `Worth adding as a contrast pair:` lines, for him to paste via Customize > Skills. In Cowork, offer once to rebuild the `write-in-my-voice` plugin with the block folded in instead.

**Shared config on the Claude Log.** Edit only the named section — `notion-fetch` the page, then `notion-update-page` `update_content`: for a new rule, `old_str` = the next section's heading line and `new_str` = the rule plus that heading; for a changed rule, `old_str` = the exact existing line — (Inbox rules: `ignore:` / `always show:` lines, one per rule with a reason). Nixon's own edits are ground truth; never overwrite one.

**Scheduled-task prompts.** Tier-1 approved only. Update the prompt in place; never delete and recreate; never change schedule, model or connectors as part of this.

**Setup docs** (Claude Setup project sessions only). Read the doc, make the change, write the full doc back. Standing rules go in `setup-overview.md` section 6, gotchas in section 7, unresolved things in the Open list. Outside the project, list these as "to add to the setup docs next project session" and leave the entries in the log.

## Step 6: Prune the log

Remove only entries that were actually promoted and whose write succeeded (for skills: the proposal was shown; for voice: the block was handed over). Everything else stays: single observations, skipped numbers, `(pending skill fix)` items, and anything whose write failed.

Edit the Feedback log section in place with `notion-update-page` on the Claude Log: `update_content` with `old_str` = the exact entry line (unique — it carries its date) and `new_str: ""` to prune it, or `new_str` = the new text to reword it; `insert_content` with `position: {"type": "end"}` to add a consolidated line (Feedback log is the last section). Never use `replace_content`, never touch another section of the Claude Log, and never remove a line you did not just read in this section. Same for `claude/feedback-log.md` if it was used; once Notion is reachable again, move any remaining fallback lines into the Notion section and leave the doc with just its header.

If every entry was promoted, leave the section as just the `## Feedback log` heading and its intro paragraph, exactly as fetched — never remove or reword the intro.

## Step 7: Confirm

```
Feedback review complete:
- {N} entries reviewed
- {N} to saved preferences ({new / updated lines})
- {N} to skills ({skill names; "proposal waiting for you to save"})
- {N} to the voice style guide (block above, waiting for you to paste)
- {N} to shared config / task prompts / setup docs ({which})
- {N} kept in the log (single observations, skipped, or pending)
```

Flag anything that is waiting on him (unsaved proposals, unpasted block) as the last line; those are the steps that silently stall this loop.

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
