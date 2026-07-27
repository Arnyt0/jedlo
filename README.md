# AccessDossier

EAA compliance **documentation** platform for EU businesses.

> This product documents compliance. It does not certify it.
> Automated testing detects roughly 25–33% of WCAG issues.
> We never ship or recommend accessibility overlays.

## Free site (this release)

Build order steps 1–3 from the product spec:

1. Next.js 15 App Router + TypeScript + Tailwind + accessible UI primitives
2. Ungated Accessibility Statement generator (`sessionStorage` only)
3. Enforcement-body lookup + country / platform / concept guides

Also included: landing, checker UI + rate-limited API scaffold, pricing, about, contact, legal pages, overlays credibility page, sitemap/robots.

## Scripts

```bash
npm install
npm run dev
npm run build
npm start
npm run lint
```

## Stack (current)

- Next.js 15 (App Router)
- TypeScript (strict)
- Tailwind CSS 4
- zod, date-fns

Paid product layers (auth, Drizzle/Postgres, Polar, Playwright worker, PDFs) are intentionally not in this release — ship the free SEO funnel first.

## Accessibility

The product UI targets WCAG 2.2 AA: semantic HTML, visible focus, keyboard access, labelled form errors via `aria-describedby`, and `prefers-reduced-motion` support.
