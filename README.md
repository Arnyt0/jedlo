# AccessDossier

EAA compliance **documentation** platform for EU businesses.

> This product documents compliance. It does not certify it.
> Automated testing detects roughly 25–33% of WCAG issues.
> We never ship or recommend accessibility overlays.

## Free site + auth foundation

Build order steps 1–4 from the product spec:

1. Next.js 15 App Router + TypeScript + Tailwind + accessible UI primitives
2. Ungated Accessibility Statement generator (`sessionStorage` only)
3. Enforcement-body lookup + country / platform / concept guides
4. Drizzle schema + migrations + Better Auth magic links

Also included: landing, checker UI + rate-limited API scaffold, pricing, about, contact, legal pages, overlays credibility page, sitemap/robots, `/sign-in`, protected `/app` shell.

## Scripts

```bash
cp .env.example .env.local
npm install
npm run db:migrate
npm run dev
npm run build
npm start
npm run lint
```

Database helpers: `npm run db:generate` · `npm run db:migrate` · `npm run db:push` · `npm run db:studio`

## Stack (current)

- Next.js 15 (App Router)
- TypeScript (strict)
- Tailwind CSS 4
- Postgres + Drizzle ORM
- Better Auth (magic links only, no passwords)
- Resend (optional in dev — links print to console)
- zod, date-fns

Paid product layers (Sites CRUD, Polar, Playwright worker, PDFs) follow in later steps.

## Auth notes

- Sign in at `/sign-in` with an email magic link
- Without `RESEND_API_KEY`, the link is logged in the server console
- Free tools stay ungated forever

## Accessibility

The product UI targets WCAG 2.2 AA: semantic HTML, visible focus, keyboard access, labelled form errors via `aria-describedby`, and `prefers-reduced-motion` support.
