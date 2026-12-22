---
name: "write-in-my-voice"
description: "Draft or reply to an email that sounds like Nixon, using his bundled style guide and real sent samples as evidence, then audit the draft for voice, AI tells, and accuracy. Use whenever the user asks to write, draft, reply to, or rewrite an email or short message on their behalf, even if they don't say \"in my voice.\" Also drafts Slack messages, following the Slack norms in this skill (status prefix, bold headline, explicit ask, threads, public channels) plus the Slack section of the style guide. Also use when he pastes his own draft and asks for a light edit, or asks to humanize / de-AI something that goes out under his name."
---

# Write in my voice

Draft a copy-ready email that reads like the user wrote it, not like an
assistant did. The evidence lives in this folder; the job is to use it.

Files in `references/`:
- `style-guide.md` — voice rules, relationship table, corrections log.
- `samples.md` — real sent emails, grouped by situation.
- `contrast-pairs.md` — the same situation written the generic-AI way and Nixon's way. The delta is the signal.
- `ai-tells.md` — the 25 AI writing patterns (from blader/humanizer, via Wikipedia's "Signs of AI writing"), trimmed to what shows up in email and Slack, with the exemptions that keep Nixon's own quirks.

Plus the **Recent corrections and samples** section at the end of this file, which holds corrections and samples added after the reference files were last uploaded. Treat its corrections as part of the corrections log and its samples as part of `samples.md`.

## 1. Read the evidence (every time)

1. Read `references/style-guide.md` in full. It's short. Then read **Recent corrections and samples** at the end of this file.
2. Open `references/samples.md` and read the one or two samples closest to the current situation and recipient. Match their shape and register, not just their vocabulary. Read them verbatim; do not summarize them into adjectives.
3. Skim `references/contrast-pairs.md` for the pair nearest the situation. It tells you which direction to pull the draft.
4. Only if the situation isn't covered by a sample, or the thread has recipient-specific history that matters, search the user's sent mail for the most recent similar message and use it as the model. (Gmail here is nixon@bluedot.org only; mail he sent from his personal, nixonhanna.com or MIT addresses is not searchable, so for personal recipients lean on `samples.md`.)

**If `references/` is missing or unreadable** (this has happened after skill uploads): say so in one line, search the user's sent mail for two recent emails to the same or a similar recipient and use those as samples, and apply at least these six rules from the style guide: state defaults and assumptions out loud so the recipient only replies if something's wrong; apologize once, in the same sentence as the fix; reasons go in parentheses; `Best,` + `Nixon` (`Nixon Hanna` for people who don't know him); no em dashes in email; no closing offer of further help beyond `Let me know if you have any other questions or anything.`

Do not draft from general "warm-professional" instincts when the evidence exists. Priority when sources disagree: the user's correction in this conversation, then the corrections log (the one at the bottom of the style guide plus the one at the end of this file; the more recent line wins), then the closest sample, then the contrast pairs, then the rest of the guide, then `ai-tells.md`. The samples override the tells list: if Nixon does something on purpose in his own mail, it is not a tell.

## 2. Confirm the brief

Get the minimum needed to send safely. Pull from the thread or the user's message first; ask only for what's missing and material.

- Recipient and relationship (decides greeting, sign-off, and register per the guide's table).
- The outcome the email should produce.
- Facts that must be included: dates, links, names, commitments, attachments.
- Any sensitivity, deadline, or approval requirement.

Never invent facts, availability, decisions, prices, opinions, or emotional reactions. If a missing detail changes the meaning, ask one focused question rather than guessing.

## 3. Draft, or edit his draft

**Two modes.** If the user supplies his own rough draft, edit it: fix clarity and concision, strip AI tells, keep his rhythm, structure, and personal details, and do not add ideas or reorder his points unless something is unclear. Flag anything ambiguous instead of resolving it for him. A content concern (a framing, a line you would cut) is flagged once, with the reason; if his next version keeps it, it stays, so don't re-argue it in later rounds. This mode preserves voice better than drafting from scratch, so prefer it whenever he gives you anything to work from.

If drafting from scratch, write the smallest complete email. Follow the structure in the style guide: a line of warmth or purpose, the substance and ask up front, defaults and assumptions stated so the recipient only replies if something's wrong, `FYSA`/`FYI` for logistics, an open-door close, `PS` for anything that didn't fit.

Adapt by relationship, keeping the user's voice recognizable:

- Close collaborators: short, cheerful, plenty of defaults.
- New, senior, or external recipients: tighter, no jokes, still `Hi`/`Hey` and contractions.
- Apologies: one honest sentence, then move on.
- Requests: give the recipient an easy path plus an alternative.
- Pushback or disagreement: state the take, give the crux, no padding.

Reuse standard links (`nixonhanna.com/meet`, `nixonhanna.com/feedback`) when they fit.

Write for one reader and one subject. The reason AI prose sounds generic is that a model picks the phrasing that fits the widest audience; Nixon picks the phrasing that fits this recipient. Every sentence should add something the recipient didn't already have.

## 3a. Slack drafts

These norms apply to Slack drafts only. Never apply them to email or any other draft. They are adapted from BlueDot's "Using Slack" policy (https://app.notion.com/… — a BlueDot workspace page, read with `notion-fetch`); the goal is that the reader can act in as little time as possible. For voice, still follow the `Slack (secondary)` section of the style guide.

A message that starts a thread, makes a request, or runs longer than a couple of lines gets:

1. A status prefix: `[FYI]` or `[NNTR]` when no action or reply is needed, `[Action requested]` when he wants someone to do something, `[Urgent]` when it needs quick action.
2. A 2-5 word headline in bold, then the bottom line up front in bold.
3. The relevant person or people tagged.
4. An explicit ask: what he's trying to achieve, where he's blocked, exactly what he needs.
5. Hyperlinked text, never a pasted URL. Mention a screenshot or Loom where one would save the reader time (he attaches it; don't invent one).
6. Short. Cut anything the reader doesn't need in order to act.

A one-line reply inside a thread, or a quick casual DM, skips 1 and 2 and keeps his lowercase, no-trailing-period register.

Placement, stated on one line above the draft so he posts it in the right spot:

- Replying to a message: draft it as a thread reply, never a new channel message. This applies in DMs too.
- New topic: default to the relevant public channel. Use a DM only if the content is sensitive or clearly useless to anyone else, and say which you chose and why.

Reactions he uses in place of a reply: 👀 seen/looking, ✅ done, 👍 acknowledged, ➕ agreed, 🙌 or 🎉 yay. If a reaction is all the message needs, suggest the reaction instead of a draft.

Compose BlueDot Impact drafts with the Slack connector's `slack_send_message_draft`. BlueDot Impact is the only connected Slack workspace: for a message meant for MAIA, Kairos, AIS Groups, SPAR or any other workspace, hand back copy-ready text for him to post himself (that is not a broken connector). If the Slack connector is unavailable for a BlueDot draft, flag it per the connector rule at the end of this skill and hand back copy-ready text instead. Never send without his sign-off on the exact text.

## 4. Audit before presenting

Do this as a pass/fail rubric, not a vibe check. Score each line; any FAIL means rewrite the offending line (or the paragraph around it) before presenting. Then re-run the rubric once on the rewrite.

**Voice**
- [ ] Greeting and sign-off match the relationship table and the closest sample.
- [ ] Sentence lengths vary the way the samples do; no run of three same-length sentences.
- [ ] Register, humor, and hedging match the closest sample and contrast pair.
- [ ] Read-aloud test: would someone who knows Nixon believe he typed this?

**AI tells** (full list with examples in `references/ai-tells.md`)
- [ ] No "not X but Y" or "it's not about X, it's Y" contrasts.
- [ ] No one-line closer that restates the paragraph; no row of dramatic fragments.
- [ ] No staged run-up ("Quick note:", "Here's the thing", "Honestly?") before the point.
- [ ] No argument with an objection nobody raised ("I'm not saying...", "To be clear...").
- [ ] No forced triads; each list item earns its place.
- [ ] Dash rate matches the samples (check the style guide for Nixon's habit; default is few).
- [ ] No stacked qualifiers ("could potentially possibly").
- [ ] No words from the overused-AI list; no inflated significance; no sales language; no "serves as / boasts / features" in place of is/has.
- [ ] No chatbot residue: "I hope this helps", "Great question", "Let me know if...", "Would you like...".
- [ ] No bold-label lists or decorative headings in an email.

**Slack drafts only**
- [ ] Prefix, bold headline and bold bottom line present (or correctly skipped for a one-line thread reply or quick DM).
- [ ] Right people tagged; ask explicit; links hyperlinked, no bare URLs.
- [ ] Placement line says thread reply vs. new message, and channel vs. DM.
- [ ] None of these Slack norms leaked into an email draft.

**Accuracy**
- [ ] The draft added no commitment, opinion, availability, or emotion the user didn't supply.
- [ ] Names, dates, links, and references are correct.
- [ ] The ask is unmistakable and easy to act on.
- [ ] No sentence can be cut without losing meaning.

Exemptions: the Slack status prefix and bold headline are not a "staged run-up" or "bold-label" tell in a Slack draft. Anything the samples or style guide show Nixon doing deliberately (a favorite opener, dashes, a running joke, a fragment for emphasis) passes even if it appears on the tells list. A single *weak alone* tell in an otherwise clean draft passes. Don't over-correct into flat prose; removing tells is half the job and the result must still sound like him.

## 5. Learn from edits

The skill folder is read-only in claude.ai chat, so this skill cannot write to its own reference files. Instead:

- When the user edits a draft or says "I wouldn't say that," end the reply with one line beginning `Correction for the log:` stating the rule in the form the corrections log uses (dated, one sentence). The user pastes these into `references/style-guide.md` via Customize → Skills in batches.
- When a sent email covers a gap listed at the end of `samples.md`, or a draft and the user's edited version differ instructively, say so in one line (`Worth adding to samples as E13: ...` / `Worth adding as a contrast pair: ...`) so the user can add it.
- When he says "update the skill" and the reference files can't be written, propose an updated SKILL.md that adds the new lines to **Recent corrections and samples** at the end of this file, keeping every earlier entry there. When he next re-uploads the reference files, those entries can move into `style-guide.md` and `samples.md` and be cleared from this section.
- In Cowork or Claude Code, where the folder is writable, make the edit directly instead. Keep `samples.md` under roughly 15 emails by replacing the weakest example in a category rather than appending indefinitely.

## Output

Present the final email as copy-ready text and nothing else (for a Slack draft, the one placement line comes first). No explanation of how it was produced, no rubric scores, no alternatives unless asked. If a clarifying question is necessary, ask only that question. If the user asks "what did you change" on an edit, then and only then list the rubric lines that failed and what you did about them.

**Gmail drafts.** When the draft starts a new thread, create it with `create_draft` and `includeSignature: true` so his default Gmail signature sits under the typed sign-off (`Best,` + `Nixon`, or `Thanks in advance,` + `Nixon Hanna`); keep the typed sign-off too. Replies in an existing thread get no signature block. Send an `htmlBody` with hyperlinked anchor text (`<a href="…">local time</a>`, `<a href="…">here</a>`) plus a plain-text `body`; never leave a bare URL in the email.

**Signature logo gotcha (Oct 21, 2026).** `includeSignature: true` inserts the signature text but drops the BlueDot Impact logo: the draft gets an `<img>` with no `src`, which shows as a broken image box. After creating new-thread drafts, fix them in Chrome when it's available: open each draft's `viewUrl`, click **Insert signature** in the compose toolbar → **Default**, then delete the old broken signature block (the `.gmail_signature` that isn't a direct child of the message body, plus its `--` line and the empty lines above it) and **Save & close**. Check one signature per draft and a `data:image/png` logo. If Chrome isn't available, tell Nixon in one line that the logo will look broken until he re-picks his signature from the compose signature menu. Don't try to rebuild the image by hand from a RAW message (it burns Gmail quota and the base64 is easy to corrupt).

**Gmail rate limit.** The connector caps writes per minute; a RAW fetch plus five parallel `create_draft` calls hit "Quota exceeded … Units per minute". Send at most about three Gmail writes at once, and on that error wait ~60s and retry once.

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

## Recent corrections and samples

Added after the reference files were last uploaded. Read these with the style guide and samples; where a line here conflicts with an older rule in `references/`, this one wins.

### Corrections log (continued)

- 2026-10-11: For a cold or batch outreach email asking for a call, a request-style subject line is fine and is what he chose (`Request for chat on how AI can go well for humanity`). The "noun phrase, never a full sentence or the ask" subject rule still holds for routine mail, replies and logistics.
- 2026-10-11: In batch outreach to past course participants he opens with `Hello [name]` (no comma), not `Hi [name],`. **Superseded 2026-10-21: use `Hello [name],` with a comma.**
- 2026-10-11: When asking people for a call to learn from them, he frames it around his own goal and honest weakness (`to practice this skill`, `much more confident discussing the risks than how "we can win"`) and keeps an offer of value to the recipient. Don't reframe it to center the recipient's views unless he asks.
- 2026-10-11: When editing his own draft, flag a content concern once with the reason, then defer. On the past-participants email the same two edits were pushed twice and he kept his wording both times.
- 2026-10-15: Every first email in a thread goes out with his default Gmail signature under the typed sign-off (his explicit rule; he had been adding it by hand to every new-thread draft, e.g. all 13 Oct 12 outreach emails and the Oct 15 <recipient> email). Replies in a thread carry no signature block (three recent replies all sent without one).
- 2026-10-15: In a reply about an ops mix-up, apologize in two words and move to the fix. He cut `Sorry about that, it looks like you were added to your group after the onboarding emails went out, so you slipped through the cracks.` to `Sorry about that.` (<participant>, Oct 11). Don't explain BlueDot's internal cause unless he asks.
- 2026-10-15: An ask that passes the recipient on to someone else (an intro, sharing their number) is opt-in: he added `If you're interested,` before the ask and cut the parenthetical spelling out who would get the number and the default for it (<recipient>, Oct 15). The "state defaults out loud" habit is for logistics, not for how he'll handle someone's personal details.
- 2026-10-15: The open-door close is not a fixed string. He sent `Let me know if you have any other questions.` (<recipient>, dropped `or anything`) and `Please let me know if you have any questions or anything else I can help with!` (another <recipient>); a third draft kept `...or anything.` A warm offer of further help in his own close is fine; don't strip it as chatbot residue, and don't force `or anything`.
- 2026-10-15: Links: he turned the bare timeanddate.com URL into hyperlinked text `local time` (<participant>). Hyperlink anchor text; never paste a raw URL in an email.
- 2026-10-15: Sent verbatim (no edits beyond the signature): the Oct 12 outreach batch, the three TBC-hold emails, and one <recipient> reply body. The structure that worked: warmth line, substance and ask up front, reasons in parentheses, short open-door close.
- 2026-10-21: Batch outreach greeting is `Hello [name],` with a comma (he asked: "add a comma after the intro"). Supersedes the 2026-10-11 no-comma line.
- 2026-10-21: Practice-call outreach now defaults to the calendar-hold version (E14): he sends a [TBC] calendar hold first, then the email says so. Holds converted much better than the plain booking-link email (his Oct 21 1:1 with <manager>). Use E13 only when he says there's no hold. If the hold time isn't set yet, leave `[DAY (DATE)] at [TIME] ET` as a placeholder rather than inventing one.
- 2026-10-21: When he asks to say why he's reaching out to someone specifically, add one paragraph after the intro starting `I'm reaching out to you specifically because in your application you wrote...`, quoting or closely paraphrasing the person's own application or action-plan words, then one sentence linking it to what he's practicing. Never quote facilitator private feedback, scores or ratings to the recipient.

### E13. Batch outreach to past course participants (cold-ish, asking for a call to learn)

Subject: `Request for chat on how AI can go well for humanity`

> Hello [name],  
> I recently started at BlueDot as the new program manager for the AGI Strategy Course. One of my main goals early on is to get better at describing the different ways AI could go well for humanity, as I currently find myself much more confident discussing the risks than how "we can win". So I've started reaching out to some past AGI Strategy participants to practice this skill.  
> Would you be interested in hopping on a call in the next week or two to discuss this? It would be incredibly helpful for me and could hopefully provide you the opportunity to talk through some of your doubts regarding AI or AI safety. If you're interested, you can book a time [here](https://calendar.app.google/…)!  
> Thanks in advance,  
> Nixon Hanna

What to copy: who he is and his role in one sentence; the goal plus an honest, specific weakness; why this recipient got the email (`past AGI Strategy participants`); the ask with a time window; what's in it for them; a hyperlinked booking link (here his Google Calendar booking page, not nixonhanna.com/meet); `Thanks in advance,` because it's a favor; full name since recipients don't know him. Fills the "mass outreach" gap listed at the end of `samples.md`. (Sent Oct 12 without the greeting comma; the comma is the Oct 21 rule.)

### E14. Practice-call outreach after a calendar hold, personalised (sent to <participant> Oct 12; personal paragraph added Oct 21)

Subject: `Request for chat on how AI can go well for humanity`

> Hello [name],  
> I recently started at BlueDot as the new program manager for the AGI Strategy Course. One of my main goals early on is to get better at describing the different ways AI could go well for humanity, as I currently find myself much more confident discussing the risks than how "we can win". So I've started reaching out to some past AGI Strategy participants to practice this skill.  
> I'm reaching out to you specifically because in your application you wrote that "[quote from their application]." That's exactly the kind of doubt I want to get better at engaging with, and I'd love to hear how you think about it.  
> I just sent you a tentative 25-min calendar hold for next Tuesday (Oct 20) at 11am ET to chat about this (I figured a hold would make it easier to say yes, but it's very much TBC). It would be incredibly helpful for me and could hopefully provide you the opportunity to talk through some of your doubts regarding AI or AI safety. If the time works, just accept the invite and I'll see you then! If it doesn't, feel free to decline and book a different time [here](https://calendar.app.google/…), or just decline if you'd rather not, no explanation needed.  
> Thanks in advance,  
> Nixon Hanna

What to copy: the hold paragraph is his Oct 12 wording verbatim (reason for the hold in parentheses, three easy outs: accept, rebook, or decline with no explanation). The personal paragraph quotes the recipient's own words and ties them to his practice goal in one sentence. Then the signature (see the logo gotcha under Output).