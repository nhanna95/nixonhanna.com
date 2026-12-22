---
name: "email-inbox-cleanup"
description: "v2.1 — Triage the Gmail inbox (nixon@bluedot.org) — archive zero-action mail under a Claude/archived label, draft (never send) replies, turn real asks into My Tasks rows, honour Inbox rules, check Ramp before archiving receipts. Also runs inside the weekday morning brief (brief mode). Use for \"clean up my inbox\", \"triage my email\", \"what needs a reply?\""
---

# Email inbox cleanup

Runs on the Gmail connector, which is the **nixon@bluedot.org** mailbox. Personal mail (<personal-gmail>, hello@nixonhanna.com, MIT) is not visible here unless forwarded in, so this triages the BlueDot inbox only. It runs two ways: **interactive** (Nixon asked in chat; he is present, so a run may ask him about security alerts at the end) and **brief mode** (inside the unattended weekday morning brief — see the Brief mode section, which overrides the steps below where they differ).

## Guardrails (non-negotiable)

- **Draft, never send.** Gmail drafts only (`create_draft`). Never `send_message`, `reply`, or `forward`. Slack: nothing is sent either.
- **Archive is the only "done" action** — remove the `INBOX` label (`unlabel_thread`) and add `Claude/archived` (`label_thread`). Never trash, mark as spam, unsubscribe, create Gmail filters, or mark as read.
- **Never archive:**
  - starred threads, and anything matching an `always show:` Inbox rule;
  - anything where a real person is waiting on Nixon's answer — including Slack DM notification emails until the Slack thread shows his reply (see Slack notifications);
  - anything involving money beyond a receipt: invoices, refunds, payment-due notices, statements, reimbursement requests, and **any mail from payroll, benefits or retirement providers**, even when it reads like marketing — list it instead;
  - legal, tax or account-security mail (terms/privacy updates, data-breach notices, sign-in and new-device alerts) — except security alerts Nixon confirms in this run (step 7);
  - a receipt or travel confirmation that matches a Ramp item still missing a receipt (step 3);
  - calendar invitations he hasn't answered for a future event;
  - anything you are unsure about.
- **Ramp is read-only here.** Never upload a receipt, edit a transaction, or submit anything; point Nixon at the match and let him ask.

## Steps

