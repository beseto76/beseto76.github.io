import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { slug } from 'github-slugger';

type Node = { type: string; value?: string; url?: string; depth?: number; children?: Node[] };

/** "StencilPrinting" and "cold-paste" read better as "Stencil Printing" and "cold paste". */
const readable = (name: string) =>
  name.trim().replace(/[-_]+/g, ' ').replace(/([a-z])([A-Z])/g, '$1 $2').trim();

/** Split text on [[note]], [[note#heading]] and [[note|label]]. */
export function splitWikilinks(text: string, links: Map<string, string>): Node[] {
  const out: Node[] = [];
  let last = 0;
  for (const m of text.matchAll(/\[\[([^\]|#]+)(?:#[^\]|]*)?(?:\|([^\]]+))?\]\]/g)) {
    if (m.index > last) out.push({ type: 'text', value: text.slice(last, m.index) });
    const label = m[2]?.trim() || readable(m[1]);
    const url = links.get(slug(m[1].trim()));
    out.push(url ? { type: 'link', url, children: [{ type: 'text', value: label }] } : { type: 'text', value: label });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ type: 'text', value: text.slice(last) });
  return out;
}

const isDraft = (path: string) =>
  /^draft:\s*true\s*$/m.test(readFileSync(path, 'utf8').match(/^\uFEFF?---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '');

/** Every published note's file name, mapped to its address on the site. */
export function noteLinks(folder: string): Map<string, string> {
  const links = new Map<string, string>();
  for (const file of readdirSync(folder, { recursive: true }) as string[]) {
    const parts = file.replace(/\\/g, '/').replace(/\.md$/, '').split('/');
    if (!file.endsWith('.md') || parts.at(-1)!.startsWith('_') || isDraft(join(folder, file))) continue;
    links.set(slug(parts.at(-1)!), `/knowledge/${parts.map((p) => slug(p)).join('/')}/`);
  }
  return links;
}

/**
 * Makes wiki notes work as posts: turns [[links]] into real links, and drops
 * the opening "# Title", because the page already shows the title.
 */
export function remarkNotes({ links, folder }: { links?: Map<string, string>; folder?: string }) {
  return (tree: Node) => {
    const known = links ?? noteLinks(folder!);
    const first = tree.children?.find((n) => n.type !== 'yaml' && n.type !== 'toml');
    if (first?.type === 'heading' && first.depth === 1) tree.children!.splice(tree.children!.indexOf(first), 1);

    const walk = (node: Node) => {
      if (!node.children) return;
      node.children = node.children.flatMap((child) => {
        if (child.type === 'text' && child.value!.includes('[[')) return splitWikilinks(child.value!, known);
        if (child.type !== 'link') walk(child);
        return [child];
      });
    };
    walk(tree);
  };
}

/** Lets a wide table scroll inside its own box, so the page never scrolls sideways. */
export function rehypeTables() {
  return (tree: any) => {
    const walk = (node: any) => {
      node.children = node.children?.map((child: any) => {
        if (child.tagName !== 'table') return walk(child), child;
        const properties = { className: ['table'], tabIndex: 0, role: 'region', ariaLabel: 'Table' };
        return { type: 'element', tagName: 'div', properties, children: [child] };
      });
    };
    walk(tree);
  };
}
