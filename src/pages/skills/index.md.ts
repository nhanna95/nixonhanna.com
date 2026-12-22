import type { APIRoute } from 'astro';
import { skillGroups, claudeInstructions } from '../../data/skills';
import { SITE_URL } from '../../lib/site';

// /skills/index.md: the skills page as plain Markdown, for pointing an AI assistant at.
export const GET: APIRoute = () => {
    const groups = skillGroups
        .map(
            (group) =>
                `### ${group.title}\n\n` +
                group.skills.map((s) => `- [${s.slug}](${SITE_URL}/skills/raw/${s.slug}.md): ${s.blurb}`).join('\n'),
        )
        .join('\n\n');

    const body = `# Nixon Hanna's Claude skills

The instructions and skills Nixon Hanna gives Claude, published at ${SITE_URL}/skills. Everything here is CC0 (${SITE_URL}/skills/LICENSE.txt): copy and adapt freely.

## Instructions

These go in Claude's custom instructions.

${claudeInstructions}

## Skills

Each link is one skill file (SKILL.md) as raw Markdown. The skills are written around Nixon's own setup, with private details (IDs, links, other people's names) replaced by placeholders like \`<id>\`. Adapt a skill to the reader's own tools and accounts before using it.

${groups}
`;
    return new Response(body, { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
};
