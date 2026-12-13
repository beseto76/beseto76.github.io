# Personal site

The website of Ji Won "Jimmy" Kim. Built with [Astro](https://astro.build), which turns the Markdown files here into plain web pages.

## Add a post

1. Put a `.md` file in `knowledge/`. The file name becomes the address: `cold-paste.md` is served at `/knowledge/cold-paste/`.
2. That's all. The post appears in the knowledge base, its topic and the search.

Copy `knowledge/_template.md` for a head start. Files whose names start with `_` are never published.

Every setting at the top of the file is optional:

| Setting | What it does | If you leave it out |
|---|---|---|
| `title` | Title | The first `# heading`, then the file name |
| `date` | Date, as `2026-12-13` | `last_updated` if there is one, otherwise no date |
| `topic` | Group in the sidebar | `Notes` |
| `description` | One line under the title and in lists | Nothing shown |
| `tags` | `[one, two]` | Nothing shown |
| `draft: true` | Shows the post only in your local preview | **The post is public** |

Wiki notes work as they are. `[[another-note]]` becomes a link if that post exists here, and plain text if it doesn't. Read a raw note before adding it, because everything in the file becomes public, including review logs and customer details.

Every post and project page says "This content is the outcome of web search." To change that line, edit `sourceNote` in `site.config.mjs`.

## See it on your computer

You need [Node.js](https://nodejs.org) 24.

```
npm install      # first time only
npm run dev      # then open http://localhost:4321
```

Posts update as you save. If a new `[[link]]` stays plain text, stop the preview and start it again.

## Change other things

| To change | Edit |
|---|---|
| Name, email, site address | `site.config.mjs` |
| About page | `src/data/about.ts` |
| Projects | The `.md` files in `projects/` |
| Home page text | `src/pages/index.astro` |
| Colours and fonts | The top of `src/styles/global.css` |
| Photo | `src/assets/headshot.jpg` |

## Put it online, free

1. On GitHub, create a **public** repository named `beseto76.github.io`. Leave it empty.
2. In this folder, run:

   ```
   git remote add origin https://github.com/beseto76/beseto76.github.io.git
   git push -u origin main
   ```

3. In the repository, go to **Settings → Pages** and set **Source** to **GitHub Actions**.
4. Open the **Actions** tab and run **Publish to GitHub Pages**. The first automatic run may have failed, because Pages wasn't on yet.

The site appears at https://beseto76.github.io. After that, every push to `main` updates it. You can also add a post on GitHub's website: open the `knowledge` folder, then **Add file**.

A draft is hidden from the site, but its file is still readable in the public repository.

## Check before you publish

```
npm test         # tests the helpers in src/lib
npm run build    # builds the site into dist/
```

## Credits

Icons from [Lucide](https://lucide.dev) (ISC License). Typeface [Google Sans](https://github.com/googlefonts/googlesans) (SIL Open Font License).
