---
name: "linkedin-triage"
description: "Triage Nixon's pending LinkedIn connection requests: check each person against BlueDot Airtable, scouting calls, meetings and past contact, accept clear yeses, and batch the rest for his call."
---

# LinkedIn connection triage

Run on demand when Nixon asks to triage, clear, or go through his LinkedIn connection requests. Process **every** pending request, with no cap.

## 0. Setup
- Load the `chrome-browser` skill, then the Chrome tools in one ToolSearch call. Add `get_page_text`, `find` and `javascript_tool` to that call.
- Open https://www.linkedin.com/mynetwork/invitation-manager/received/ in a new tab.
- Load every pending invitation. The list sits in an inner scroll container, so scroll every element with overflow auto or scroll, as well as the window. Click "Show more" until the number of Accept buttons equals the Focused count (within one).
- For each person, record: profile slug (the part after /in/), name, headline, mutual connections, and the invitation note if there is one.
- `get_page_text` returns all cards and notes in one call. `javascript_tool` output is cut off after about 1,000 characters, so use it only for short results such as the list of slugs.
- It is fine to open profiles when the headline isn't enough to judge (current role and org, education, location). Profile views are OK.
- Airtable stays read-only: no writes to Airtable or Notion, and **no tasks created**.

## 1. Gather signals per person
Match by name first, then confirm with the LinkedIn slug, employer or location. A name-only match with nothing confirming it is "possible match" and must be labelled that way in the output.

Batch the Airtable lookups. Use `list_records_for_table` with an OR filter of `contains` conditions on the name field, a distinctive surname per person, and at most 50 conditions per call. You can also filter on Profile URL containing the slug.

**A. BlueDot applications** (Airtable base `Applications`, <app-id>, table `Course registration`, <tbl-id>)
- Filter on `[*] Full name` (<fld-id>).
- Pull: Email, Profile URL (<fld-id>, usually LinkedIn), Course (single select), Round name, Role (Participant/Facilitator), Decision (<fld-id>: Accept / Reject / Withdrawn), Human opinion, Certificate created at, Is dropped out?, Organisation, Job title.
- Any course counts, not just AGI Strategy.
- Completer (certificate present or not dropped out after an Accept) > accepted > applied. Facilitators count as accepted.
- A Decision of TODO (empty) means the application is still pending.

**B. Talent scouting / evaluation calls** (same base, table `Evaluation calls`, <tbl-id>)
- Filter on Full name (<fld-id>). Profile URL (<fld-id>) often contains the LinkedIn link.
- The verdict is **Human opinion** (<fld-id>: Strong yes / Weak yes / Neutral / Weak no / Strong no).
- Also pull Reviewer, Status, Call date and Evaluation notes.
- Note whether Nixon (nixon@bluedot.org) was the reviewer or someone else.
- The application's own Human opinion (A) is not a scouting verdict.

**C. <other internal check>** (same base, table <tbl-id>, small)
- List the whole table and match on email.

**D. Met before**
- Search Notion meetings (BlueDot Meetings database) first, then Granola.
- Also check Pathfinder, SPAR and EAG 1:1s, including Swapcard bookings on the Meetings calendar.
- Any real meeting counts as "met".

**E. Prior contact**
- Search Gmail by sender and recipient, not free text, since free-text name searches return noise. Use a `{from:Surname to:Surname ...}` OR group.
- Also search BlueDot Slack and Beeper (if reachable) for the person's name.
- A genuine two-way exchange counts as "known". Newsletters, automated mail and one-way inbound messages don't.

**F. Profile read**
From the headline and profile, classify:
- **AI safety org:** judgment call. Includes lab safety and alignment teams, AISI-type government bodies, AIS think tanks and policy orgs, AI governance researchers, field-building and university AIS groups.
- **Frontier lab staff outside safety teams.**
- **Student / university group organizer:** note any AIS or EA interest.
- **Older networks:** MIT / LSC, physics, surgical robotics, Nebraska (e.g. UNL / Husker.AI). Ask whether Nixon plausibly knows them.
- **Recruiter, sales, crypto, or generic outreach.**

## 2. Decide
Nixon wants a **high bar for "your call"**. Make the call yourself whenever the signals lean one way; he only wants to see real conflicts. Apply these rules top to bottom; the first rule that matches wins.

1. **Your call**, only for:
   - a hit on check C;
   - a scouting verdict of Weak no or Strong no **with no BlueDot course participation**. A Weak or Strong no on someone who did a course is an accept;
   - a case where strong signals genuinely point both ways and no rule below settles it.
   Show the conflicting signals.
