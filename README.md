# westenhoefer.com

Personal website and blog, built with [Astro](https://astro.build). The build is plain static files.

## Run it

Needs Node 22.23.4 or newer.

```
npm install
npm run dev      # http://localhost:4321, with drafts
npm run build    # writes the finished site to dist/, without drafts
npm run check    # type check
```

## Write a post

Add a Markdown file to `src/content/blog/`. The file name becomes the address.

```
---
title: The title
description: One sentence for lists, search results and the feed.
date: 2026-12-24
topic: devlog        # a key from src/site.ts
draft: true          # remove this line to publish
---
```

### Colours

The AI writes the text, and it shows in blue. Wrap a part in `<me>` when it comes from Johannes: pushback, a revised
idea, or a thought of Johannes's, paraphrased. It then shows in copper, whether it is a few words or several
paragraphs. Don't mark anything Johannes didn't say or decide. Headings follow the same rule, so they
are blue unless Johannes came up with them: `## <me>My heading</me>`.

Each colour speaks for itself. In copper, "I" is Johannes. In blue, "I" is the AI, and it calls Johannes "Johannes",
without he or she. So a heading in blue shouldn't say "I" or "my" when it means Johannes.

Johannes dictates and thinks aloud. Paraphrase that into short, finished sentences instead of copying it.

There are only two colours. When a passage comes from both, such as Johannes's idea in the AI's words, it is copper.

Use as much copper as is true. But don't show corrections in a post, such as struck-out text: write the finished
sentence. Visible corrections belong to the headline on the front page, because following them takes effort.

```
The AI wrote this. <me>This thought is from Johannes.</me>

<me>

A whole block from Johannes. The empty lines around the text are needed.

</me>
```

### German version

The site is in English at `/` and in German at `/de/`. The German text of a post goes next to the English one:
`my-post.de.md` beside `my-post.md`, or `index.de.md` beside `index.md`. It only has a title and a description at the
top; date, topic and draft come from the English post.

```
---
title: Der Titel
description: Ein Satz für Listen, Suchergebnisse und den Feed.
---
```

A post without a German file is only on the English site. When you change one version, change the other too. In
German, blue still calls Johannes only by name, and the AI is "KI".

### Pictures

Give the post its own folder and put the pictures next to it. The folder name becomes the address, here
`/blog/my-post/`:

```
src/content/blog/my-post/index.md
src/content/blog/my-post/picture.jpg
```

```
![What the picture shows, for people who can't see it](./picture.jpg)
```

JPG or PNG, about 2000 pixels wide is ideal. The build makes smaller versions for phones and removes camera and
location data. Pictures of a draft stay out of the normal build, like the draft itself. Pictures only
work with this Markdown form, not with an `<img>` tag.

## Change the site

- Name, topics, every headline on the front page and the menus, in both languages: `src/site.ts`
- Colours and type: the variables at the top of `src/styles/global.css`
- Front page: `src/pages/[...lang]/index.astro` (each file in that folder makes the English and the German page); how the headline is typed: `src/scripts/headline.ts`
- The two stars, the planet and the gravity at the mouse: `src/scripts/sky.ts`. The numbers for each topic are at the top.

## Impressum and privacy page

Name, email and VAT id are in `legal` in `src/site.ts`. The postal address and an optional phone number are not in this
repository, because it is public and keeps old versions forever. They are set in two places:

- **For the website:** on GitHub under Settings, Secrets and variables, Actions, as the secrets `IMPRESSUM_STREET`,
  `IMPRESSUM_CITY` and, if wanted, `IMPRESSUM_PHONE`.
- **For `npm run build` on this computer:** in a file named `.env` in this folder, one `IMPRESSUM_STREET="..."` per line.
  Git ignores this file. `npm run dev` works without it and shows the gaps.

The build stops while the street or the city is missing. After changing a secret, start the workflow
"Publish" by hand under Actions, or the website keeps the old address.

The privacy page describes the site as it is now: hosted on GitHub Pages, no cookies, no tracking, nothing loaded from
other companies. If you add statistics, a newsletter form, comments or embedded videos, or move the site to
another host, change both languages in `src/pages/[...lang]/privacy.astro` first.

## Publish

Every push to `main` builds the site and puts it online with GitHub Pages (`.github/workflows/publish.yml`).

This repository is public, so Git ignores everything new in `src/content/blog/`. A post and its pictures stay on the
computer until they are added by hand. To publish one, remove its line `draft: true`, then:

```
git add -f src/content/blog/my-post
git commit -m "Publish my post"
git push
```

For a post without its own folder, add both languages: `git add -f src/content/blog/my-post.md src/content/blog/my-post.de.md`.
Git follows an added post from then on, so later changes only need `git commit -a` and `git push`. A new picture needs
`git add -f` again.
