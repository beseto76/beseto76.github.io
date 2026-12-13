import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const text = z.coerce.string().nullish();
const date = z.coerce.date().nullish();

// Every setting is optional. src/lib/posts.ts fills in whatever is missing.
const knowledge = defineCollection({
  loader: glob({ base: './knowledge', pattern: ['**/*.md', '!**/_*.md'] }),
  schema: z.object({
    title: text,
    description: text,
    topic: text,
    tags: z.array(z.coerce.string()).nullish(),
    date,
    last_updated: date,
    draft: z.boolean().nullish(),
  }),
});

const projects = defineCollection({
  loader: glob({ base: './projects', pattern: ['**/*.md', '!**/_*.md'] }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    order: z.number().default(99),
    link: z.url().optional(),
    linkLabel: z.string().default('View on GitHub'),
    /** Name of a picture in src/assets, without "-graph.svg". */
    graph: z.string().optional(),
    graphLabel: z.string().optional(),
  }),
});

export const collections = { knowledge, projects };
