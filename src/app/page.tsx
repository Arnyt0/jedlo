import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";
import { AnimatedOrb } from "@/components/motion/AnimatedOrb";

export const metadata: Metadata = {
  title: "EAA documentation for EU websites",
  description:
    "Minimal Accessibility Statement generator and documentation tools. Honest about automation. Never certifies compliance.",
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
  },
};

const MARQUEE = [
  "Documents · never certifies",
  "No overlays",
  "Free statement generator",
  "25–33% scan coverage",
  "EN 301 549 self-assessment",
  "Hosted statements",
];

export default function HomePage() {
  return (
    <main id="main-content" className="relative">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <section className="relative overflow-hidden pt-20 sm:pt-28">
        <div aria-hidden="true" className="grid-fade pointer-events-none absolute inset-0" />
        <Container className="relative grid items-center gap-16 lg:grid-cols-[1.15fr_0.85fr]">
          <div>
            <Reveal>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                European Accessibility Act
              </p>
            </Reveal>
            <TextReveal
              text="Document accessibility. Without the theatre."
              className="display mt-6 max-w-3xl text-5xl sm:text-6xl lg:text-7xl"
            />
            <Reveal delayMs={280}>
              <p className="mt-6 max-w-xl text-base text-muted-foreground sm:text-lg">
                AccessDossier helps EU businesses produce Accessibility
                Statements and EN&nbsp;301&nbsp;549 self-assessment documentation.
                Clear limits. No fake certificates. No overlay widgets.
              </p>
            </Reveal>
            <Reveal delayMs={420}>
              <div className="mt-10 flex flex-wrap gap-3">
                <Link
                  href="/statement-generator"
                  className="btn-lift inline-flex rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background"
                >
                  Free statement generator
                </Link>
                <Link
                  href="/checker"
                  className="btn-lift inline-flex rounded-full border border-border bg-white px-6 py-3 text-sm font-medium transition-colors hover:border-foreground"
                >
                  Run a page check
                </Link>
              </div>
              <p className="mt-4 text-sm text-muted-foreground">
                No account required for free tools.
              </p>
            </Reveal>
          </div>

          <Reveal variant="scale" delayMs={150}>
            <div className="mx-auto w-full max-w-md">
              <AnimatedOrb />
            </div>
          </Reveal>
        </Container>
      </section>

      <div className="marquee-min mt-24" aria-hidden="true">
        <div className="marquee-min-track">
          {[...MARQUEE, ...MARQUEE].map((item, index) => (
            <span key={`${item}-${index}`}>{item}</span>
          ))}
        </div>
      </div>

      <section className="py-28">
        <Container>
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Free forever
            </p>
          </Reveal>
          <TextReveal
            as="h2"
            text="Three tools. No gatekeeping."
            className="display mt-4 max-w-3xl text-4xl sm:text-5xl"
          />
          <div className="mt-14 grid gap-4 md:grid-cols-3">
            {[
              {
                title: "Statement generator",
                body: "EU-shaped wizard. Outputs semantic HTML and Markdown from your own declarations.",
                href: "/statement-generator",
              },
              {
                title: "Single-URL checker",
                body: "Automated findings with an honest coverage disclaimer on every result.",
                href: "/checker",
              },
              {
                title: "Guides",
                body: "Country and platform notes for EAA documentation — not legal advice.",
                href: "/guides",
              },
            ].map((card, index) => (
              <Reveal key={card.href} delayMs={index * 100}>
                <Link
                  href={card.href}
                  className="soft-card group block h-full p-7 transition-transform duration-500 hover:-translate-y-1"
                >
                  <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                    0{index + 1}
                  </p>
                  <h3 className="mt-6 text-xl font-medium tracking-tight">{card.title}</h3>
                  <p className="mt-3 text-sm text-muted-foreground">{card.body}</p>
                  <span className="link-underline mt-8 inline-block text-sm">
                    Open
                  </span>
                </Link>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="border-y border-border py-28">
        <Container className="grid items-center gap-12 lg:grid-cols-2">
          <Reveal variant="left">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Principles
            </p>
            <h2 className="display mt-4 text-4xl sm:text-5xl">
              Quiet product.
              <br />
              Strict honesty.
            </h2>
          </Reveal>
          <div className="space-y-6">
            {[
              {
                title: "You declare status",
                body: "The tool can warn. It never silently marks a site fully compliant.",
              },
              {
                title: "Automation has limits",
                body: "Scans catch roughly 25–33% of WCAG issues. Manual testing remains required.",
              },
              {
                title: "No overlays",
                body: "We never ship or recommend accessibility overlay widgets.",
              },
            ].map((item, index) => (
              <Reveal key={item.title} delayMs={index * 120}>
                <div className="border-b border-border pb-6">
                  <h3 className="text-lg font-medium tracking-tight">{item.title}</h3>
                  <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-28">
        <Container>
          <Reveal>
            <div className="soft-card overflow-hidden px-8 py-14 sm:px-14">
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
                Paid when you need a dossier
              </p>
              <TextReveal
                as="h2"
                text="Hosted statements. Crawls. Immutable reports."
                className="display mt-4 max-w-3xl text-4xl sm:text-5xl"
              />
              <Reveal delayMs={200}>
                <p className="mt-5 max-w-2xl text-muted-foreground">
                  Solo from €149/year. Agency up to 5 sites. Free generator and
                  checker stay ungated forever.
                </p>
                <Link
                  href="/pricing"
                  className="btn-lift mt-8 inline-flex rounded-full bg-foreground px-6 py-3 text-sm font-medium text-background"
                >
                  View pricing
                </Link>
              </Reveal>
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="pb-28">
        <Container className="text-center">
          <TextReveal
            as="h2"
            text="Start with a statement."
            className="display text-4xl sm:text-6xl"
          />
          <Reveal delayMs={200}>
            <p className="mx-auto mt-5 max-w-lg text-muted-foreground">
              Five steps. Session storage only. Copy HTML or Markdown when
              you’re done.
            </p>
            <Link
              href="/statement-generator"
              className="btn-lift mt-8 inline-flex rounded-full bg-foreground px-7 py-3.5 text-sm font-medium text-background"
            >
              Generate free
            </Link>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
