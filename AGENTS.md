# AGENTS.md

Project-specific guidelines for coding agents working in this repository.

## Commands & Verification
- Use **pnpm** (`packageManager` is pinned in `package.json`).
- Always run `pnpm typecheck` and `pnpm build` to verify changes before finishing.

## Architecture & Constraints
- **Static export only**: `next.config.mjs` sets `output: 'export'`, `trailingSlash: true`, and `images: { unoptimized: true }`. Do not use Server Actions, API Route Handlers, dynamic SSR APIs (`cookies()`, `headers()`), or runtime image optimization.
- **Asset sizes**: Because `images.unoptimized` is `true`, compress and size any images added to `public/images/` appropriately before committing.
- **Translations**: All user-facing text is centralized in `lib/translations.ts` and validated with `satisfies Record<Locale, Translation>`. Update all four locales (`es`, `en`, `de`, `pl`) whenever adding or changing fields, and keep internal locale links trailing-slashed (`/`, `/en/`, `/de/`, `/pl/`).
- **Minimal dependencies**: Keep `components/ui/` and `package.json` lean—only add UI primitives or npm packages that are actively imported. Do not re-enable `typescript.ignoreBuildErrors`.

## Deployment Guardrails (Cloudflare Workers)
- Hosted on **Cloudflare Workers (Static Assets)** via `wrangler.jsonc` (serving `./out`), **not** Vercel. Do not add `@vercel/*` packages.
- **Do not change `"name": "piscinas-aguasverdes-es"`** in `wrangler.jsonc`—Cloudflare Workers Builds requires it to match the Worker name in the dashboard rather than the `cfp-*` Git repository name.
- Never commit build artifacts (`out/`, `.next/`).
