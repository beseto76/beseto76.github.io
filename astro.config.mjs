import { defineConfig } from 'astro/config';
import { unified } from '@astrojs/markdown-remark';
import { rehypeTables, remarkNotes } from './src/lib/wikilinks.ts';
import site from './site.config.mjs';

export default defineConfig({
  site: site.url,
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  markdown: {
    processor: unified({
      remarkPlugins: [[remarkNotes, { folder: './knowledge' }]],
      rehypePlugins: [rehypeTables],
    }),
  },
});
