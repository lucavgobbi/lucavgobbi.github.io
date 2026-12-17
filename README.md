# Luca Gobbi’s personal site

A static Astro blog and portfolio for software notes and projects.

[![Buy me a coffee](https://img.buymeacoffee.com/button-api/?text=Buy%20me%20a%20coffee&emoji=&slug=lucavgobbi&button_colour=FFDD00&font_colour=000000&font_family=Cookie&outline_colour=000000&coffee_colour=ffffff)](https://www.buymeacoffee.com/lucavgobbi)

[Live site](https://pages.gobbi.fyi/) · [GitHub](https://github.com/lucavgobbi) · [LinkedIn](https://www.linkedin.com/in/lucavgobbi/)

## Domain and reserved paths

This repository is the GitHub Pages user site for `lucavgobbi` and owns the custom domain `pages.gobbi.fyi`. Other public Pages sites on the same account inherit that domain when their repository has no custom domain. GitHub serves each one at `https://pages.gobbi.fyi/<repo-name>/`. [GitHub Pages custom domains](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/about-custom-domains-and-github-pages#using-a-custom-domain-across-multiple-repositories)

```text
pages.gobbi.fyi/
|-- /              lucavgobbi/lucavgobbi.github.io
|-- /bike-trainer/ lucavgobbi/bike-trainer
`-- /retire-plan/  lucavgobbi/retire-plan
```

Each project site owns its path prefix. Keep those paths free of this site's pages and static assets. After a build, `npm run check:reserved` checks every repository name listed in [`src/data/reserved-projects.json`](src/data/reserved-projects.json) and fails if the corresponding top-level file or directory exists in `dist/`.

Reserve only project sites that share `pages.gobbi.fyi`. For an independently hosted project such as Vibe Poker Planning on Vercel, add its full URL to `src/data/projects.ts`.

### Add a GitHub Pages project site

- [ ] In the project repository, set **Settings → Pages → Source** to **GitHub Actions** and set up its own deploy workflow.
- [ ] Set the project's build base path to `/<repo-name>/` so its asset URLs include the prefix. Upload the contents of the project's output directory as the Pages artifact.
- [ ] Leave **Custom domain** empty in the project repository. Verify the deployed page and its assets at `https://pages.gobbi.fyi/<repo-name>/`.
- [ ] Add the project to [`src/data/projects.ts`](src/data/projects.ts) with `url: "/<repo-name>/"`.
- [ ] Add the bare repository name, such as `"retire-plan"`, to [`src/data/reserved-projects.json`](src/data/reserved-projects.json). Run `npm run build` and `npm run check:reserved`.

## Stack and structure

Astro 7 with strict TypeScript, Markdown and MDX, Shiki for syntax highlighting, and CSS with self-hosted variable fonts. Astro generates the static HTML, RSS feed, and sitemap.

```text
astro.config.mjs                   Static output, site URL, and integrations
.github/workflows/deploy.yml       CI and GitHub Pages deployment
scripts/check-reserved.mjs         Checks dist/ for reserved project paths
public/                            Favicon and social preview image
src/
|-- assets/projects/               Project screenshots
|-- components/                    Navigation and post/project lists
|-- content.config.ts              Post frontmatter schema
|-- content/
|   |-- pages/about.md             About copy
|   `-- posts/                     Markdown and MDX posts
|-- data/
|   |-- projects.ts                Project cards
|   |-- reserved-projects.json     Repository names reserved for project sites
|   `-- site.ts                    Site name, bio, and social profiles
|-- layouts/SiteLayout.astro        Shared page shell, metadata, and footer
|-- pages/                         Routes, including rss.xml.ts
`-- styles/site.css                 Theme tokens and typography
```

## Local development

Use Node.js **22.23.4 or newer**. CI uses Node 22. From the repository root, run `npm ci`, then `npm run dev` and open the URL it prints.

| Command | What it does |
| --- | --- |
| `npm ci` | Installs dependencies from the lockfile. |
| `npm run dev` | Starts the development server with live reload. |
| `npm run check` | Runs `astro check` for type and template diagnostics. |
| `npm run build` | Generates the static site in `dist/`. |
| `npm run check:reserved` | Checks the built output for reserved paths. Run it after the build. |
| `npm run preview` | Serves the built site locally. Run it after the build. |

## Writing posts

Add a `.md` or `.mdx` file to `src/content/posts/`. A file named `my-post.md` appears at `/posts/my-post/`. Use MDX when the post needs components or JSX.

| Field | Type | Required | Default |
| --- | --- | --- | --- |
| `title` | Nonempty string | Yes | None |
| `description` | Nonempty string | Yes | None |
| `date` | Date (`YYYY-MM-DD`) | Yes | None |
| `updated` | Date (`YYYY-MM-DD`) | No | Unset |
| `tags` | Array of nonempty strings | Yes | None. Use `[]` for an untagged post. |
| `draft` | Boolean | No | `false` |

```md
---
title: My post
description: A short summary for post lists, RSS, and link previews.
date: 2026-12-06
tags: [software]
---

Write your post here.
```

- Set `draft: true` to keep the post out of the build and RSS. Published posts appear newest first. Use consistent tag names for the generated tag pages.
- Put images in `src/assets/` and reference them relative to the post, for example `![RetirePlan projection charts](../../assets/projects/retire-plan.webp)`. Astro processes local Markdown images. In MDX you can also import an image and render it with `<Image />` from `astro:assets`. Files placed in `public/` use root-relative URLs and are served as-is. [Astro image guide](https://docs.astro.build/en/guides/images/)
- Use fenced code blocks with a language such as `js` or `bash` to enable Shiki highlighting in both themes.

## Projects

Edit the `projects` array in [`src/data/projects.ts`](src/data/projects.ts).

| Field | Type | Required | Purpose |
| --- | --- | --- | --- |
| `name` | String | Yes | Card title. |
| `description` | String | Yes | One-sentence subtitle for the card. |
| `summary` | String | No | Two or three sentences about the project for the Projects page. |
| `highlights` | String array | No | Three to five short feature bullets for the Projects page. |
| `stack` | String array | No | Technology labels for the Projects page. |
| `url` | String | Yes | Absolute URL or a root-relative path such as `/retire-plan/`. |
| `repo` | String | No | Source code URL. |
| `tags` | String array | No | Other labels shown on the Projects page. |
| `featured` | Boolean | No | Includes the project in the homepage's compact featured list. |
| `image` | Astro `ImageMetadata` | No | Imported screenshot for the Projects page. A featured project without one uses a decorative fallback there. |
| `imageAlt` | String | No | Describe what a meaningful screenshot shows. Leave empty for a decorative image. |

To make a screenshot, build and preview the project in its own checkout. Open a representative screen with sample data in a desktop browser, capture the relevant area, and export it as a WebP about 1200 pixels wide. Save it in `src/assets/projects/`, import it in `projects.ts`, and set `image` and `imageAlt`.

## Customizing

| Change | Where |
| --- | --- |
| Site name, homepage bio, and profile URLs | [`src/data/site.ts`](src/data/site.ts). The profile list also feeds the About page and page metadata. |
| About copy and description | [`src/content/pages/about.md`](src/content/pages/about.md) |
| Accent and light/dark theme tokens | [`src/styles/site.css`](src/styles/site.css), under `:root` |
| Fonts | Fontsource imports in [`src/layouts/SiteLayout.astro`](src/layouts/SiteLayout.astro) and font families in [`src/styles/site.css`](src/styles/site.css) |
| Main navigation | The `links` array in [`src/components/SiteHeader.astro`](src/components/SiteHeader.astro) |
| Favicon and link preview artwork | [`public/`](public/). Update `social-card.png` when changing the name or bio on the artwork. |

## Deploy and CI

Pull requests targeting `main` run `npm ci`, `npm run check`, `npm run build`, and `npm run check:reserved`. Pushes to `main` and manual runs on `main` also upload `dist/` and deploy it to GitHub Pages. Concurrency is grouped by Git ref. A new PR run cancels its superseded run. On `main`, the active build and deploy finish while a newer run can replace the queued run. [Deployment workflow](.github/workflows/deploy.yml)

In this repository's **Settings → Pages**, set **Source** to **GitHub Actions**, set **Custom domain** to `pages.gobbi.fyi`, and select **Enforce HTTPS** once available. Pages reads the domain from its settings for Actions deployments. The repository's `CNAME` file records the intended domain. [GitHub Pages domain setup](https://docs.github.com/en/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site)

## Troubleshooting

| Symptom | What to check |
| --- | --- |
| `/<repo-name>/` returns 404 | Check that Pages is enabled and the project's workflow deployed successfully. Confirm its custom domain is empty, its base is `/<repo-name>/`, and `index.html` is at the artifact root. |
| Project page loads but assets return 404 | Inspect failed requests for the `/<repo-name>/` prefix. Correct the project's base path and rebuild. |
| Custom domain disappears after a settings change | Restore `pages.gobbi.fyi` in **Settings → Pages** on this repository. Check that the DNS CNAME points to `lucavgobbi.github.io`. |
| HTTPS certificate is pending | Check the Pages DNS status and wait for GitHub to provision the certificate. Select **Enforce HTTPS** when it becomes available. [GitHub Pages HTTPS guide](https://docs.github.com/en/pages/getting-started-with-github-pages/securing-your-github-pages-site-with-https) |
