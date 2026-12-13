import { achievements, career, education, expertise, languages, summary } from '../data/about.ts';
import { getPosts, getProjects } from '../lib/content.ts';
import { plainText } from '../lib/posts.ts';

export async function GET() {
  const about = [
    ...summary,
    ...career.map((job) => `${job.years} ${job.role}, ${job.place}. ${job.detail ?? ''}`),
    ...achievements.map((parts) => parts.join('')),
    ...expertise,
    ...education.map((parts) => parts.join('')),
    ...languages,
  ].join(' ');

  return Response.json([
    ...(await getPosts()).map((post) => ({
      title: post.title,
      url: post.url,
      kind: post.topic,
      text: [post.description, post.tags.join(', '), plainText(post.entry.body ?? '')].filter(Boolean).join(' '),
    })),
    ...(await getProjects()).map(({ id, data, body }) => ({
      title: data.title,
      url: `/projects/${id}/`,
      kind: 'Project',
      text: `${data.description} ${plainText(body ?? '')}`,
    })),
    { title: 'About', url: '/about/', kind: 'Page', text: about },
    { title: 'Contact', url: '/contact/', kind: 'Page', text: 'Write to me by email.' },
  ]);
}
