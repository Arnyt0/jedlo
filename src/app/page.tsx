import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Alert } from "@/components/ui/Alert";

export const metadata: Metadata = {
  title: "EAA Accessibility Statement & documentation for EU websites",
  description:
    "AccessDossier helps EU businesses produce Accessibility Statements and EN 301 549 documentation. Free generator. No certification theatre. No overlays.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "AccessDossier",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "EUR",
    description: "Free Accessibility Statement generator",
  },
  description:
    "Documentation tools for European Accessibility Act Accessibility Statements and EN 301 549 self-assessment reports.",
};

export default function HomePage() {
  return (
    <main id="main-content">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="border-b border-border bg-gradient-to-b from-accent to-white">
        <Container className="py-16 sm:py-20">
          <p className="text-sm font-semibold uppercase tracking-wide text-primary">
            European Accessibility Act documentation
          </p>
          <h1 className="mt-3 max-w-3xl text-4xl font-bold tracking-tight text-foreground sm:text-5xl">
            Produce your Accessibility Statement. Document your testing. No fake
            certificates.
          </h1>
          <p className="mt-5 max-w-2xl text-lg text-muted-foreground">
            AccessDossier helps EU businesses create and host their own
            Accessibility Statements and EN&nbsp;301&nbsp;549 self-assessment
            reports. We document compliance — we never certify it.
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/statement-generator"
              className="inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 text-base font-semibold text-primary-foreground hover:bg-primary-hover focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Free statement generator
            </Link>
            <Link
              href="/checker"
              className="inline-flex items-center justify-center rounded-lg border border-border bg-white px-5 py-3 text-base font-semibold text-foreground hover:bg-muted focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
            >
              Free accessibility checker
            </Link>
          </div>
          <p className="mt-4 text-sm text-muted-foreground">
            No account. No email wall. Copy-paste HTML and Markdown.
          </p>
        </Container>
      </section>

      <section className="border-b border-border py-12">
        <Container>
          <Alert variant="warning" title="Two facts we say on every page">
            <ul className="list-disc space-y-1 pl-5">
              <li>
                Automated scanning catches roughly <strong>25–33%</strong> of
                WCAG issues. Manual testing is required for a complete
                assessment.
              </li>
              <li>
                Accessibility overlay widgets do not create compliance.{" "}
                <Link href="/why-overlays-dont-work" className="underline">
                  We never ship or recommend one
                </Link>
                .
              </li>
            </ul>
          </Alert>
        </Container>
      </section>

      <section className="py-16">
        <Container>
          <h2 className="text-3xl font-bold">What you can do today — free</h2>
          <div className="mt-8 grid gap-6 md:grid-cols-3">
            {[
              {
                title: "Accessibility Statement generator",
                body: "5-step wizard modelled on the EU standard statement structure. Outputs semantic HTML and Markdown.",
                href: "/statement-generator",
              },
              {
                title: "Single-URL checker",
                body: "See top automated issues with an honest coverage disclaimer. One page. No account.",
                href: "/checker",
              },
              {
                title: "Country & platform guides",
                body: "EAA guides for SK, CZ, DE/BFSG, Shopify, WooCommerce and more — the long-tail SEO layer.",
                href: "/guides",
              },
            ].map((card) => (
              <article
                key={card.href}
                className="rounded-2xl border border-border bg-white p-6 shadow-sm"
              >
                <h3 className="text-xl font-bold">{card.title}</h3>
                <p className="mt-3 text-muted-foreground">{card.body}</p>
                <Link
                  href={card.href}
                  className="mt-4 inline-block font-semibold text-primary underline-offset-2 hover:underline"
                >
                  Open tool
                </Link>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-border bg-slate-50 py-16">
        <Container>
          <h2 className="text-3xl font-bold">When you need a dossier, not a paste</h2>
          <p className="mt-3 max-w-2xl text-muted-foreground">
            Paid plans add the artefacts regulators and procurement teams ask for:
            a hosted dated statement, multi-page crawls, and an immutable
            EN&nbsp;301&nbsp;549 self-assessment PDF.
          </p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            {[
              "Hosted statement page with version history",
              "Crawl up to 100 pages (monthly)",
              "EN 301 549 conformance report PDF",
              "Evidence trail for information requests",
            ].map((item) => (
              <div
                key={item}
                className="rounded-xl border border-border bg-white px-4 py-3 font-medium"
              >
                {item}
              </div>
            ))}
          </div>
          <Link
            href="/pricing"
            className="mt-8 inline-flex items-center justify-center rounded-lg bg-primary px-5 py-3 font-semibold text-primary-foreground hover:bg-primary-hover"
          >
            View pricing — from €149/year
          </Link>
        </Container>
      </section>

      <section className="py-16">
        <Container className="max-w-3xl">
          <h2 className="text-3xl font-bold">Built for credibility</h2>
          <ul className="mt-6 space-y-3 text-muted-foreground">
            <li>
              <strong className="text-foreground">You declare compliance status.</strong>{" "}
              The tool can warn; it never silently picks “fully compliant”.
            </li>
            <li>
              <strong className="text-foreground">This site aims for WCAG 2.2 AA.</strong>{" "}
              Semantic HTML, keyboard access, visible focus, and reduced-motion
              support.
            </li>
            <li>
              <strong className="text-foreground">No overlay upsell.</strong> If a
              vendor leads with an overlay, treat that as a red flag.
            </li>
          </ul>
        </Container>
      </section>
    </main>
  );
}
