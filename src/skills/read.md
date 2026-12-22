---
name: "read"
description: "Log something Nixon read or listened to into his Notion Reading Log with his take. Use for /read, 'read:', 'just finished…', 'log this reading', or a brain dump about a piece."
---

# /read: log a reading

Nixon types or dictates `/read <link or title> — <brain dump>`. File it with zero questions and confirm in one line. The Reading Log app (https://claude.ai/…) writes to the same database, so both paths must produce the same row shape.

## The database

Private Notion database "📚 Reading Log": https://app.notion.com/…, data source `collection://<id>`. Never share or move it.

Properties: Title · URL (`userDefined:URL`) · Author · Status (Unlogged / Logged / Abandoned) · Finished (date) · Takeaway (one line, his voice) · Summary (what the piece is about, 2 sentences) · Verdict (🔥 Standout / 👍 Good / 😐 Fine / 👎 Skip) · Folder (his Instapaper folders, Dev Plan, AGI Strategy Development, Doing Good AGI, Other) · Subskill (Persuasion / Good futures / Strategy & knowledge) · Send to (multi-select of names) · Sent · AGISC candidate · AGISC unit (U1 Trends & TAI … U5 Start contributing) · Format (Listened / Read / Book / Paper / Video).

The **page body holds the full brain dump**, in his words, lightly cleaned (fix dictation errors, keep his phrasing). Takeaway is the one-line distillation.

## Steps

1. **Find the row.** Query the data source for an existing row with the same URL (ignore query strings, `www.`, trailing slash) or a title match on the first 40 characters. An Unlogged stub from the morning sync is the usual hit: update it, don't create a second row.
2. **Fill metadata.** For a link, WebFetch it for title, author or publication and date, and write Summary in your own words (no quotes over 15 words). If it can't be opened, log what he gave and set Summary to empty. Folder: the Instapaper folder it sits in if known, else your best guess from the folder descriptions in instapaper-speechify-sync. Format: Listened unless he says otherwise. Finished: today (America/New_York) unless he says otherwise.
3. **Tags from his words only.** Takeaway, Verdict, Subskill, Send to and AGISC come from what he said. Leave a tag empty rather than guessing. Reuse existing Send to spellings (query the distinct values). Mark AGISC candidate only if he mentions the course; AGISC unit only if he names or clearly implies one.
4. **Write.** Create with `notion-create-pages` (parent `data_source_id`, body = brain dump) or update with `notion-update-page` (`update_properties`, then `replace_content` for the body). Status = Logged.
5. **Side effects he asked for, nothing else:**
   - AGISC candidate → run the agisc-log steps for the link, with Why = his takeaway, and add `Notes: <Reading Log row link>`.
   - On a Dev Plan reading list (project page or subskill pages) → tick its checkbox.
   - Send to → do not draft or send anything; the weekly review drafts sends for his sign-off.
6. **Confirm in one line:** title, verdict, any Send to / AGISC tag, and a link to the row.

## Don'ts

- Don't ask questions before logging. Guess metadata, never his opinions.
- Don't put your own view of the piece in Takeaway or the body.
- Don't create tasks unless he asks.