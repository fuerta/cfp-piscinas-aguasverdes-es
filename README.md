# Aguas Verdes — Piscinas Naturales (Fuerteventura)

Independent multilingual tourist guide for **Las Piscinas Naturales de Aguas Verdes** (*Charco de los Peñascos*) on the west coast of Fuerteventura, published by My Fuerta Ltd.

## Routes & Locales

| Route | Language |
| :--- | :--- |
| `/` | Español (default) |
| `/en/` | English |
| `/de/` | Deutsch |
| `/pl/` | Polski |

All localized copy lives in [`lib/translations.ts`](./lib/translations.ts) and renders through the shared [`components/page-template.tsx`](./components/page-template.tsx) layout.

## Tech Stack

- **Framework**: Next.js 16 (App Router, `output: 'export'` static HTML export)
- **UI & Styling**: React 19, Tailwind CSS v4, Lucide icons
- **Language & Tooling**: TypeScript 5, Node.js >= 20.9, pnpm 10

## Local Development

```bash
pnpm install
pnpm dev        # Start local dev server at http://localhost:3000
pnpm typecheck  # Run TypeScript check (tsc --noEmit)
pnpm build      # Build static export into ./out
```

## Deployment (Cloudflare Workers Static Assets)

Deployed automatically from the `main` branch via **Cloudflare Workers Builds** using [`wrangler.jsonc`](./wrangler.jsonc):

| Setting | Value |
| :--- | :--- |
| **Worker name** | `piscinas-aguasverdes-es` *(note: differs from repo name `cfp-piscinas-aguasverdes-es`)* |
| **Build command** | `pnpm run build` |
| **Deploy command** | `npx wrangler deploy` |
| **Version command** | `npx wrangler versions upload` |
| **Root directory** | `/` |
| **Assets directory** | `./out` (configured in `wrangler.jsonc`) |
