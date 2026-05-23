# Code Reading Notes

A personal technical blog built with Astro, MDX, and Pagefind.

## Prerequisites

Install Node.js 22.12.0 or newer. The project was verified with Node.js 24.16.0 and npm 11.13.0.

## Local Development

```powershell
npm install
npm run dev
```

The dev server starts the Astro site. Pagefind search is generated only after a production build.

## Production Build

```powershell
npm run build
npm run preview
```

The `build` script runs `astro build` and then creates the Pagefind index inside `dist/pagefind`.

## Writing Posts

Create Markdown or MDX files in `src/content/blog`.

```yaml
---
title: "Understanding a Training Loop"
description: "A short summary used in lists, RSS, and metadata."
pubDate: 2026-05-23
updatedDate: 2026-05-23
lang: zh
tags: ["Distributed Training", "Code Reading"]
draft: false
---
```

Set `draft: true` to keep a post out of production pages.

## Comments

Comments are powered by [Giscus](https://giscus.app/) and appear at the bottom of every published post.

To enable them:

1. Push this blog to a public GitHub repository.
2. Enable Discussions for the repository.
3. Install the [Giscus GitHub App](https://github.com/apps/giscus) for the repository.
4. Open [giscus.app](https://giscus.app/) and generate the repository, category, and ID values.
5. Copy `.env.example` to `.env` and fill in:

```powershell
PUBLIC_GISCUS_REPO="owner/repo"
PUBLIC_GISCUS_REPO_ID="..."
PUBLIC_GISCUS_CATEGORY="Announcements"
PUBLIC_GISCUS_CATEGORY_ID="..."
```

The comments component uses the page pathname as the discussion mapping, so each post gets its own discussion thread. It also follows the site's light/dark theme toggle.

## Deploying

### Cloudflare Pages

Cloudflare Pages is the recommended default if you do not have a custom domain yet. This site is configured for `https://zejwang.pages.dev`, and you can bind your own domain later.

1. Push this `blog` directory to a GitHub repository.
2. Create a Cloudflare Pages project connected to that repository.
3. Use these build settings:
   - Framework preset: `Astro`
   - Build command: `npm run build`
   - Output directory: `dist`
   - Root directory: `blog` if the repository root also contains other folders
   - Node version: `22.12.0` or newer
4. Add these environment variables if you already have them:
   - `NODE_VERSION`: `22.12.0`
   - `SITE_URL`: `https://zejwang.pages.dev`
   - `PUBLIC_GISCUS_REPO`
   - `PUBLIC_GISCUS_REPO_ID`
   - `PUBLIC_GISCUS_CATEGORY`
   - `PUBLIC_GISCUS_CATEGORY_ID`

To get `https://zejwang.pages.dev`, set the Cloudflare Pages project name to `zejwang` if that subdomain is available. If Cloudflare says the name is taken, choose another project name and update `SITE_URL` to the URL Cloudflare gives you.

### Vercel

1. Import the repository in Vercel.
2. Set the project root to `blog` if the repository also contains other folders.
3. Use these settings:
   - Framework preset: Astro
   - Build command: `npm run build`
   - Output directory: `dist`

## Site URL

The site URL is configured in this order:

1. `SITE_URL`
2. Cloudflare Pages `CF_PAGES_URL`
3. Vercel `VERCEL_URL`
4. `http://localhost:4321` for local builds

Set `SITE_URL` when you want a stable canonical URL for RSS, sitemap, and robots.txt. For the current Cloudflare Pages deployment, use `https://zejwang.pages.dev`.
