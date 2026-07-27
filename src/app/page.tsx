import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Make your EAA paperwork actually happen",
  description:
    "Big energy Accessibility Statement generator + EAA documentation for EU websites. Free, honest, no overlay nonsense.",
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
};

const MARQUEE = [
  "No fake certificates",
  "No overlay widgets",
  "Free statement generator",
  "Honest about the 25–33% scan limit",
  "Built for EAA paperwork",
  "Keyboard-friendly vibes",
];

export default function HomePage() {
  return (
    <main id="main-content" className="relative overflow-hidden">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      <div
        aria-hidden="true"
        className="blob left-[-6rem] top-24 h-56 w-56 bg-sun"
      />
      <div
        aria-hidden="true"
        className="blob right-[-4rem] top-40 h-64 w-64 bg-coral/70"
        style={{ animationDelay: "1.2s" }}
      />
      <div
        aria-hidden="true"
        className="blob bottom-40 left-1/3 h-40 w-40 bg-mint/70"
        style={{ animationDelay: "0.6s" }}
      />

      <section className="relative pt-12 sm:pt-16">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-[1.1fr_0.9fr]">
            <div className="pop-in">
              <p className="inline-flex rounded-full border-[3px] border-ink bg-white px-4 py-1 text-sm font-extrabold uppercase tracking-wide shadow-[4px_4px_0_#12122a]">
                European Accessibility Act · docs, not drama
              </p>
              <h1 className="mega-title mt-6 text-5xl text-ink sm:text-7xl lg:text-8xl">
                Stop
                <span className="mx-2 inline-block rotate-[-2deg] rounded-2xl bg-coral px-3 text-white">
                  panicking
                </span>
                <br />
                about EAA.
                <br />
                <span className="text-primary">Start documenting.</span>
              </h1>
              <p className="mt-6 max-w-xl text-lg font-medium text-muted-foreground sm:text-xl">
                AccessDossier is the loud, honest toolkit that helps EU websites
                produce Accessibility Statements and self-assessment reports —
                without selling you a fake certificate or a useless overlay.
              </p>
              <div className="mt-8 flex flex-wrap gap-4">
                <Link
                  href="/statement-generator"
                  className="chunky-btn inline-flex rounded-2xl border-[3px] border-ink bg-ink px-6 py-4 text-lg font-extrabold text-white"
                >
                  Free statement generator
                </Link>
                <Link
                  href="/checker"
                  className="chunky-btn inline-flex rounded-2xl border-[3px] border-ink bg-sun px-6 py-4 text-lg font-extrabold text-ink"
                >
                  Zap a page with the checker
                </Link>
              </div>
              <p className="mt-4 text-sm font-bold text-ink/70">
                No account. No email wall. Copy HTML + Markdown in minutes.
              </p>
            </div>

            <div className="relative">
              <div className="chunky-card relative overflow-hidden bg-white p-3">
                <Image
                  src="/images/hero-illustration.png"
                  alt="Illustration of a business owner preparing an accessibility checklist on a laptop"
                  width={1280}
                  height={720}
                  className="h-auto w-full rounded-2xl"
                  priority
                />
              </div>
              <div className="bounce-soft absolute -bottom-4 -left-3 rounded-2xl border-[3px] border-ink bg-mint px-4 py-2 text-sm font-extrabold shadow-[4px_4px_0_#12122a]">
                Self-declared docs ✓
              </div>
              <div className="absolute -right-2 -top-3 rotate-6 rounded-2xl border-[3px] border-ink bg-sun px-4 py-2 text-sm font-extrabold shadow-[4px_4px_0_#12122a]">
                Not a certificate ✦
              </div>
            </div>
          </div>
        </Container>
      </section>

      <div className="marquee mt-16" aria-hidden="true">
        <div className="marquee-track">
          {[...MARQUEE, ...MARQUEE].map((item, index) => (
            <span key={`${item}-${index}`} className="inline-flex items-center gap-2">
              {item} <span aria-hidden="true">★</span>
            </span>
          ))}
        </div>
      </div>

      <section className="py-20">
        <Container>
          <Reveal>
            <h2 className="mega-title text-center text-4xl sm:text-6xl">
              Three free tools.
              <span className="block text-coral">Zero guilt trips.</span>
            </h2>
          </Reveal>
          <div className="mt-12 grid gap-6 lg:grid-cols-3">
            {[
              {
                title: "Statement machine",
                body: "A 5-step wizard that spits out a regulator-shaped Accessibility Statement in HTML + Markdown.",
                href: "/statement-generator",
                badge: "FREE",
                color: "bg-coral text-white",
              },
              {
                title: "Page checker",
                body: "Single-URL axe scan. We yell the truth at you: automation finds maybe a quarter to a third of issues.",
                href: "/checker",
                badge: "FREE",
                color: "bg-primary text-white",
              },
              {
                title: "Guide buffet",
                body: "Country + platform explainers for SK, DE/BFSG, Shopify, Woo and friends.",
                href: "/guides",
                badge: "FREE",
                color: "bg-sun text-ink",
              },
            ].map((card, index) => (
              <Reveal key={card.href} delayMs={index * 120}>
                <article className="chunky-card flex h-full flex-col p-6">
                  <span
                    className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-extrabold ${card.color}`}
                  >
                    {card.badge}
                  </span>
                  <h3 className="font-display mt-4 text-3xl font-bold">{card.title}</h3>
                  <p className="mt-3 flex-1 text-muted-foreground">{card.body}</p>
                  <Link
                    href={card.href}
                    className="mt-6 inline-flex font-extrabold text-primary underline decoration-[3px] underline-offset-4"
                  >
                    Open it →
                  </Link>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="py-8">
        <Container>
          <Reveal>
            <div className="chunky-card grid items-center gap-8 overflow-hidden bg-white p-6 md:grid-cols-2 md:p-10">
              <div>
                <h2 className="mega-title text-4xl sm:text-5xl">
                  Overlays?
                  <span className="block text-coral">Hard pass.</span>
                </h2>
                <p className="mt-4 text-lg text-muted-foreground">
                  Accessibility overlay widgets do not create compliance. We
                  never ship one, never recommend one, and we made a whole page
                  roasting the idea.
                </p>
                <Link
                  href="/why-overlays-dont-work"
                  className="chunky-btn mt-6 inline-flex rounded-2xl border-[3px] border-ink bg-ink px-5 py-3 font-extrabold text-white"
                >
                  Why overlays flop
                </Link>
              </div>
              <Image
                src="/images/no-overlays.png"
                alt="Cartoon illustration rejecting accessibility overlay widgets"
                width={1280}
                height={720}
                className="h-auto w-full rounded-2xl border-[3px] border-ink"
              />
            </div>
          </Reveal>
        </Container>
      </section>

      <section className="py-20">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-2">
            <Reveal>
              <Image
                src="/images/features-visual.png"
                alt="Colorful icons representing scanning, statements, and documentation"
                width={1024}
                height={768}
                className="h-auto w-full rounded-[2rem] border-[3px] border-ink shadow-[10px_10px_0_#12122a]"
              />
            </Reveal>
            <Reveal delayMs={120}>
              <h2 className="mega-title text-4xl sm:text-6xl">
                When free isn’t enough, get the{" "}
                <span className="rounded-xl bg-mint px-2">dossier</span>.
              </h2>
              <ul className="mt-6 space-y-3 text-lg font-semibold">
                {[
                  "Hosted, dated statement URL with version history",
                  "Crawl up to 100 pages",
                  "EN 301 549 self-assessment matrix",
                  "Immutable conformance report snapshot",
                ].map((item) => (
                  <li key={item} className="flex gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-1 inline-flex h-7 w-7 items-center justify-center rounded-full border-[3px] border-ink bg-sun text-sm"
                    >
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <Link
                href="/pricing"
                className="chunky-btn mt-8 inline-flex rounded-2xl border-[3px] border-ink bg-coral px-6 py-4 text-lg font-extrabold text-white"
              >
                See pricing from €149/yr
              </Link>
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="pb-24">
        <Container>
          <Reveal>
            <div className="relative overflow-hidden rounded-[2rem] border-[3px] border-ink bg-primary px-6 py-14 text-center text-white shadow-[12px_12px_0_#12122a] sm:px-12">
              <Image
                src="/images/stamp-doc.png"
                alt=""
                width={200}
                height={200}
                className="spin-slow pointer-events-none absolute -left-6 -top-6 h-32 w-32 opacity-30"
                aria-hidden="true"
              />
              <h2 className="mega-title text-4xl sm:text-6xl">
                Your future Accessibility Statement
                <br />
                is one wizard away.
              </h2>
              <p className="mx-auto mt-4 max-w-2xl text-lg text-white/90">
                You declare the status. We help you structure it. Regulators
                want a dated statement — not a mystery badge.
              </p>
              <Link
                href="/statement-generator"
                className="chunky-btn mt-8 inline-flex rounded-2xl border-[3px] border-ink bg-sun px-8 py-4 text-lg font-extrabold text-ink"
              >
                Generate mine free →
              </Link>
            </div>
          </Reveal>
        </Container>
      </section>
    </main>
  );
}
