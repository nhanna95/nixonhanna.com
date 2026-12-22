---
name: "find"
description: "Look up a person across BlueDot's systems (Airtable, Ashby hiring, Customer.io, Slack, Notion, plus Gmail, Granola, Calendar and Drive). Use for \"/find {name}\", \"find everything on X\", \"who is X\"."
---

# /find {name}

Goal: one message that links every BlueDot record for a person and says what BlueDot knows and thinks about them. Works for applicants, participants, facilitators, grantees, in-person program applicants, job candidates and external-program alumni. Covers Airtable, Slack, Notion, Ashby, Customer.io, Gmail, Granola, Google Calendar and Google Drive.

Read-only. Never edit a record, post, or message anyone. Zero questions unless identity is ambiguous (see step 1). Everything found is confidential: answer in chat only, never publish it as a page or artifact.

The input can be a name, an email, or a LinkedIn URL. If no name is given, ask for one.

## 1. Pin down who it is

Start in the **CRM** base (`<app-id>`), table **Person** (`<tbl-id>`): `search_records` on the name. It is the hub: one row per person, linked to their course registrations, grant applications, grants, evaluation calls, hiring and alumni outcomes.

- From the best match take every email (Primary and Secondary), LinkedIn URL and Slack ID. These are the identifiers for all later searches. Names alone are unreliable.
- `search_records` is fuzzy and returns loose matches (a search for "<first name> <last name>" returns people who merely mention that first name). Keep only rows where the name or email field itself matches.
- CRM can lag behind new applications. If there is no Person row, do not stop: run step 2 by name, then re-search by the email you find.
- Several plausible people with the same name: list them (name, email, organisation, one link each) and ask which one. Do not merge them. Same person with two emails: treat as one and say so.

## 2. Sweep Airtable

Run these in parallel, searching by email first and by name second. Call `list_skills` on a base before first use in a conversation, as the Airtable connector requires.

| Base | Tables to search | What it tells you |
|---|---|---|
| <your applications base> `<app-id>` | <your applications table> `<tbl-id>` (participant and facilitator applications: role, round, decision, review summary), plus the related tables for evaluation calls, referrals, expressions of interest and withdrawals | Every application, decision and call |
| <your course delivery base> `<app-id>` | <your registrations table> `<tbl-id>`, plus the tables for groups, facilitation history, feedback and project submissions | What happened once accepted: attendance, groups, feedback given and received, projects |
| <your grants base> `<app-id>` | <its applications, grants, reports and referrals tables> | Grant applications, awards, reports |
| <your in-person programs base> `<app-id>` | <its applications, referrals and interest tables> | In-person programs |
| CRM `<app-id>` | <its hiring, outcomes and call-tracking tables> | Job applications, outcomes, status tracking |
| <your career support base> `<app-id>` | <its applicant tables> | Career support |
| <your external programs base> `<app-id>` | Search the base's tables by name, email or LinkedIn | Other programs they have been through |
| <your community base> `<app-id>` | <its tables> | Only if the above suggests a link |

Rules:
- Prefer the source base over its synced copy in CRM. Link the source record. Mention a CRM copy only if there is no source record.
- Table and field IDs drift. If a table ID fails, call `list_tables_for_base` and find it by name. Never guess an ID.
- Large results: pass `_save_result_to_file: true` and filter with jq. Do not read whole records into context.
- Record link format: `https://airtable.com/…`, built only from IDs the tools returned.
- A base or table that errors or is not accessible goes in "Not checked". Never silently skip it.

## 3. Search Slack and Notion for comments

Run in parallel with step 2 once you have the identifiers.

**Slack** (BlueDot Impact workspace only): `slack_search_public_and_private` for the full name in quotes, each email, and the LinkedIn handle. If they have a Slack ID, also search messages from them and mentions of them. Read the thread around any hit that carries an opinion or a decision. What matters is what staff said about them: review comments, concerns, praise, referrals, decisions.

