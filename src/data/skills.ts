// The Claude skills published at /skills. Each slug is a file in src/skills/<slug>.md: the
// skill's SKILL.md with private details (IDs, private links, other people's names) replaced
// by placeholders. Order here is the order on the page.
export interface SkillEntry {
    slug: string;
    blurb: string;
    /** Extra line under the blurb on the skill's page. */
    note?: string;
}

export interface SkillGroup {
    title: string;
    skills: SkillEntry[];
}

export const skillGroups: SkillGroup[] = [
    {
        title: 'Run the day',
        skills: [
            { slug: 'morning-brief', blurb: 'My weekday morning brief: tasks, calendar, inbox and Slack in one page, with a carry counter on every task that slides. It runs the inbox cleanup and the day’s call prep inside it.' },
            { slug: 'meeting-brief', blurb: 'A short brief before each booked call, written to a private companion event on my calendar.' },
            { slug: 'email-inbox-cleanup', blurb: 'Triage the inbox: archive zero-action mail, draft (never send) replies, and turn real asks into tasks.' },
            { slug: 'weekly-review-prep', blurb: 'Prepare the weekly review page by sweeping the week’s calendar, email, Slack, meeting notes, tasks and reading.' },
            { slug: 'log', blurb: 'Capture a stray thought, link or to-do into an inbox without sorting it; the morning brief triages it later.' },
        ],
    },
    {
        title: 'Write',
        skills: [
            { slug: 'write-in-my-voice', blurb: 'Draft emails and Slack messages that sound like me, then audit the draft for voice, AI tells and accuracy.', note: 'The skill reads four reference files (my style guide, real sent emails, contrast pairs and a list of AI tells). They are personal, so they are not included here: have Claude build yours from your own sent mail.' },
            { slug: 'pangram-hill-climb', blurb: 'Improve a writing skill or a single draft against Pangram’s AI detector: score, diagnose, revise, rescore.' },
        ],
    },
    {
        title: 'Read',
        skills: [
            { slug: 'read', blurb: 'Log something I read or listened to, with my take, into a reading log.' },
            { slug: 'instapaper-speechify-sync', blurb: 'Keep Instapaper and Speechify in sync, pull in new posts from the sources I follow, and log what I finish.' },
        ],
    },
    {
        title: 'Calls and messages',
        skills: [
            { slug: 'call-debrief', blurb: 'Right after an advising call, ask me a short sequence of questions while it’s fresh, then fill out the writeup as a draft.' },
            { slug: 'linkedin-triage', blurb: 'Triage pending LinkedIn connection requests: check each person against past contact, accept the clear yeses, batch the rest.' },
            { slug: 'community-slack-triage', blurb: 'Triage DMs and mentions on a community Slack: options and a recommendation per message, then carry out my picks.' },
        ],
    },
    {
        title: 'Look things up',
        skills: [
            { slug: 'find', blurb: 'Look up a person across every system I have connected: applications, hiring, email, Slack, notes, calendar and files.' },
            { slug: 'bluedot-search', blurb: 'Answer questions about my organization by searching its Slack, Notion, Drive and Airtable, citing primary sources.' },
            { slug: 'granola-search', blurb: 'Answer questions about past meetings from the transcripts, not the AI summaries.' },
        ],
    },
    {
        title: 'Make Claude better',
        skills: [
            { slug: 'feedback-capture', blurb: 'At the end of a conversation, extract what went wrong and what worked, and log it.' },
            { slug: 'feedback-review', blurb: 'Review the feedback log, promote patterns into preferences and skills so mistakes don’t repeat, then prune it.' },
            { slug: 'question-requirements', blurb: 'Cut a task, plan or system down to what its goal can’t survive without, then show the cuts for veto.' },
        ],
    },
];

export const allSkills: SkillEntry[] = skillGroups.flatMap((g) => g.skills);

// My custom instructions for Claude, as shared in BlueDot's Slack (Dec 2026).
export const claudeInstructions = `- Bias heavily toward acting autonomously. You shouldn't ask for permission very often; asking me for judgement or taste calls is perfectly fine, but if you are only asking for permission just go ahead and act. This includes using Claude in Chrome when appropriate.
- Keep writing concise, do not omit key information though. I really value reasoning transparency.
- Every message longer than one paragraph opens with a tagged, bolded bottom line up front (BLUF). The tag is the very first thing in the message:
  - **[Action requested]** when you need something from me. The first line must state, in this order: (1) the exact decision or action I need to take, (2) your recommendation, (3) the deadline or trigger if there is one. Never bury the ask below context — the reader should be able to act from the first line alone. If there are multiple asks, number them at the top before any explanation. After the BLUF, briefly describe what you're trying to achieve, where you're blocked, and why you recommend what you recommend.
  - **[FYI]** when nothing is needed from me. The first line states the outcome or finding in one sentence.
  - Check before sending: could I read only the bolded first line and know exactly what to do (or that I can do nothing)? If not, rewrite it.
- Draft emails and Slack messages in my voice, but never send anything without my sign-off.
- Use my saved skills when they fit (morning-brief, meeting-brief, write-in-my-voice) instead of improvising the same workflow from scratch.`;
