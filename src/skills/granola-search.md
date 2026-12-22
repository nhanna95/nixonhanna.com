---
name: "granola-search"
description: "Search Nixon's Granola meetings (his BlueDot Granola account; meetings from the old MIT account are not reachable) and answer from the transcripts, not the AI summaries: what was said, decided, promised or asked, by whom and when. Use for any question about past meetings — \"what did X say about…\", \"did we decide…\", \"what did I tell…\", \"find the meeting where…\", \"what came up about…\" — or any request to check what a call actually covered."
---

# Granola search — answers anchored to what was actually said

The job: when Nixon asks anything about his past meetings, find every meeting that could hold the answer, read the **transcripts**, and answer the question directly — in whatever shape the question wants (a fact, a decision, a timeline, a list of who said what, a comparison across calls) — with every claim traceable to a concrete thing someone said. Quotes are the evidence, not the format: use them where the exact wording matters, close attributed paraphrase where it doesn't, and always name the meeting and date.

Granola's AI summaries and `query_granola_meetings` prose are search aids only. They are never the evidence.

Timezone: America/New_York for every date you say or compute.

## Which meetings are reachable (Oct 9, 2026 account switch)

The Granola connector is signed in as **nixon@bluedot.org** (BlueDot workspace). It holds only meetings recorded on that account. **Meetings recorded under his old <old-university-email> Granola account are not reachable**, and neither is the "Granola Archive" database in his old personal Notion workspace. There is no fallback path for them.

- When the question is about a meeting or period from before the switch (most of MAIA, the applicant interviews, OASIS, Generator/Redwood, early Pathfinder and SPAR calls), say plainly in the first line that those meetings were recorded on the old account and are not reachable from this one. Don't report them as "not found" and don't guess at their content.
- When a search comes up thin, check the earliest date `list_meetings` returns; if the answer probably lives before it, say so in the coverage line.
- BlueDot's own Notion Meetings database has the team's transcripts of BlueDot meetings he attended (see `bluedot-search`); point there for BlueDot calls that predate his Granola switch.

## Connector facts (verified Sep 23, 2026, on the old account; re-check folder names on the BlueDot account)

