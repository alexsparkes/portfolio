# Alex Sparkes - Portfolio

Source for [alexspark.es](https://alexspark.es), the personal portfolio of Alex Sparkes, co-founder and CTO of Heuro Studios.

It's a mostly static site: Astro renders every page to HTML at build time, and small React islands add interactivity (the hero, gallery, lightbox, theme toggle) only where it's needed.

## Stack

- [Astro 7](https://astro.build) with `@astrojs/react` islands (React 19), built to static HTML
- TypeScript 6 (strict). Held below 7 until `astro check` and `typescript-eslint` support it
- Tailwind CSS v4 via `@tailwindcss/vite`, with CSS-first config and design tokens in `styles/globals.css`, plus `tw-animate-css`
- shadcn/ui-style primitives in `components/ui`, built on Radix UI, `class-variance-authority`, `clsx` and `tailwind-merge`
- Framer Motion, Lucide and Simple Icons
- Light, dark and system themes through a small hook in `lib/theme.ts` (stored in `localStorage`)
- Fonts self-hosted through Fontsource: Archivo (with its width axis) and Lexend Deca
- [Umami](https://umami.is) for privacy-friendly analytics
- Hosted on Cloudflare Workers (static assets) and deployed with the [`cf` CLI](https://developers.cloudflare.com/cf/)
- [Bun](https://bun.sh) as package manager, ESLint 10 flat config with `typescript-eslint` and `eslint-plugin-react-hooks`

## Getting started

Requires Node.js 20.9 or newer and Bun.

```sh
bun install
bun dev
```

The dev server runs at http://localhost:4321.

## Scripts

| Script                | What it does                                              |
| --------------------- | --------------------------------------------------------- |
| `bun dev`             | Start the Astro dev server                                |
| `bun run build`       | Production build (static pages, plus Cloudflare output)   |
| `bun run preview`     | Serve the production build locally                        |
| `bun run lint`        | Run ESLint (`lint:fix` to auto-fix)                       |
| `bun run typecheck`   | `astro check` plus `tsc --noEmit`                         |
| `bun run check`       | Lint and typecheck, as CI runs them                       |
| `bun run deploy`      | Build, then deploy with `cf deploy --prebuilt`            |
| `bun run generate-types` | Regenerate Cloudflare types with `cf workers types`    |

## Structure

```
src/pages/      Routes: index, work, work/[slug], work/company/[slug], gallery, 404, sitemap.xml
src/layouts/    BaseLayout.astro (head, metadata, structured data, analytics)
components/     layout/ (navbar, footer), sections/ (page sections and islands), ui/ (primitives), icons/
data/           JSON content: projects, experience, gallery, press
lib/            Shared helpers (cn, theme hook)
public/         Static images, logos, icons, manifest, robots.txt and the _headers file
styles/         globals.css (Tailwind theme and tokens)
```

Design decisions (colours, type scale, components) are written up in [`DESIGN.md`](./DESIGN.md).

## Content

Content lives in `data/*.json`. Adding an entry to `projects.json` or `experience.json`, each with a unique `slug`, creates its detail page and adds it to `sitemap.xml` automatically at build time.

Each project has a `group` of `game`, `client` or `side`, which decides where it appears on the work page. A project's `status` and `year` show as chips on its card.

## Deployment

Cloudflare Workers Builds deploys every push to `main`:

- **Build command:** `bun run build`
- **Deploy command:** `bunx cf deploy --prebuilt`
- **Config:** `cloudflare.config.ts` (worker name, compatibility date, static asset handling)

`cf` ignores `wrangler.jsonc`, which is no longer in the repo. Pushes to other branches build as previews using the separate Previews Base settings in the Cloudflare dashboard.

CI (`.github/workflows/ci.yml`) runs `bun run check` (lint and typecheck) and a build on every push to `main` and on pull requests.

Security and caching headers (`X-Frame-Options`, long-lived caching for `/_astro/*`) are set in `public/_headers`.

## Contact

Alex Sparkes - [@alexmsparkes](https://x.com/alexmsparkes) - alexsparkes@gmail.com
