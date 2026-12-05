# Alex Sparkes - Portfolio

Source for [alexspark.es](https://alexspark.es), the personal portfolio of Alex Sparkes, co-founder and CTO of Heuro Studios.

## Stack

- [Next.js 16](https://nextjs.org) (App Router, Turbopack) and React 19
- TypeScript 6 (strict)
- Tailwind CSS v4 (CSS-first config in `styles/globals.css`, PostCSS via `@tailwindcss/postcss`) with `tw-animate-css`
- shadcn/ui-style primitives in `components/ui` built on Radix UI, `class-variance-authority`, `clsx` and `tailwind-merge`
- Framer Motion, Lucide and Simple Icons, `next-themes` for light/dark mode
- Fonts via `next/font/google` (Archivo with its width axis, Lexend Deca)
- Vercel Speed Insights and Umami for analytics
- [Bun](https://bun.sh) as package manager, ESLint 9 flat config (`eslint-config-next`)

## Getting started

Requires Node.js 20.9 or newer and Bun.

```sh
bun install
bun dev
```

The dev server runs at http://localhost:3000.

## Scripts

| Script              | What it does                                        |
| ------------------- | --------------------------------------------------- |
| `bun dev`           | Start the dev server                                |
| `bun run build`     | Production build                                    |
| `bun start`         | Serve the production build                          |
| `bun run lint`      | Run ESLint (`lint:fix` to auto-fix)                 |
| `bun run typecheck` | Type-check with `tsc --noEmit`                      |
| `bun run analyze`   | Open Next's Turbopack bundle analyzer               |

## Structure

```
app/            Routes: home, /work, /work/[slug], /work/company/[slug], /gallery
                plus robots.ts, sitemap.ts, manifest.ts, icon.tsx, apple-icon.tsx, opengraph-image.tsx, not-found.tsx, global-error.tsx
components/     layout/ (navbar, footer), sections/ (page sections), ui/ (primitives)
data/           JSON content: projects, experience, gallery
lib/            Shared helpers (cn)
public/         Static images and logos
styles/         globals.css (Tailwind theme and tokens)
```

Content lives in `data/*.json`. Adding an entry to `projects.json` or `experience.json` (each with a unique `slug`) creates its detail page and adds it to the sitemap automatically at build time.

Remote images are served through `next/image`; allowed hosts are listed in `next.config.mjs` (`images.remotePatterns`).

## Contact

Alex Sparkes - [@alexmsparkes](https://x.com/alexmsparkes) - alexsparkes@gmail.com
