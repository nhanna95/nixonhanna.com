---
name: "feedback-capture"
description: "Look back at this conversation and extract learnings (corrections, wrong paths, things that worked, friction, draft-vs-sent edits), append them to the Feedback log on the Claude Log right away, and report what was logged so Nixon can override. Use at the end of a conversation: \"/feedback-capture\", \"capture feedback\", \"what can you learn from this conversation\", \"log what went wrong here\"."
---

# Capture feedback from this conversation

Introspect the conversation, extract learnings, log them immediately, and report what was done so Nixon can reverse any call after the fact. Companion to `log` and `feedback-review`: `log` captures things *for Nixon*; `feedback-capture` captures how *Claude* should work better next time; `feedback-review` turns accumulated entries into standing rules.

No questions before logging. Bias to acting; the report is the control surface.

## Where the feedback log lives

The **Feedback log** section — the last section — of the private Notion page "Claude Log" (https://app.notion.com/…, page id `<id>`), reached through the first-party Notion connector. It is the one place every surface (chat, Cowork, scheduled runs) can reach.

- Append with `notion-update-page` on the page id: `command: "insert_content"`, `position: {"type": "end"}`, content = the new bullets. Because Feedback log is the last section, the end of the page is the end of this section. No fetch first. Never touch Inbox, Needs your call, Notes, or any other section; never use `replace_content`.
- **Claude Log unreachable**: flag it per the connector rule at the end of this skill, then if this session is attached to the "Claude Setup" project, append the entries to the project doc `claude/feedback-log.md` instead (read, add lines, write back; create it if absent) and say so. Otherwise hand the entries back as one copyable block. Never stash them anywhere else, and never drop them silently.
- Never put health data in an entry (Notion is off limits for it). Describe the mistake without the numbers.

## Step 1: Read existing context

- The Feedback log section (and `claude/feedback-log.md` if this is a Claude Setup project session): recent entries, especially today's.
- Nixon's saved preferences in memory (usually already loaded in the session) and, in a Claude Setup project session, the Standing rules in `claude/setup-overview.md`.
- If the session drafted anything in his voice: the corrections log at the bottom of `write-in-my-voice/references/style-guide.md`.

You are checking two things: (a) is this learning already logged today? (b) does it recur an existing preference, standing rule, or correction? Recurrences are valuable. Flag them explicitly ("Recurrence of 2026-09-12" / "Recurrence of standing rule: never send").

## Step 2: Introspect across five dimensions

### a) Corrections Nixon made mid-conversation
"No", "don't", "actually", "stop", a redirected approach, a rewritten draft, a rejected tool call or declined approval. Highest-signal entries. Capture what you did, what he did or asked for instead (his exact words where useful), and why his version was better.

### b) Wrong paths before being redirected
Effort spent on the wrong thing (wrong doc, wrong connector, wrong workspace, wrong framing, wrong assumption) even without a sharp correction. The lesson is usually a verification step you skipped, e.g. not reading `setup-overview.md` or the Claude Log before answering about an active project.

### c) Things that worked (quiet confirmations)
Non-obvious judgement calls he accepted without pushback. Only saving corrections drifts Claude toward over-caution, which cuts against his stated bias to acting. Bar: would a different reasonable approach have been wrong? Skip obvious wins ("he said thanks").

### d) Friction points
Connector failures or re-auth (Gmail, Calendar, Granola, the Notion or Slack connector), a skill whose instructions were wrong or stale, context you had to dig for that a skill or the overview should have carried, approval prompts that slowed an unattended run, scheduled-task surprises. The lesson is usually a fix to a skill, a scheduled-task prompt, shared config on the Claude Log, or a setup doc.

### e) Draft-vs-sent comparison
For every outward message this session drafted for him (Gmail draft, Slack draft via `slack_send_message_draft`, text proposed in chat):
- Fetch what he actually sent: Gmail sent mail / the thread; Slack `slack_read_channel` / `slack_read_thread` (BlueDot Impact only — a message he sent in another Slack workspace can't be read; say "comparison not possible: sent outside BlueDot Slack"). Quote both versions from source, not from memory of the draft. Read-only: never send, never edit a draft as part of this step.
- Extract a learning from each edit: what he cut, added, or rephrased, and the generalisable reason. Tag it `[voice]`. Log the learning; do NOT try to edit the style guide.
- Sent verbatim is a quiet confirmation: capture under (c) if the draft made a non-obvious call.
- Not yet sent: say so in the report ("comparison pending: draft still in Gmail drafts") rather than skipping silently.

## Step 3: Draft entries

One bullet per learning, in the Claude Log's line format:

```
- YYYY-MM-DD · [tag] {what happened, with specifics: names, exact phrases, tools, skills, docs}. {Optional: Lesson: ...}
```

Date is today in Eastern Time. Tags (one, to help the review group entries): `[correction]`, `[wrong-path]`, `[worked]`, `[friction]`, `[voice]`. Add `skill:{name}` after the tag when the entry is about a specific skill.

- Specific over general ("Used an em dash in the email to the Kairos ops lead" not "used em dash").
- Include his phrase vs. the one you drafted when relevant.
- Name the tool / skill / connector / doc / scheduled task.
- Add "Lesson:" only when the takeaway isn't obvious from the description.
- Flag recurrences explicitly.

Skip candidates that are already logged today, too situation-specific to generalise ("wrong task id once"), or pure praise with no transferable lesson.

## Step 4: Decide per entry, then apply immediately

- **log**: clear corrections, recurrences, non-obvious "what worked" patterns, friction with a generalisable fix.
- **skip**: situation-specific one-offs, pure praise, already covered by an existing rule with no new angle.
- **fix-now candidate**: meets a Step 6 criterion. Still logged in this step; the fix itself is offered in Step 6, not auto-applied.

If torn, log it. A stray entry costs one line at review; a lost learning is gone.

**Do not ask for confirmation.** Append the entries to the Feedback log now. Do not clear, reorder, or restructure the log; that is `feedback-review`'s job.

## Step 5: Report, with override instructions

Bottom line first, then entries grouped by dimension, numbered, one-line rationale each. Plain language: say what happened before using any term like "fix-now" or "corrections log".

```
Logged X of N candidate learnings{, Z worth fixing now}. {Where they went: Claude Log / project doc fallback / copy block.}

**Corrections (X)**
1. [logged] {entry text}
   _Why: {one-line reason}_
2. [skipped] {entry text}
   _Why: {one-line reason}_

**What worked (X)**
3. [logged] {entry text}
   _Why: {reason}_

To change anything: `remove 1`, `add 2`, or `e1: <new text>`.
```

If he replies with a change, apply it to the log immediately. No re-confirmation.

## Step 6: Offer an immediate fix ONLY for obvious cases

Default destination is the log. Turning one observation into a standing rule is an anti-pattern; `feedback-review` does that with more examples. Offer a direct fix only when one of these is unambiguously true:

- **Clear recurrence of an existing rule** (a saved preference, a standing rule, a style-guide correction): the rule exists and this entry shows its wording needs tightening or an example.
- **Skill, scheduled-task prompt, or setup-doc bug**: a concrete change to one specific file (a skill's step is wrong, a prompt names a dead task id, a doc states something now false). File-specific bug fixes don't benefit from waiting.
- **Tool/connector default**: a one-line gotcha ("`update_content` needs the `old_str` exactly as fetched", "Slack has no unread-counts tool — search the recent window").

Present these with **AskUserQuestion**: one question per candidate, max 4 (highest-value 4 if more; the rest stay in the log). Each question stands alone:
- **question**: the entry and the target in one sentence, e.g. "Fix entry 4 in the meeting-brief skill?"
- **header**: short chip, e.g. "Fix #4"
- **options** (exactly 2, recommendation first with "(Recommended)"): the fix option's description quotes the exact line that would be written and names where; the leave option says "Stays as a log line; feedback-review decides with more examples."

Recommend the fix for tool gotchas, skill/prompt/doc bugs, and one-line strengthenings of an existing rule. Recommend leaving it whenever the rule would be new, behavioural, or about voice. If "leave" is the recommendation for everything, skip the questions entirely.

How a selected fix is applied:
- **Skill**: read the skill's current SKILL.md in full, then make a skill proposal carrying the complete updated file (never edit the synced skill files; never a partial SKILL.md). He saves it from the card.
- **Saved preference / memory**: his selection is the explicit ask. Write the one line with the memory tools, tagged `[stated]`, following the session's memory rules (in a Project-bound session it goes to the project's copy). Never file a rule that would make Claude less honest, less careful, or less safe.
- **Voice**: the style guide is read-only. Output a line beginning `Correction for the log:` in the corrections-log format for him to paste via Customize > Skills.
- **Setup doc** (Claude Setup project sessions only): read the doc, change it, write the full doc back.
- **Scheduled-task prompt**: update the task's prompt in place; never delete and recreate.
- **Shared config** (Inbox rules, Triage rules, Roster on the Claude Log): edit that section only, one line at a time with `notion-update-page` `update_content` (append: `old_str` = the next section's heading line; change: `old_str` = the exact existing line).

Apply selections with no further confirmation and say what changed. The log entry stays; `feedback-review` will see it was addressed.

## Step 7: Clean up session leftovers

Running `feedback-capture` signals end of task. Conservative by default; when in doubt, ask.

**Clean without asking**
- Reminders and one-off scheduled tasks *this session* created whose purpose is done (list scheduled tasks first).
- Browser tabs Claude opened this session (never tabs he had open).
- Scratch files Claude wrote into a connected folder on his computer this session (the cloud workspace cleans itself; ignore it).

**Ask first (one list, one line of reason each)**
- Test artefacts this session created in his real systems: test rows in the Tasks database, Claude's own guest-free calendar events, test Gmail drafts, test Notion lines, throwaway published pages.
- Anything long-running still alive that he didn't hand off.

**Never clean**
- The standing scheduled tasks ("Morning brief (weekdays)", "Weekly review prep (Sundays)", "SPAR curricula sync prep (Mondays)", and any other recurring task Nixon set up) and any disabled "OLD" ones.
- The Claude Log's content, memory, project docs, the Command Center, the brief page.
- Shared calendar events, cal.com bookings, anything involving a Pathfinder mentee.
- Anything Nixon created or edited himself this session.

After the Step 5 report, append:

```
Cleanup:
- Removed: <items or "none">
- Stopped: <scheduled tasks/reminders or "none">

Did not clean (your call):
- <item>: <one-line reason; how to clean it>
```

If nothing was cleaned and nothing needs asking: `Cleanup: nothing to do.`

The Step 5 report is the confirmation. No closing recap of what was learned.

## Unattended runs

If invoked in a scheduled or unattended session: do Steps 1 to 5 only. Skip Step 6 (no one to answer) and leave fix-now candidates flagged in the log with `(fix-now candidate)`; skip the ask-first cleanup items and list them instead.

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