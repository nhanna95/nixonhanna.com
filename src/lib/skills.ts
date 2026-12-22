import fs from 'node:fs';
import path from 'node:path';
import { createMarkdownProcessor, parseFrontmatter } from '@astrojs/markdown-remark';

const SKILLS_DIR = path.join(process.cwd(), 'src/skills');

/** The whole file (front matter included): what "Copy Markdown" and /skills/raw/<slug>.md give. */
export function skillRaw(slug: string): string {
    return fs.readFileSync(path.join(SKILLS_DIR, `${slug}.md`), 'utf8');
}

/** The instructions without the front matter. */
export function skillBody(slug: string): string {
    return parseFrontmatter(skillRaw(slug)).content;
}

// Skills are full of placeholders written like tags (<id>, <link or title>), which Markdown
// would otherwise treat as raw HTML and drop. Show every HTML-looking bit as literal text.
function htmlAsText() {
    const walk = (node: any) => {
        if (!node.children) return;
        node.children = node.children.map((child: any) => {
            if (child.type !== 'html') return child;
            const text = { type: 'text', value: child.value };
            return node.type === 'root' ? { type: 'paragraph', children: [text] } : text;
        });
        node.children.forEach(walk);
    };
    return (tree: any) => walk(tree);
}

let processor: ReturnType<typeof createMarkdownProcessor> | undefined;

export async function renderMarkdown(markdown: string): Promise<string> {
    processor ??= createMarkdownProcessor({ syntaxHighlight: false, remarkPlugins: [htmlAsText] });
    const { code } = await (await processor).render(markdown);
    return code;
}

export function renderSkill(slug: string): Promise<string> {
    return renderMarkdown(skillBody(slug));
}
