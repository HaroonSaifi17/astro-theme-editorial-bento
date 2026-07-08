# Astro Theme: Editorial Bento

A premium, bold, editorial-style portfolio template built with Astro + Svelte. Designed to showcase projects, experience, blog posts, and case studies with crisp motion and high-contrast bento typography.

![Preview](public/images/preview.png)

![Astro](https://img.shields.io/badge/Astro-Framework-ff5d01?logo=astro&logoColor=fff)
![Svelte](https://img.shields.io/badge/Svelte-UI-ff3e00?logo=svelte&logoColor=fff)
![Tailwind CSS](https://img.shields.io/badge/Tailwind-CSS-38bdf8?logo=tailwindcss&logoColor=fff)
![MDX](https://img.shields.io/badge/MDX-Content-000000?logo=mdx&logoColor=fff)
![Bun](https://img.shields.io/badge/Bun-Tooling-000000?logo=bun&logoColor=fff)
![License](https://img.shields.io/badge/License-MIT-22c55e)

## Features

- Editorial typography and strong hierarchy
- Astro content collections with MDX for blog posts and case studies
- Svelte components for interactive sections
- Tailwind CSS theme tokens and global styling
- GSAP scroll-triggered reveals
- View Transitions between list and detail pages
- Optional Astro 6 CSP support (enabled via env flag)

## Tech Stack

- Astro
- Svelte
- Tailwind CSS
- MDX
- GSAP
- Bun

## Requirements

- Bun (recommended for scripts below)
- Node.js `>= 22.12.0` (see `.nvmrc`)

## Quick Start

```bash
bun install
bun dev
```

Open `http://localhost:4321`.

## Build and Preview

```bash
bun build
bun preview
```

## Astro 6 Features

### CSP (optional)

Astro CSP is available behind an env toggle because this site currently uses View Transitions (`<ClientRouter />`) and Shiki-powered syntax highlighting, which are limited with CSP mode.

Enable it only when testing CSP behavior:

```bash
ASTRO_ENABLE_CSP=true bun build
```

When the variable is not set, CSP remains disabled.

## Scripts

| Command | Description |
| --- | --- |
| `bun dev` | Start the dev server |
| `bun build` | Build the production site |
| `bun preview` | Preview the production build |
| `bun lint` | Run Biome lint |
| `bun format` | Format with Biome |

## Project Structure

```text
src/
  components/         Svelte components
  content/
    blog/             Blog posts (MDX)
    case-studies/     Case studies (MDX)
  layouts/            Page layouts
  pages/              Astro routes
  styles/             Global styles and tokens
```

## Customize

### 1. Site Configuration
The easiest way to customize this portfolio with your own details is by modifying the central config file:
- **Location**: `src/lib/config.ts`
- **What you can change**:
  - `SITE`: Name, job title, description, email, GitHub/LinkedIn/Twitter/LeetCode usernames, and live status.
  - `TECH_STACK`: The list of technologies displayed on the marquee ticker.
  - `PROJECTS`: The list of selected works displayed on the homepage.
  - `EXPERIENCE`: Your professional career history.

Modifying this file will automatically update the homepage, bento grid code block, watermark, email links, social handles, RSS feed, web app manifest, and JSON-LD structured schemas across all pages.

### 2. Content (Blog & Case Studies)
- **Blog Posts**: Add, edit, or remove MDX files in `src/content/blog/`.
- **Case Studies**: Add, edit, or remove MDX/Markdown files in `src/content/case-studies/`.

### 3. Styling & Colors
- Adjust fonts, color tokens, and styling in `src/styles/global.css`.

## Deployment

This is a static Astro build. After running `bun build`, you can deploy the generated `dist/` directory to Vercel, Netlify, Cloudflare Pages, GitHub Pages, or any static hosting provider.

## License

MIT. See `LICENSE`.