1. **Read the Inbox rules.** `notion-fetch` the Claude Log (see the connector table) and take the **Inbox rules** section. Structured rules apply: `ignore: from:<text>` / `ignore: subject:<text>` → that mail counts as zero-action (archive it; Nixon decided it needs nothing from him); `always show: from:<text>` / `always show: subject:<text>` → never archive, always list. Free-text rules: follow their intent when clear, otherwise mention them once in the report. If the Log is unreachable, flag it per the connector rule and continue without rules.
2. **Fetch.** `search_threads` with `in:inbox newer_than:7d` (or the range Nixon names), `pageSize` 50, following `nextPageToken` until done. Previews show only a thread's oldest messages: call `get_thread` on any thread whose classification depends on its latest message (replies, multi-message threads, anything from a person).
3. **Ramp receipt check.** Once per run, before archiving any receipt or travel/booking confirmation, call `ramp_get_attention_feed` (and `ramp_get_missing_items_by_user` if the feed doesn't list missing receipts). A receipt matching a missing-receipt item by merchant and amount (or merchant and date ±3 days) is **kept** and reported as "attach to Ramp?". If Ramp is broken, flag it and archive no receipts this run.
4. **Sort** each thread into exactly one of: **needs Nixon soonest** · **draft-worthy** · **zero-action** · **unsure**. Use the catalogue below.
5. **Archive** zero-action threads strictly per the catalogue and the Inbox `ignore:` rules. Before the first archive, `list_labels`; create `Claude/archived` with `create_label` if it doesn't exist. Every archived thread gets that label.
6. **Draft and task.**
   - **Drafts:** for threads Nixon would plausibly answer by email, draft with the `write-in-my-voice` skill (always — it is installed). Before drafting, search Sent (`in:sent` + the person) for a reply he started in a different thread; if one exists the thread is answered, not draft-worthy. Put `[ … ]` where you would have to invent a fact. Label drafted threads `Claude/drafted` (create it if missing); they stay in the inbox. Cap: 8 drafts per run — list the rest as draft-worthy.
   - **Tasks:** an ask that needs work beyond a reply (send a doc, change a registration, review something) becomes a row in **My Tasks**. Dedup first: `notion-query-data-sources` for open tasks with a similar title. Create with `notion-create-pages`, parent data source `<id>`, properties `Task` (an action in plain words), `Status: "Not started"`, `date:Due:start` (the date the mail implies; otherwise the next weekday — and say in the report that it was defaulted), `Source: "via email-inbox-cleanup — {sender}, \"{subject}\", {YYYY-MM-DD}"`. No tags unless the mail states a hard deadline (then `deadline`). Cap: 5 per run; list the rest. A thread that got a task stays in the inbox unless it is otherwise zero-action.
7. **Security alerts.** Group every sign-in / new-device / passkey alert into one report line ("confirm these were you"). If Nixon confirms in reply, archive exactly those threads; never archive them before.
8. **Daily log.** Add one line to the top of the Claude Log **Daily log** section (newest first; `old_str` = the `## Daily log` heading plus its intro paragraph exactly as fetched, `new_str` = the same plus the line): `- YYYY-MM-DD (Day) · inbox cleanup — archived N, drafted N, tasks N, kept for you N, unsure N`. Never `replace_content`. If the write fails, say so in the report.
9. **Report** (format below).

## Brief mode (inside the weekday morning brief)

The scheduled morning brief runs this skill after its Pathfinder step and before it gathers Gmail, so the brief reads an already-cleaned inbox. Everything above applies, with these differences:

- **Unattended:** ask nothing. Security alerts are never archived (step 7 can't get a confirmation); they become one grouped Needs attention line on the brief.
- **Ramp:** reuse the attention feed the brief already fetched — one Ramp call per run. If Ramp failed, archive no receipts.
- **Caps:** at most 5 drafts and 5 tasks. The brief's own task steps run after this and dedup against these rows.
- **Time box:** about 6 minutes. If it runs out, stop archiving, keep what was done, and the brief says "inbox cleanup partial".
- **No Daily log line of its own** (step 8) and **no chat report** (step 9). Instead hand the brief: the "needs you soonest" items (they become Needs attention items; the brief must not list the same thread twice), one line per draft with its Gmail link, tasks created, and archived counts by group for one grey foot line ("Inbox cleanup: archived N — undo via the Claude/archived label"). The brief adds "inbox: archived N, drafted N, tasks N" to its own Daily log entry and to its delivery message.
- Broken connectors follow the shared rule, flagged on the brief page and in the delivery message.

## Catalogue for this inbox

### Zero-action — archive

- **Calendar mechanics:** accepted / declined / tentative notices; cancellation notices for events already gone from the calendar; "updated video conference" and other self-generated notices (sender nixon@bluedot.org with `SENT`+`INBOX`); invitations for past events; Google appointment-schedule "Appointment booked" confirmations.
- **Cal.com (hello@cal.com):** confirmations, reschedules, cancellations — the booking copies on the `Meetings` calendar are the record. (A cancellation *with a message to Nixon* in it is read first.)
- **Notion digests:** `{name} and N others made updates in BlueDot Impact`, `{names} updated Project: …` — the page is the record.
- **Copies of team outreach:** team@bluedot.org messages where Nixon is only cc'd on a templated note to a participant ("Your BlueDot call").
- **Forkable:** weekly meal suggestions, restaurant-change notices, and "Not Ordered" reminders whose order cutoff has passed. A "Not Ordered" reminder still before its cutoff goes in the report as one line, then is archived next run.
- **Vendor marketing through work tools:** Airtable, Atlassian/Loom, Slack (no-reply@email.slackhq.com product mail), Notion product mail, Claude/Anthropic product launches (no-reply@email.claude.com), LinkedIn editorial and job mail, hotel/airline loyalty newsletters (Marriott Bonvoy and similar), event promos.
- **Receipts and confirmations** (ride, food, software, shipping, own payments) — only after the Ramp check clears them.
- **Expired one-time codes and magic links; out-of-office auto-replies.**
- **Threads already answered** — by Nixon (including in a separate thread or in Slack) or by someone else — verified by reading the thread.

### Slack notifications (notification@slack.com)

These are pointers to Slack DMs and mentions, not the conversation. For each: find the DM or thread in Slack (`slack_search_public_and_private` with the person's name and `after:` the date, or `slack_read_thread`). If Nixon has replied there after the notified message, archive the email. If not, list it under **needs Nixon** as "reply in Slack" with a one-line gist — **never** draft an email reply to a Slack message, and never send in Slack. Pure acknowledgements ("Cool thanks") with nothing owed → archive.

### Notion mentions and comments (notify@mail.notion.com)

`{name} mentioned you in …` / `{name} commented in …` are asks until shown otherwise: read the snippet (and the page if needed). If the meeting or ask has already happened (e.g. a mention on a meeting page for a meeting now in the past with no open question to Nixon), archive; otherwise list under needs Nixon with the page link. Never comment in Notion on his behalf.

### Keep and list

- Mail from a real person, even when it reads like a broadcast — especially participants, applicants and partners (AGISC course, talent-scouting, BlueDot colleagues).
- Unanswered invitations for future events (say "RSVP pending").
- Org mailing lists that carry a deadline, RSVP or ask.
- Security alerts (grouped, step 7). Money mail of any kind beyond a cleared receipt.

When in doubt, keep it in the inbox and list it as unsure with a one-line reason.

## Report

Chat reply, BLUF first per Nixon's style (`[Action requested]` when anything needs him, otherwise `[FYI]`). Then, in order:

1. Any `⚠️ Connector problem:` lines.
2. **Needs you soonest** — one line each: who, the ask, by when, Gmail link (`viewUrl`); "reply in Slack" items marked as such; "attach to Ramp?" matches.
3. **Drafts created** — one line each, with link.
4. **Tasks created** — title, due date (say "defaulted" when it was), and any skipped as duplicates.
5. **Security alerts** — one grouped line asking "were these all you?".
6. **Archived** — counts by catalogue group, no per-thread list unless asked; mention the `Claude/archived` label for undo.
7. **Unsure** — one line each with the reason.

If the Gmail token expires mid-run, the connector rule applies: flag it, stop, and include what had been sorted so far, clearly marked partial.

## Growing this skill

When a run mis-sorts something, Nixon's correction becomes a line here (a catalogue entry or never-archive line), or an Inbox rule on the Claude Log when it is about one sender or subject. Prefer the Inbox rule for single senders, since the dashboard and the brief read it too.

Change log:
- 2026-09-02: added promotional/newsletter category with edge cases; expanded receipt/calendar/automated examples from a real run; noted the expired-token failure mode.
- 2026-10-09: new Claude account — mailbox is now nixon@bluedot.org; connector-broken block updated to rev 2.
- 2026-10-09 (v2.1): Brief mode — runs inside the weekday morning brief before its Gmail sweep (Nixon's call): unattended, shared Ramp call, caps 5/5, ~6-minute box, results folded into the brief page and its Daily log entry; security alerts never archived there.
- 2026-10-09 (v2.0): reads Claude Log Inbox rules; Ramp missing-receipt gate before archiving receipts; catalogue rewritten from a real 7-day sample of the BlueDot inbox (Slack and Notion notification emails, Forkable, cal.com, calendar mechanics, team@ copies, work-tool marketing); payroll/benefits/retirement mail never archived; `Claude/archived` and `Claude/drafted` labels; asks become My Tasks rows (deduped, dated, Source); one Daily log line per run; security alerts archived only on Nixon's confirmation; write-in-my-voice mandatory; caps of 8 drafts and 5 tasks; shared "Which connector" block added.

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

*(Local addition, not part of the shared block: this skill also reads **Ramp** — BlueDot Expenses card, read-only.)*

## When a connector is broken — always say so

*(Shared rule, identical in every connector-using skill. Last revised 2026-10-09, rev 2.)*

A connector is **broken** when a tool this skill relies on is missing from the session, returns an error (expired or rejected token, `unauthorized`, a timeout, a 5xx, a rate limit that survives one retry), or returns not-found for something that certainly exists (the Claude Log, the Tasks database, the primary calendar). **No data is not broken:** an empty inbox or no meetings today is a normal result. Something listed as not part of the setup (Cal.com's connector, the retired connectors) is never broken — don't mention it.

Whenever a connector is broken, every time, with no exceptions for unattended or scheduled runs:

1. **Flag it where Nixon will read it.** One line beginning `⚠️ Connector problem:` that names the connector, says what failed in the tool's own words, says what this run therefore could not do or check, and gives the fix. In a chat reply it goes at the top, before the results. When the skill renders a page or file, follow that skill's own placement rule for the page **and** repeat the line in the chat or delivery message.
2. **Never go quiet.** Do not silently skip the step, do not quietly substitute another source (if a fallback is used, say so and why), and never present partial results as complete.
3. **Do not flail and do not repair.** One retry at most. Never reconnect a connector, edit settings, or touch credentials; fixing it is Nixon's move.

Fix to name in the flag: claude.ai → Settings → Connectors → reconnect that connector. For the Claude Log or Tasks database, a not-found means the page was moved, renamed or deleted — say that rather than "Notion is down".