**Notion**: `notion-search` for the full name and email. Check in this order: the Meetings database (call pages, 1:1 notes), then any other page or comment that mentions them. Fetch the pages that hit, and read page comments with `notion-get-comments` where a page is about them.

Skip automated noise (form-submission bot posts, digest lines) unless it is the only record of something.

## 4. Check the other systems

Run in parallel with steps 2 and 3. These tools are usually deferred: load each connector's tools with one ToolSearch call, and use whatever search and read tools it exposes. Read-only everywhere.

| System | Look for | Notes |
|---|---|---|
| **Ashby** (hiring) | Candidate profile, every job application, stage, interview feedback and scorecards, notes, who referred them | Search by email, then name. The source of truth for hiring: prefer it over the CRM Hiring table and link the Ashby candidate page. If only `mcp__Ashby__authenticate` is present, call it once. If it still needs a sign-in, put Ashby under "Not checked" and say a sign-in is needed |
| **Customer.io** (workspace BlueDot Impact) | Their profile attributes and segments, which emails BlueDot sent them, opens, bounces, unsubscribes | Call `cio_prime` first. Reads only, never `cio_write_api` or `cio_delete_api`. Look up by email |
| **Gmail** (nixon@bluedot.org) | Threads to, from or about them | `search_threads` on each email and the quoted full name. Report the latest thread and anything owed either way |
| **Granola** | Nixon's own calls with them | `search_meetings` with `participant`, then `search_transcripts` for the name. Notion's Meetings database comes first (step 3), so use Granola for calls that are not there |
| **Google Calendar** | Past and upcoming meetings with them | `search_events` by email and name. Flag an upcoming one in the first line |
| **Google Drive** | Docs that name them: work samples, write-ups, reference notes, shared proposals | `search_files` on the quoted full name and email. Open only files that are clearly about them |

Rules:
- These add to Airtable, they do not replace it. If two systems disagree (for example a hiring stage in Ashby versus the CRM Hiring table), report both and say which is the source of truth.
- Do not look at payment, expense or bank systems. Grant amounts come from the grants base only.
- A connector that is missing, signed out or errors goes under "Not checked" with the reason. Never silently skip it, and never ask for a password or API key.
- Stay inside BlueDot's systems. No web or LinkedIn research unless asked.

## 5. Reply

Use exactly this shape. Links come before any prose summary.

```
**[FYI] {Name}: {one sentence: who they are to BlueDot and where they stand now}.**

**Records**
- [{Record name: round or program, role}]({record url}) · {decision/status} · {date}
- ...grouped in this order: course applications, course participation/facilitation, evaluation calls, grants, in-person programs, hiring (Ashby candidate page first), other
- Airtable and Ashby records only. Email threads, meetings, docs and Customer.io are linked inside the sections below

**Summary**
{Who they are: current role, organisation, location, LinkedIn.}
{History with BlueDot in date order: what they applied to, outcomes, what they did.}
{Assessment on record: grades, scores, call notes, interview feedback. Attribute each to its source and date.}
{Contact: last email thread and last or next meeting with Nixon, and whether BlueDot's emails reach them (Customer.io). One or two lines.}

**What people have said**
- {Paraphrase} ({who}, {date}, [Slack thread, Notion page, Ashby note, email or doc](url))

**Flags and gaps**
- {Anything flagged on record, conflicting records, possible duplicate people, anything unverified}
- Not checked: {systems that errored or were unavailable}
```

Rules for the reply:
- Every factual claim traces to a linked record, thread or page. If something could not be checked, say so. Never fill a gap with a guess.
- Report scores and opinions as recorded and say whose they are. Do not add your own rating of the person.
- Paraphrase comments. No long quotes.
- Give dates in Eastern Time.
- Nothing found anywhere: say so in the first line, list what was searched, and suggest the likeliest spelling or email variants to try.
- Drop a section that has nothing in it, except "Records", which says "None found" when empty.
- Keep it tight. Leave out application essay text unless a line from it changes the picture.

Do not offer or draft outreach to the person unless asked.