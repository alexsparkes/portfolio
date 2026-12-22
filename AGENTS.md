# AGENTS.md

Personal portfolio at alexspark.es: Astro static pages with React islands, hosted on Cloudflare Workers.

**Pushing to `main` deploys to production** (Cloudflare Workers Builds: `bun run build`, then `bunx cf deploy --prebuilt`). Do not push unless asked.

## Commands

- `bun run check`: lint and typecheck. There are no tests and no formatter, so there is no `test` or `format:check`.
- `bun run build`: production build into `.cloudflare/output`. CI runs `check`, then this.

## Things the code does not make obvious

- Deploys use `cf` and `cloudflare.config.ts`. Do not add a `wrangler.jsonc` or deploy with `wrangler`.
- The deploy command lives in the Worker's build settings in the Cloudflare dashboard, not in this repo.
- `components/`, `data/`, `lib/` and `styles/` sit at the repo root, not under `src/`. `@/` is the root.
- `data/projects.json` and `data/experience.json` entries get their pages and sitemap URLs from `slug`. A new static page must be added to `src/pages/sitemap.xml.ts` by hand.
- URLs have no trailing slash: `trailingSlash` and `build.format` in `astro.config.mjs` must agree with `htmlHandling` in `cloudflare.config.ts`.
- The inline theme script in `src/layouts/BaseLayout.astro` repeats the logic in `lib/theme.ts`. Change both together.
- Design rules are in `DESIGN.md`.