2. **Accept** if any of these hold:
   - accepted, facilitated or completed any BlueDot course
   - a scouting verdict of Strong yes, Weak yes or Neutral
   - met before (D)
   - prior two-way contact (E)
   - works at an AI safety org
   - frontier lab staff
   - a student or organizer with clear AIS or EA interest
   - someone from his older networks he plausibly knows
   - the invitation note says they met in person ("we met at EAG", "great chatting at the MIT event")
   - AIS-adjacent with a specific link (AI governance researcher, a named AIS group in their application)
3. **Leave pending** (no click; listed in the report as FYI, not as a question): a pending BlueDot application (Decision TODO) and nothing from rule 2. Don't connect with someone Nixon is mid-review on; they get re-triaged on the next run, after their decision.
4. **Proposed ignore** (still needs his batch approval before clicking Ignore): everything else. That includes:
   - recruiters, sales, crypto, generic outreach;
   - rejected BlueDot applicants with nothing from rule 2;
   - students and older-network contacts with no AIS link and no reason to think he knows them;
   - generic notes.

Things that must **not** tip a decision:
- The number of mutual connections. Show it, but don't use it.
- A nice invitation note, unless it indicates they met in person.
- A BlueDot rejection on its own. It is neither an accept nor an ignore reason; judge on the other signals.

## 3. Act: clicking safely
These rules exist because, on Oct 30, 2026, one long script timed out. It kept running in the page, a retry raced it, and 6 wrong people got accepted. Follow them exactly.

- **Click one card at a time, by slug, and verify.**
  - For each person, find the `a[href*="/in/<slug>"]` link.
  - Walk up from the link only to the *nearest* ancestor that contains both an Accept and an Ignore button and exactly one distinct profile slug, and that slug must be the target.
  - Stop climbing as soon as an ancestor contains more than one distinct slug.
  - Click the button only if exactly one matching button (Accept or Ignore) is in that card.
  - If no such card exists, skip the person and report them. **Never** fall back to a wider container or to "the first Accept button on the page".
- **Small batches only.** At most 5 clicks per `javascript_tool` call, waiting about 1.5 s after each, so a call always finishes well under the ~45 s CDP timeout. Return only the per-slug result (`slug:ok` / `slug:skipped`).
  - Define the card-finder and pending-list helpers on `window` once, then reuse them in each batch call.
- **After a timeout or any error, stop.** Do not run another click script. A timed-out script may still be running in the page.
  1. Wait about 60 s.
  2. Re-read the pending list (slugs only).
  3. Work out what was actually accepted.
  4. Continue only with the people still pending, re-finding each card fresh.
- **Verify against the plan after every batch.** Take the pending slugs before and after the batch, and confirm that the set that disappeared equals the batch exactly.
  - If someone outside the plan vanished, stop at once. Check the connections page (https://www.linkedin.com/mynetwork/invite-connect/connections/, "Connected on <today>") to confirm what happened, and report it at the top of the reply as a mistake.
  - Don't remove connections to undo a mistake without Nixon's go-ahead.
- **Accept** clear accepts directly. No need to ask.
- **Never click Ignore without approval.** Present proposed ignores as one batch. After Nixon approves in the same conversation, ignore exactly the approved ones (Ignore raises no confirm dialog).
- Close the tab when done.

## 4. Draft replies (never send)
- Draft replies only for accepted people who have **already messaged Nixon**: an invitation note, or a message in his LinkedIn inbox.
- No first DMs to people who haven't written.
- Draft in Nixon's voice: use the `write-in-my-voice` skill. Keep it to one or two sentences and reply to what they actually said.
- Don't add commitments he hasn't made, beyond offering his booking link when they asked to chat.
- Show drafts in chat. Do not type them into LinkedIn or send them.

## 5. Report
Open with a BLUF: **[Action requested]** if there are proposed ignores or your-call people, otherwise **[FYI]**. Any clicking mistake goes first.

Then these, each omitted if empty:
1. **Accepted:** a compact table with name and key signals, grouping people who share a signal into one row. Put the decision-relevant data in the signals column, for example:
   - "AGISC W42 Accept"
   - "Scouting call (<reviewer>): Weak yes"
   - "Met: Pathfinder call 2026-09"
   - "possible match"
2. **Proposed ignores:** one numbered list with a few words of reason each. Ask: "Approve all, or tell me which to keep".
3. **Your call:** rare. One decision per line, with my recommendation stated separately.
4. **Left pending:** names and round, as FYI.
5. **Draft replies.**
6. **Gaps:** any source that failed or wasn't fully checked (Airtable, Notion, Granola, Gmail, Slack, Beeper, Chrome), plus slug mismatches and requests that vanished mid-run, so Nixon knows what wasn't checked.