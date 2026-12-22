import type { APIRoute } from 'astro';
import { allSkills } from '../../../data/skills';
import { skillRaw } from '../../../lib/skills';

// /skills/raw/<slug>.md: the skill file as plain Markdown, for copying or pointing an AI at.
export function getStaticPaths() {
    return allSkills.map((s) => ({ params: { slug: s.slug } }));
}

export const GET: APIRoute = ({ params }) =>
    new Response(skillRaw(params.slug!), { headers: { 'Content-Type': 'text/markdown; charset=utf-8' } });
