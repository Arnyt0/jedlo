# AccessDossier

EAA compliance **documentation** platform for EU businesses.

> This product documents compliance. It does not certify it.
> Automated testing detects roughly 25–33% of WCAG issues.
> We never ship or recommend accessibility overlays.

## What’s included

1. Next.js 15 + accessible UI
2. Free Accessibility Statement generator
3. Country / platform / concept guides + enforcement-body lookup
4. Postgres + Drizzle + Better Auth magic links
5. Playwright/axe worker for free checker + multi-page crawls
6. Sites CRUD + dashboard
7. Findings UI + crawl queue
8. Polar checkout/webhook scaffold + local billing bypass
9. Statement versioning + hosted `/s/[slug]` pages
10. EN 301 549 / WCAG 2.2 manual matrix
11. Immutable conformance report snapshots (HTML print/PDF)

## Run locally

```bash
cp .env.example .env.local
npm install
npm run db:migrate

# terminal 1 — web app
npm run dev

# terminal 2 — scan worker
npm run worker
```

Open http://localhost:3000

- Free tools: `/statement-generator`, `/checker`, `/guides`
- Sign in: `/sign-in` (magic link prints to server console without Resend)
- Paid features locally: Billing → “Activate Solo/Agency locally” (`ALLOW_DEV_BILLING=true`)

## Scripts

- `npm run dev` / `build` / `start` / `lint`
- `npm run worker` — axe-core + Playwright service on `:8787`
- `npm run db:generate|migrate|push|studio`

## Important product rules

- Never implies certification or legal compliance
- Never ships overlays
- Free generator + single-URL checker stay ungated
- Site limits and paid features are enforced server-side
- Report `snapshot_json` is immutable once generated
