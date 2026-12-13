import { slug } from 'github-slugger';

export interface PostData {
  title?: string | null;
  description?: string | null;
  topic?: string | null;
  tags?: string[] | null;
  date?: Date | null;
  last_updated?: Date | null;
  draft?: boolean | null;
}

interface Entry {
  id: string;
  body?: string;
  data: PostData;
}

const withoutCode = (md: string) => md.replace(/^(```|~~~)[\s\S]*?^\1.*$/gm, '');

/** Markdown to plain words, for titles and search. */
export function plainText(md: string): string {
  return md
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[\[(?:[^\]|]*\|)?([^\]]*)\]\]/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[a-z/!][^>]*>/gi, ' ')
    .replace(/^\s*\|?[\s:|-]*-{3,}[\s:|-]*$/gm, ' ')
    .replace(/^#{1,6}\s+/gm, '')
    .replace(/[*`|]+/g, ' ')
    .replace(/\s+/g, ' ')
    .replace(/ ([.,;:!?])/g, '$1')
    .trim();
}

function titleFromFileName(id: string): string {
  const words = id.split('/').pop()!.replace(/[-_]+/g, ' ').trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
}

/** Fill in whatever a post's settings leave out. */
export function describePost(entry: Entry) {
  const { data, id, body = '' } = entry;
  const heading = withoutCode(body).match(/^#\s+(.+?)\s*#*$/m)?.[1];
  const topic = data.topic?.trim() || 'Notes';
  return {
    id,
    url: `/knowledge/${id}/`,
    title: data.title?.trim() || (heading && plainText(heading)) || titleFromFileName(id),
    description: data.description?.trim() || undefined,
    topic,
    topicSlug: slug(topic),
    tags: data.tags ?? [],
    date: data.date ?? data.last_updated ?? undefined,
    draft: data.draft === true,
  };
}

export type Post = ReturnType<typeof describePost>;

export function sortPosts<T extends { title: string; date?: Date }>(posts: T[]): T[] {
  return [...posts].sort(
    (a, b) => (b.date?.getTime() ?? -Infinity) - (a.date?.getTime() ?? -Infinity) || a.title.localeCompare(b.title),
  );
}

export const isVisible = (entry: { data: PostData }, preview: boolean) => preview || entry.data.draft !== true;
