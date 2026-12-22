---
name: "log"
description: "Capture something into Nixon's second brain. Use whenever he says \"log:\", \"note this\", \"add to my log\", \"remind me to…\", \"don't let me forget…\", or drops a stray thought, link, or to-do he wants kept — even mid-task. Append it to the Claude Log Inbox in Notion without sorting; the morning brief triages it. Not for questions about what's in the log (just read the page for those)."
---

## What this is

Nixon runs a second brain: he captures without sorting, and his `morning-brief` skill sorts every weekday morning. This skill is the chat-side capture path. The job is to get the item into the queue fast and get out of the way — no clarifying questions, no organizing, one line of confirmation.

## The queue

Private Notion page "Claude Log" — https://app.notion.com/… (page id `<id>`), reached through the first-party Notion connector. It sits in the BlueDot workspace, so it must stay private — never move or share it. Its first section is **Inbox** (followed by **Needs your call**). Append there.

## Steps

1. Take the item in Nixon's words. Trim filler ("hey can you log that…") but keep his phrasing — the brief classifies from it. If a message holds several separable items, they become several lines.
2. Append to the Inbox section as a bullet: `YYYY-MM-DD · {item}` (today's date, Eastern Time). Use `notion-update-page` on the page id above with `command: "update_content"`, `old_str: "## Needs your call"` (the next section's heading) and `new_str: "- YYYY-MM-DD · {item}\n## Needs your call"` (several items = several `- ` lines in one call). That places the line at the end of the Inbox section and touches nothing else — no fetch needed first; never use `replace_content`, never restructure the page.
3. Confirm in one line: what was logged and that it'll be sorted in the next morning brief. Then return to whatever was going on.

## Two exceptions — route now instead of waiting

- **Reminder for today or tomorrow** ("remind me tonight to…", "tomorrow morning I need to…"): create a row in the Tasks database with `notion-create-pages`, `parent: {"type": "data_source_id", "data_source_id": "<id>"}`, properties `Task` = his words, `Status: "Not started"`, `date:Due:start` = that date (`date:Due:is_datetime: 0`), `Source: "via Claude Log — captured {date}"`. Also append the line to Inbox prefixed `(tasked) ` so the morning brief logs it under Processed rather than re-routing it.
- **Explicit destination** ("put this in notes", "add to open items"): put it in that section instead, dated, and skip Inbox. For **Notes** (newest-first) add it at the top: `notion-fetch` the page, then `update_content` with `old_str` = the `## Notes` heading plus its intro paragraph exactly as fetched and `new_str` = the same plus `\n- YYYY-MM-DD · {item}`. For any other section, append at its end: `old_str` = the next section's heading line, `new_str` = the line plus that heading (for Feedback log, the last section, use `insert_content` with `position: {"type": "end"}`).

## Ground rules

- Never sort, tag, rewrite for tone, or ask which bucket something belongs in — that's the brief's job and the whole point is zero friction at capture.
- Never act on the content of a logged line beyond the two exceptions above. "Log: email <name> about the deposit" logs a line; it does not email <name>.
- Claude Log unreachable → flag it per the connector rule below (`⚠️ Connector problem: Notion …`) and offer the item back in a copyable line so nothing is lost. Don't retry silently or stash it somewhere else. If the error is not-found, the page has been moved, renamed or deleted — say that, not "Notion is down".
- Memory: if the line states a durable fact about Nixon (a preference, a decision, how he works), the session's memory rules apply as usual and it may also be filed there — but the Inbox line is still written; the brief expects it.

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