- `mcp__Granola__list_meetings` — `time_range` is `this_week | last_week | last_30_days | custom` (default last_30_days). `custom` needs `custom_start` and `custom_end` (ISO dates). Returns id, title, date, participants, URL — no content. Optional `folder_id`.
- `mcp__Granola__list_meeting_folders` — on the old account Nixon's notes were filed by topic (Pathfinder › one subfolder per mentee; SPAR; Generator/Redwood; MAIA › applicant interviews, Exec & ops; OASIS; Organizer & Field A › CBAI reading curriculum; Misc). The BlueDot account's folders may differ or not exist yet. Always fetch folder IDs and names rather than hard-coding them.
- `mcp__Granola__query_granola_meetings` — natural-language search that returns Granola's own summary prose with `[[n]](https://notes.granola.ai/…>)` citations. **Ask it to cite every meeting** so the UUIDs come back; the prose itself is not evidence.
- `mcp__Granola__get_meeting_transcript` — one `meeting_id`, returns the full transcript. This is the only source you answer from.
- `mcp__Granola__get_meetings` — summary/notes/attendees for up to 10 IDs. Allowed for exactly one thing beyond finding meetings: **attendee metadata to resolve name spellings** (the transcript can spell one person's name three different ways). Never for content.
- On the old account Nixon's notes began **Mar 9, 2026**; that history is not reachable now. Keep `custom` from 2026-03-09 as the default window anyway (it costs nothing and catches anything imported), but expect results to start at the account switch. `last_30_days` can still miss meetings.

### Transcript format

- `Microphone:` is Nixon (he records). `System audio (Full Name):` is the other party; on multi-person calls one `System audio` label can carry several voices, and mobile/imported transcripts may use `Speaker A/B`.
- No timestamps. Order is the only position signal; say "early / mid / late in the call" or name the nearest topic shift.
- Speech is fragmented: many one-word turns and sentences split across consecutive blocks from one speaker. Stitching consecutive blocks from one speaker is fine; splicing across an intervening turn is not.
- Some notes are typed, not recorded: an empty or missing transcript means **no recording**, not "nothing was said". Say so for that meeting.
- A 30-minute call is roughly 10k tokens. Budget accordingly (see step 3).

## Procedure

### 1. Pin down the question

Decide, before any call: what kind of answer is wanted (a fact, a decision, a commitment, a timeline, someone's position, a comparison); the terms and synonyms people would say aloud ("retreat" vs "offsite", "BlueDot" vs "Blue Dot"); who is likely to have said it; the date window (default: everything since Mar 9, 2026 unless Nixon names a period or a meeting). Don't ask clarifying questions unless the topic is truly ambiguous — widen the search instead.

**Nixon's own words are a first-class target.** "What did I say / tell them / my take on X" means answer from the `Microphone` lines — his advice and framings are often the real content of a call, and cross-meeting questions about his own advice ("what do I usually tell people about career docs?") are normal.

### 2. Find every candidate meeting — cast wide, then rank

Run **two independent finders** and union the results; either one alone misses things.

1. **Semantic:** `query_granola_meetings` with a query of the form *"Which meetings mention <topic or synonyms>? List every one with a citation link, title and date. Do not summarize."* Extract the UUIDs from the citation URLs. If it returns a "coverage note" that it did an exact-phrase search, run it again with synonyms.
2. **Structural:** `list_meetings` with `time_range: custom` over the window (split into ≤3-month chunks if long), and/or `folder_id` from `list_meeting_folders` when the topic maps to a folder (a mentee's name, BlueDot, SPAR…). Scan titles and participants for matches the semantic search missed — Granola's titles are descriptive.

**applicant interviews are excluded by default** (this only matters if that folder exists on the current account; they were recorded on the old one). The applicant interviews are near-identical and swamp any search for generic terms. Unless Nixon's request mentions the applicant interviews, applicants, admissions, the interview process, or names a specific interviewee, drop them: list that folder once (`list_meetings` with its `folder_id`, custom range May 20–Jun 10, 2026) and remove every candidate whose ID is in it. Say in the coverage line that they were excluded. When the request *is* about them, go folder-first and skip semantic search — it is unreliable over 60 look-alike calls.

Rank the union: named-person + topic-in-title first, then folder matches, then semantic-only hits. If there are more than ~6 candidates, say how many you found and which you're reading.

### 3. Read transcripts — never summaries

- Call `get_meeting_transcript` for each candidate, most likely first; parallel calls for independent meetings.
- Default cap: **6 transcripts**. Beyond that, read the top 6, then name the remaining candidates you did not open and offer to continue — never silently stop or skip.
- **Trigger words:** "all", "every", "everything", "across all my calls" or similar raise the cap to **12** without asking; past 12, name what's left and offer to continue.
- Stop early only if the question is clearly answered *and* the remaining candidates are weak semantic-only hits.
- If a transcript comes back empty or errors, say so for that meeting (title + date) and continue; one retry at most. If the whole connector fails: one "⚠️ Connector problem: Granola — <tool's own words>" line, then stop — never substitute `get_meetings` summaries for the transcript.

### 4. Ground every claim

For each thing that bears on the question, note: who said it (resolve `Microphone` → Nixon, `System audio (Name)` → Name with spelling fixed from attendee metadata; otherwise "unidentified"), what they said, the meeting title + date, and roughly where in the call.

Grounding rules:
- Every claim in the answer traces to a specific passage in a specific meeting. If you can't point at the line, you don't say it.
- **Quote when wording matters** — a commitment, a number, a position someone might dispute, a phrasing Nixon might reuse. **Paraphrase, attributed, when it doesn't** — but stay close to the transcript; no inflating "I'd probably lean toward X" into "decided X".
- Quotes are lightly cleaned by default: drop fillers ("like", "um", "you know"), false starts and stutters; mark every cut with `[…]`; never change a meaning-bearing word or reorder. If Nixon asks for **raw** / **verbatim** / **exact**, quote untouched.
- Include the prompting question when an answer is unintelligible without it. Never attribute a `System audio` line to a specific person on a multi-party call unless the label or context makes it unambiguous.
- Watch for contradictions and evolution across meetings — that's often the real answer ("On Sep 21 <colleague A> said X; by Sep 22 <colleague B> framed it as Y").
- Distinguish what was said from what was decided or agreed. "We should probably" is not a decision; "okay, let's do that" is.

### 5. Answer

Open with a bold one-line bottom line that answers the question directly. Then the shape the question wants — a short paragraph, a dated timeline, a per-person rundown, a comparison — with the evidence woven in: each claim tagged with speaker, meeting and date, quoted where it earns it. When quotes are the natural form ("pull what X said about…"), group them by meeting in date order as:

> **Speaker** — *Meeting title*, Mon DD, YYYY (early/mid/late)  
> "…quote…"

Keep synthesis and evidence visibly separate: the reader should never wonder whether a sentence is your inference or something someone said. Close with a coverage line: meetings searched (count + window, including the earliest meeting date the BlueDot account returned), transcripts read, whether the applicant interviews were excluded, any candidates left unread, unrecorded or unreadable, and — when relevant — that meetings from the old <old-university-email> account are not reachable. Link each meeting once with its `https://notes.granola.ai/…>` URL.

If the transcripts don't answer the question, say so plainly and show the closest passages you found — not a summary-derived guess. A Granola summary claiming something you couldn't find in the transcript is a flag worth mentioning, not evidence.

## Don'ts

- Don't answer from `query_granola_meetings` prose, `get_meetings` summaries, or Nixon's private notes. Search aids and name-spelling only.
- Don't default to `last_30_days`; use `custom` from 2026-03-09 unless a narrower window is given.
- Don't include applicant interview transcripts unless the request is about them.
- Don't stop at the first hit; the question is usually "everything relevant to X".
- Don't assert anything you can't point to in a transcript. Don't upgrade a musing into a decision.
- Don't write anything anywhere (Notion, tasks, calendar) — this skill is read-only.