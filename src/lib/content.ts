import { getCollection } from 'astro:content';
import { describePost, isVisible, sortPosts } from './posts.ts';

/** Published posts, newest first. Local preview also includes drafts. */
export async function getPosts() {
  const entries = await getCollection('knowledge', (entry) => isVisible(entry, import.meta.env.DEV));
  return sortPosts(entries.map((entry) => ({ ...describePost(entry), entry })));
}

export async function getTopics() {
  const topics = new Map<string, { name: string; slug: string; count: number }>();
  for (const { topic, topicSlug } of await getPosts()) {
    const seen = topics.get(topicSlug);
    if (seen) seen.count++;
    else topics.set(topicSlug, { name: topic, slug: topicSlug, count: 1 });
  }
  return [...topics.values()].sort((a, b) => a.name.localeCompare(b.name));
}

export async function getProjects() {
  return (await getCollection('projects')).sort((a, b) => a.data.order - b.data.order);
}

export const formatDate = (date: Date) =>
  date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
