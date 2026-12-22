---
name: "bluedot-search"
description: "Answer questions about BlueDot Impact by searching its Slack, Notion, Google Drive and Airtable (public-by-default institutional memory) and citing primary sources. Use for any 'what did BlueDot decide/say/plan…', 'who owns…', 'what's the state of…', 'find the thread/page about…' question. Not for Kairos/MAIA/SPAR, and not for Nixon's own Granola calls (granola-search)."
---

# BlueDot search (v1.3, Oct 9 2026)

Nixon runs the AGI Strategy course at BlueDot Impact (nixon@bluedot.org, courses team, manager <manager>). This skill answers questions from BlueDot's own record instead of from memory or by asking a colleague.

## Why this works: the transparency norms

BlueDot deliberately makes its record searchable. Treat these as facts about the corpus:

- **Public channels by default** (<CEO>, #company-updates; Policies → "Using Slack"). All work comms go in public channels, even if relevant to one person. DMs are only for genuinely personal/sensitive things (health, compensation, working out how to give someone feedback). If something reached a DM, the norm is to repost it publicly. → *If a work decision exists, it is almost certainly findable in a public channel or thread — including channels Nixon hasn't joined.*
- **Notion is the wiki**: "If something should outlive a Slack thread, it belongs here." Strategy, policies, projects, problem cards, team docs.
- **Meetings are transcribed into Notion**. Each is a row in the Meetings database with attendees, date, an AI summary with action items, and the full transcript.
- **Messages follow a format**: bold one-line headline, `[FYI]` / `[NNTR]` / `[Action requested]` / `[Urgent]`, ask + deadline up front, context in bullets or the thread. Replies go in threads. → *The parent message is the summary; the thread is the reasoning. Read both.*
- **Claude-first culture**: teammates share skills in #how-i-ai; many Notion pages are Claude-generated (titles ending "(from Claude)"); several teammates run Claude bots that post in Slack. Summaries are maps, not sources.

Corollary: when the search comes up empty, the likely explanations are (a) it's in a category the norms keep private, (b) it lives in a system this skill can't reach (see Out of reach), or (c) it hasn't been decided yet. Say which you think it is.

## Tools (use these exact connectors)

Every connector in this account is first-party and signed in as nixon@bluedot.org, so Slack, Notion, Google Drive and Airtable all point at BlueDot. Slack is the BlueDot Impact workspace only; Nixon's other Slack workspaces and his personal Notion are not connected. Load via ToolSearch if deferred.

| Need | Tool | Notes |
|---|---|---|
| Search Notion by meaning | `mcp__Notion__notion-search` | AI search is on. It also indexes BlueDot Slack (`type: slack` hits with permalinks) — good first cast across both. `page_url` scopes to a hub. Result `timestamp` is *last edited* (automations edit pages constantly) — never use it as the event date. |
| Read a Notion page | `mcp__Notion__notion-fetch` | **Transcripts are omitted by default: pass `include_transcript: true`** when the question needs what someone actually said. Watch `truncated`, archive callouts, and the page's own Date property. |
| Query a database | `mcp__Notion__notion-query-data-sources` | IDs pinned below — no fetch needed first. |
| Search Slack messages | `mcp__Slack__slack_search_public_and_private` | Leave `only_my_channels` false. Lexical only: `keywords` = words the author would write; `filters` = `in:#channel`, `from:@name`, `after:YYYY-MM-DD`, `is:thread`, `has:pin`. `sort: timestamp` for "latest". Timestamps come back in Eastern. |
| Open a thread | `mcp__Slack__slack_read_thread` | Always open the thread behind a promising parent. |
| Recent channel history | `mcp__Slack__slack_read_channel` | For "what's happening in #x". |
| Find a channel | `mcp__Slack__slack_search_channels` | Channel list changes weekly; search when a prefix is unfamiliar. |
| Find / read a Google Doc or Sheet | `mcp__Google_Drive__search_files`, `mcp__Google_Drive__read_file_content` | Drive is the BlueDot Google account. Follow Doc/Sheet links found in Slack or Notion first; search Drive directly when a page points to "the doc" without a link. |
| Look up operational records (course rounds, applications, registrations, grants, CRM) | `mcp__Airtable__search_bases`, `mcp__Airtable__list_tables_for_base`, `mcp__Airtable__list_records_for_table`, `mcp__Airtable__search_records` | BlueDot's bases (applications `<app-id>`, course delivery `<app-id>`, CRM `<app-id>`, …). Read-only. Airtable is the system of record for numbers and rosters; Slack/Notion explain the why. Respect the Discretion rules below on every field you pull. |

This skill is **read-only**. Never post, react, or edit in BlueDot Slack/Notion/Drive/Airtable from it.

### Pinned Notion data sources

- **Meetings** `collection://<id>` — props: Name, Date, Attendees, Granola, Follow-up action. Best source for "what did X actually say".
- **Problems** `collection://<id>` — props: Name, Status (incl. Archive), Type, Owner, Votes, Parent problem, Due Date, Last discussed. Archived cards carry a callout stating the resolution ("Archived <date> (<colleague>): merged into…").
- **Team** `collection://<id>` — directory: Name, Position, Team, Hiring manager, Status. **Read only those fields**; the same rows hold HR fields that are off-limits for this skill.

For "all problem cards about X" or "every meeting with Y since date", query the database directly (rows mode, filter on Status/Owner/Date/Attendees) instead of relying on 10 AI-search hits.

## Source map

**Slack channel taxonomy** (prefix = scope):
- `#company-updates` — org-wide norms and announcements from <CEO>; the canonical place for "is this a rule?"
- `#course_<name>` — per-course work (`#course_agi-strategy` is Nixon's home; also future-of-ai, ai-governance, technical-ai-safety, biosecurity)
- `#team_<name>` — subteams: courses, hiring, grants, talent-activation, operations, special-projects
- `#proj_<name>` — time-boxed projects
- `#collab_<name>` — external people: candidates, collaborators, and outreach
- `#grant_<person>` — one channel per grantee; first message states purpose and cadence
- `#update_<topic>` — automated feeds (`#update_client-errors` is website error noise)
- Culture/ops: `#daily-check-ins`, `#tracking-wins`, `#feedback`, `#how-i-ai`, `#support`, `#onboarding`, `#ooo_tracking`, `#sf_office`, `#events`, `#news-and-discussion`
- **Noise to exclude** unless asked: `#update_client-errors`, `#claude-ops` (bot posts like "<colleague>'s Claude"), automation-authored messages generally. Add `-in:#claude-ops -in:#update_client-errors` when a search returns bot chatter.

**Notion top-level areas** (appear in the `path` of search hits):
- `Meetings` — the Meetings database. A `‣` in a search-result title is a rendered date/person mention, not a literal prefix; filter by path or database, not the glyph.
- `Problems` — problem cards for the problem-solving ritual.
- `Strategy cycles` — subteam plans per cycle (`<Team>: <cycle dates>`); older cycles sit under their own section. Archived cycle pages are marked `is_archived`.
- `BlueDot Strategy Hub` — current org strategy and its rituals page (meeting cadence). Ceremonies change — check the newest `Problems` cards before stating a cadence.
- `Policies` (Using Slack, Expenses), `New hire onboarding`, `Hiring`, `Projects`, `Scratchpad` (retros, drafts, "(from Claude)" overviews), per-person 1-1 pages.
- Job ads are public at bluedot.org/join-us/<course>.

**Key people to filter by**: <CEO> (strategy, norms), <manager> (courses), <colleague> (hiring/sourcing), <colleague> (courses, projects), <colleague> (course updates), <colleague> (operations; ceremonies), and other teammates by name.

## Out of reach (say so instead of searching)

- **Non-BlueDot Airtable bases** (SPAR's Reading Groups Database, MAIA/AISST bases) are not reachable — the Airtable connector reaches only BlueDot's bases.
- **BlueDot community Slack** (course participants, e.g. `#02-bluedot-support`) is a different workspace; only what teammates relay into the team Slack is visible.
- **Nixon's own calls**: BlueDot Notion has the team's transcript of meetings he attended; his Granola (BlueDot account) has his, but only from the switch to that account on; anything recorded on his old MIT Granola account is not reachable. For his own 1:1s either works; for meetings he wasn't in, Notion is the only source. Hand off to `granola-search` when the question is "what did *I* say/promise".

## Procedure

1. **Decompose**: entity (course, person, project, policy), time window, and ask type — *state* ("where is X at"), *decision* ("what was decided"), *reasoning* ("why"), *owner* ("who"), or *locate* ("find the doc").
2. **Cast wide in parallel** (one round, 3–5 calls): Notion AI search with the natural-language question; Slack search with 2–3 keywords plus the obvious `in:#channel` / `after:` filter; for people or projects, a second Slack search with `from:@person` or the `#proj_`/`#grant_` channel; a database query when the ask is enumerative; an Airtable lookup when the answer is a record, roster or count (applicants, registrations, grants).
3. **Open the 2–4 best primaries.** Threads via `slack_read_thread`; Notion pages via `notion-fetch` (with `include_transcript: true` for verbatim). Prefer: the decision-maker's message or the transcript over a Claude summary; the newest strategy-cycle page over an older one; a problem card's archive note over its original body.
4. **Reconcile.** Order by event date (Slack ts, Notion Date property — not last-edited). Distinguish *decided* (announced in #company-updates, in a strategy page, or an archived problem card) from *proposed* (open card, unresolved thread) from *one person's opinion* (a 1:1 transcript). Note archived, superseded, WIP/draft.
5. **Answer** in the format below. One follow-up round if a thread points to a doc not yet opened; cap at two rounds, then report gaps.

## Answer format

Start with `**[FYI]**` and a one-sentence bottom line, or `**[Action requested]**` if the record shows something Nixon needs to do (state the action, recommendation, and deadline first). Then 2–5 sentences of prose: what the record says, who said it, when, and how settled it is. Quote short verbatim phrases where wording matters. End with:

- **Sources:** each as `[title or channel · author · date](permalink)`.
- **Confidence & gaps:** one line — what was searched, what wasn't found, and where the missing piece probably lives (private category per the norms, community Slack, Granola, or undecided). If asking a human is the right next step, name the person and the public channel, and offer to draft the question in BlueDot format (bold headline, tag, ask up front) — draft only, never send.

## Search craft

- "Latest / current state": Slack search `sort: timestamp` + newest `Strategy cycles` page + `slack_read_channel` on the relevant `#proj_`/`#course_` channel.
- "Why did we…": find the announcement, open its thread (objections live in replies), and search `Problems` for a card with that title.
- "What did X say about Y": Meetings query filtered on Attendees + Notion AI search with X's name, then Slack `from:@X` + keywords; fetch with transcript.
- "Who owns X": `Problems.Owner`, the strategy-cycle page's DRI line, or the `#proj_` channel creator/pinned message.
- Broaden by dropping filters before dropping keywords; author-test the keywords ("SB 53", "<internal term>").
- `(from Claude)` and `Scratchpad` pages are maps; cite the underlying meeting page or thread when one exists.

## Discretion

The transparency norm covers work information, and sensitive material sits right beside it in the same pages. Rules:
- Do not open or surface: compensation, health, visa/immigration, interpersonal feedback about a named person, or the HR fields of the Team database. The same applies in Airtable: never pull compensation, payment, health or HR fields (select only the fields the question needs).
- Recruitment-call pages, sourcing notes and Airtable applicant evaluations contain evaluations of named candidates. Read them only when his question is about a hiring process he's part of; report role-relevant facts (stage, priority, next action) and never quote personal assessments of third parties.
- From 1:1 transcripts, quote only the work content the question is about — never personal asides.
- If a search incidentally returns something in these categories, don't mention it unless the question was about it.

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