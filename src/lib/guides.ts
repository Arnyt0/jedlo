export type GuideCategory = "country" | "platform" | "concept";

export type Guide = {
  slug: string;
  title: string;
  description: string;
  category: GuideCategory;
  countryCode?: string;
  updatedAt: string;
  body: string;
};

export const GUIDES: Guide[] = [
  {
    slug: "eaa-slovakia",
    title: "EAA compliance in Slovakia",
    description:
      "What the European Accessibility Act requires of Slovak consumer-facing websites, who enforces it, and what your Accessibility Statement must contain.",
    category: "country",
    countryCode: "SK",
    updatedAt: "2026-07-01",
    body: `## What the EAA requires

The European Accessibility Act (Directive (EU) 2019/882) requires many consumer-facing digital products and services — including e-commerce and certain online services — to meet accessibility requirements aligned with **EN 301 549**, which references **WCAG**.

If your organisation sells goods or services online to consumers in the EU, treat Slovakia as in-scope unless your counsel confirms an exemption.

## Accessibility Statement

Publish a clear Accessibility Statement that follows the structure recognised under Commission Implementing Decision 2018/1523:

1. Compliance status (fully / partially / not compliant)
2. Non-accessible content, with reasons
3. Preparation date and evaluation method
4. Feedback contact and response time
5. Link to the national enforcement procedure

## Enforcement

Confirm the current competent market surveillance authority for your sector in Slovakia before publishing. Authority names and portals change — verify periodically.

## Practical next steps

- Run an automated scan, then do manual testing (keyboard, screen reader, forms, media).
- Draft your self-declared statement with the free AccessDossier generator.
- Keep a dated remediation log for information requests.

Automated testing detects roughly 25–33% of WCAG issues. A scan is documentation input, not compliance.`,
  },
  {
    slug: "eaa-czech-republic",
    title: "EAA compliance in the Czech Republic",
    description:
      "EAA obligations for Czech websites, statement requirements, and enforcement context.",
    category: "country",
    countryCode: "CZ",
    updatedAt: "2026-07-01",
    body: `## Overview

Czech organisations with consumer-facing websites should prepare for EAA obligations covering digital services in scope of Directive (EU) 2019/882.

## Statement expectations

Regulators look for a **published, dated** Accessibility Statement with:

- An honest compliance declaration
- Itemised non-accessible content
- Contact channels for barrier reports
- A path to the national enforcement body

Do not outsource credibility to an overlay widget. Overlays do not create compliance.

## Testing approach

Combine automated checks with manual assessment against WCAG 2.2 AA / EN 301 549. Document what you tested, when, and by whom.`,
  },
  {
    slug: "eaa-poland",
    title: "EAA compliance in Poland",
    description:
      "Polish market context for EAA website accessibility, statements, and documentation.",
    category: "country",
    countryCode: "PL",
    updatedAt: "2026-07-01",
    body: `## Why this matters

Polish e-commerce and consumer service sites selling into the EU are a core EAA audience. Buyers and regulators increasingly ask for documented accessibility posture — not marketing claims.

## What to publish

Produce a self-declared Accessibility Statement and keep evidence: scan summaries, manual test notes, and remediation dates.

## Honest tooling

AccessDossier helps you write and (on paid plans) host that documentation. It does not certify compliance.`,
  },
  {
    slug: "eaa-hungary",
    title: "EAA compliance in Hungary",
    description:
      "Hungarian guidance scaffold for EAA website accessibility statements and enforcement links.",
    category: "country",
    countryCode: "HU",
    updatedAt: "2026-07-01",
    body: `## Scope

If you operate a consumer-facing website or service covered by the EAA, prepare an Accessibility Statement and a testing evidence trail.

## Documentation first

Start with the free statement generator, then expand into multi-page scanning and EN 301 549 self-assessment reporting when you need procurement-ready documentation.`,
  },
  {
    slug: "eaa-austria",
    title: "EAA compliance in Austria",
    description:
      "Austrian EAA / accessibility statement expectations for private-sector websites.",
    category: "country",
    countryCode: "AT",
    updatedAt: "2026-07-01",
    body: `## Requirements in plain language

Publish how accessible your site is, what is not accessible yet, how people can report barriers, and where to escalate.

## Confirm the authority

Enforcement and market surveillance contacts should be confirmed for your jurisdiction before you publish the enforcement section of your statement.`,
  },
  {
    slug: "eaa-germany",
    title: "EAA / BFSG Anforderungen for websites in Germany",
    description:
      "How the Barrierefreiheitsstärkungsgesetz (BFSG) and EAA affect German consumer websites — statements, testing, and documentation.",
    category: "country",
    countryCode: "DE",
    updatedAt: "2026-07-01",
    body: `## BFSG and the EAA

In Germany, private-sector digital accessibility obligations for many consumer products and services are implemented via the **Barrierefreiheitsstärkungsgesetz (BFSG)** alongside the European Accessibility Act framework.

## What websites need to do

- Meet applicable accessibility requirements (aligned with EN 301 549 / WCAG)
- Provide accessibility information / an Accessibility Statement
- Offer a feedback channel for barriers
- Keep documentation ready for market surveillance information requests

## What does not help

Accessibility **overlay widgets** do not make a site compliant and are widely criticised by disability organisations and accessibility specialists. Do not treat an overlay as a BFSG solution.

## Documentation workflow

1. Test (automated + manual)
2. Declare status honestly
3. Publish a dated statement
4. Track remediation over time

AccessDossier is built for that documentation workflow — not for fake certification.`,
  },
  {
    slug: "eaa-netherlands",
    title: "EAA compliance in the Netherlands",
    description:
      "Dutch EAA website accessibility overview for consumer-facing services.",
    category: "country",
    countryCode: "NL",
    updatedAt: "2026-07-01",
    body: `## Practical checklist

- Identify whether your online service is in scope
- Assess against WCAG 2.2 AA / EN 301 549
- Publish a clear Accessibility Statement
- Respond to feedback within your stated timeframe
- Keep evidence for enforcement queries

Automated scans alone are insufficient. Manual testing is required for a complete assessment.`,
  },
  {
    slug: "eaa-france",
    title: "EAA compliance in France",
    description:
      "French context for EAA digital accessibility documentation and statements.",
    category: "country",
    countryCode: "FR",
    updatedAt: "2026-07-01",
    body: `## Documentation expectations

French and EU buyers increasingly request accessibility information during procurement. A dated self-assessment report and public statement are stronger than marketing claims.

Use structured documentation: compliance status, known barriers, methodology, and contact routes.`,
  },
  {
    slug: "eaa-italy",
    title: "EAA compliance in Italy",
    description:
      "Italian scaffold guide for EAA website accessibility statements.",
    category: "country",
    countryCode: "IT",
    updatedAt: "2026-07-01",
    body: `## Start here

Map your consumer-facing journeys, test them, declare remaining barriers, and publish a statement with enforcement information for Italy.

Confirm the competent authority URL before going live.`,
  },
  {
    slug: "eaa-spain",
    title: "EAA compliance in Spain",
    description:
      "Spanish EAA website accessibility statement and enforcement notes.",
    category: "country",
    countryCode: "ES",
    updatedAt: "2026-07-01",
    body: `## Key reminder

National transposition and competent bodies can vary in presentation. Always verify the current enforcement contact for your statement's enforcement section.

AccessDossier auto-suggests a starting point — you must confirm it.`,
  },
  {
    slug: "eaa-ireland",
    title: "EAA compliance in Ireland",
    description:
      "Irish guidance scaffold for European Accessibility Act website documentation.",
    category: "country",
    countryCode: "IE",
    updatedAt: "2026-07-01",
    body: `## For Irish consumer sites

Treat accessibility as an ongoing documentation practice: test, declare, remediate, re-review.

A hosted, versioned Accessibility Statement helps show regulators and customers that you maintain the document over time.`,
  },
  {
    slug: "shopify-accessibility",
    title: "EAA compliance on Shopify",
    description:
      "Common Shopify accessibility failures and how to document remediation for the European Accessibility Act.",
    category: "platform",
    updatedAt: "2026-07-01",
    body: `## Typical Shopify issues

- Theme contrast failures on sale badges and buttons
- Missing or vague alternative text on product images
- Keyboard traps in mega-menus and quick-view modals
- Form errors not announced to screen readers
- Decorative icons exposed without accessible names

## What to do

1. Audit your live theme, not just the editor preview
2. Fix theme-level components once (header, cart, filters)
3. Set content guidelines for product media and metafields
4. Publish an honest Accessibility Statement

## Overlays

Do not install an accessibility overlay app and call the job done. Overlays do not create EAA compliance.`,
  },
  {
    slug: "woocommerce-accessibility",
    title: "EAA compliance on WooCommerce",
    description:
      "WooCommerce / WordPress accessibility pitfalls for EU stores.",
    category: "platform",
    updatedAt: "2026-07-01",
    body: `## Common failure areas

- Inaccessible page builders
- Plugin-injected carousels without keyboard support
- Checkout fields missing labels
- Low-contrast sale pricing

## Documentation tip

Record which plugins introduce barriers. That evidence supports both remediation planning and your statement's non-accessible content section.`,
  },
  {
    slug: "webflow-accessibility",
    title: "EAA compliance on Webflow",
    description:
      "How Webflow sites often fail WCAG and how to document fixes for EAA buyers.",
    category: "platform",
    updatedAt: "2026-07-01",
    body: `## Watch-outs

Custom interactions can break focus order. Interactions that look polished visually are a frequent source of keyboard and screen-reader bugs.

Test every modal, tab, and slider with the keyboard only.`,
  },
  {
    slug: "wix-accessibility",
    title: "EAA compliance on Wix",
    description:
      "Wix platform accessibility notes for European consumer websites.",
    category: "platform",
    updatedAt: "2026-07-01",
    body: `## Reality check

Built-in platform helpers are not a substitute for WCAG conformance or an Accessibility Statement. Test the published site, declare remaining issues, and remediate.`,
  },
  {
    slug: "squarespace-accessibility",
    title: "EAA compliance on Squarespace",
    description:
      "Squarespace accessibility considerations for EAA documentation.",
    category: "platform",
    updatedAt: "2026-07-01",
    body: `## Focus areas

- Navigation keyboard access
- Image galleries and lightbox focus management
- Form labelling and error messaging
- Colour contrast in template variants

Document known limitations clearly in your statement.`,
  },
  {
    slug: "custom-website-accessibility",
    title: "EAA compliance for custom-built websites",
    description:
      "How custom stacks should approach EN 301 549 documentation without fake certification.",
    category: "platform",
    updatedAt: "2026-07-01",
    body: `## Engineering checklist

- Semantic HTML first
- Visible focus styles
- No keyboard traps
- Honour \`prefers-reduced-motion\`
- Associate form errors with inputs (\`aria-describedby\`)
- Test with keyboard and at least one screen reader

Then produce your self-declared statement and keep a conformance matrix for procurement.`,
  },
  {
    slug: "what-eaa-requires-small-shop",
    title: "What the European Accessibility Act actually requires of a small online shop",
    description:
      "A plain-language overview of EAA obligations for small e-commerce businesses.",
    category: "concept",
    updatedAt: "2026-07-01",
    body: `## Short answer

If you sell to consumers online in the EU and fall in scope, you need an accessible service and clear accessibility information — not an overlay, not a badge, and not a vendor certificate pretending to be law.

## What “good” looks like

Accessible purchase flows, a public statement, a feedback route, and evidence you can show if a regulator asks.`,
  },
  {
    slug: "write-accessibility-statement",
    title: "How to write an Accessibility Statement that satisfies a regulator",
    description:
      "Follow the EU-recognised statement structure and keep the declaration honest.",
    category: "concept",
    updatedAt: "2026-07-01",
    body: `## Use the standard structure

Model your statement on Commission Implementing Decision 2018/1523:

1. Compliance status
2. Non-accessible content
3. Preparation of the statement
4. Feedback and contact
5. Enforcement procedure

Never let a tool silently pick “fully compliant” for you. You declare it.`,
  },
  {
    slug: "why-overlays-fail",
    title: "Why accessibility overlay widgets don't make you compliant",
    description:
      "Overlays are not an EAA solution. Here's why AccessDossier refuses to ship or recommend them.",
    category: "concept",
    updatedAt: "2026-07-01",
    body: `## The hard truth

Overlay widgets do not remodel your underlying HTML, focus order, or content alternatives in a reliable, comprehensive way. Disability organisations and many regulators treat them as a warning sign — not proof of accessibility.

Read our full position: [/why-overlays-dont-work](/why-overlays-dont-work).`,
  },
  {
    slug: "en301549-and-wcag",
    title: "EN 301 549 and WCAG 2.2: how the two relate",
    description:
      "How European procurement standards map to WCAG success criteria.",
    category: "concept",
    updatedAt: "2026-07-01",
    body: `## Relationship

EN 301 549 is the European accessibility standard commonly referenced for ICT. For web content, it maps closely to WCAG success criteria.

For most public websites in this product's audience, targeting **WCAG 2.2 Level AA** is the practical web bar, documented against EN 301 549 clauses where procurement requires it.`,
  },
  {
    slug: "automated-testing-limits",
    title: "What automated accessibility testing can and can't find",
    description:
      "Why AccessDossier tells you that automation catches roughly 25–33% of WCAG issues.",
    category: "concept",
    updatedAt: "2026-07-01",
    body: `## What automation is good at

- Missing alt attributes
- Some contrast failures
- Empty buttons/links
- Certain ARIA misuse patterns

## What it misses

- Meaningful alternative text quality
- Complex keyboard interactions
- Cognitive clarity
- Many dynamic component behaviours

Manual testing is required for a complete assessment.`,
  },
  {
    slug: "disproportionate-burden",
    title: "Disproportionate burden: when you can claim it and how to document it",
    description:
      "How to treat disproportionate burden claims carefully in an Accessibility Statement.",
    category: "concept",
    updatedAt: "2026-07-01",
    body: `## Caution

Disproportionate burden is not a slogan to hide unfinished work. If you claim it, document the assessment, alternatives offered, and review date.

This is not legal advice — speak to counsel for high-risk claims.`,
  },
  {
    slug: "regulator-information-request",
    title: "Responding to a regulator's information request",
    description:
      "What evidence trail helps when market surveillance asks about accessibility.",
    category: "concept",
    updatedAt: "2026-07-01",
    body: `## Bring a dossier, not a panic

Useful artefacts:

- Current Accessibility Statement and previous versions
- Scan history with dates
- Manual test results
- Remediation log (what changed, when)

Paid AccessDossier features are designed around that evidence trail.`,
  },
  {
    slug: "procurement-conformance-report",
    title: "Accessibility in enterprise procurement: the conformance report buyers ask for",
    description:
      "Why EN 301 549 self-assessment reports unblock B2B deals — and why they are not certificates.",
    category: "concept",
    updatedAt: "2026-07-01",
    body: `## Procurement reality

Enterprise buyers often ask for a clause-by-clause accessibility report. Provide an immutable snapshot of your self-assessment plus automated findings.

Label it clearly: documentation of self-assessment, not certification, not legal advice.`,
  },
];

export function getGuide(slug: string): Guide | undefined {
  return GUIDES.find((g) => g.slug === slug);
}

export function getGuidesByCategory(category: GuideCategory): Guide[] {
  return GUIDES.filter((g) => g.category === category);
}
