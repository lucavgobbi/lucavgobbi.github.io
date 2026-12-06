# Luca Gobbi’s personal site

An Astro site for [pages.gobbi.fyi](https://pages.gobbi.fyi/).

## Run locally

Use Node.js 22.23.4 or newer. The deploy workflow uses Node 22.

```sh
npm ci
npm run dev
```

Use `npm run check` for Astro diagnostics. To preview the production build, run `npm run build` followed by `npm run preview`.

## Add a post

Create a Markdown or MDX file in `src/content/posts/`. For example, `my-post.md` appears at `/posts/my-post/`.

```md
---
title: My post
description: A short summary for post lists, RSS, and link previews.
date: 2026-12-06
tags: [software]
---

Write your post here.
```

Set `draft: true` to keep a post out of the build and feed. To record a revision, add an optional `updated` date in the same format. Edit `src/content/pages/about.md` to update the About page.

## Add a project

Add an entry to `src/data/projects.ts` with a `name`, `description`, and `url`. Add `repo` for a source link, `tags` for labels, or `featured: true` to include the project on the home page.

## Deploy

With GitHub Pages set to use GitHub Actions, pushes to `main` and manual workflow runs build and deploy `dist/`. The custom domain is configured in the repository’s Pages settings.

RetirePlan is deployed by its own repository and uses `/retire-plan/`. Keep that path out of this site’s files and routes. The deploy workflow runs `npm run check:reserved` after the build to enforce this.
