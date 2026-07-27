import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { GUIDES, GuideCategory } from "@/lib/guides";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "EAA accessibility guides",
  description:
    "Country guides, platform guides, and concept articles for European Accessibility Act documentation.",
};

const SECTIONS: { key: GuideCategory; title: string; intro: string; tone: string }[] = [
  {
    key: "country",
    title: "Country guides",
    intro: "What the EAA means locally — with statement expectations.",
    tone: "bg-coral text-white",
  },
  {
    key: "platform",
    title: "Platform guides",
    intro: "Shopify, Woo, Webflow and friends — common failure patterns.",
    tone: "bg-primary text-white",
  },
  {
    key: "concept",
    title: "Concept articles",
    intro: "Statements, overlays, EN 301 549, automation limits, procurement.",
    tone: "bg-sun text-ink",
  },
];

export default function GuidesIndexPage() {
  return (
    <main id="main-content" className="py-12">
      <Container>
        <Reveal>
          <h1 className="mega-title text-5xl sm:text-7xl">
            Guides with
            <span className="text-primary"> opinions</span>
            <span className="text-coral">.</span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Long-tail EAA explainers. Not legal advice. Not certification. Very
            useful when you need to know what to publish.
          </p>
        </Reveal>

        <div className="mt-12 space-y-14">
          {SECTIONS.map((section) => {
            const items = GUIDES.filter((g) => g.category === section.key);
            return (
              <section key={section.key} aria-labelledby={`section-${section.key}`}>
                <Reveal>
                  <div className="flex flex-wrap items-end justify-between gap-3">
                    <div>
                      <span
                        className={`inline-flex rounded-full px-3 py-1 text-xs font-extrabold ${section.tone}`}
                      >
                        {section.key}
                      </span>
                      <h2
                        id={`section-${section.key}`}
                        className="font-display mt-3 text-3xl font-bold"
                      >
                        {section.title}
                      </h2>
                      <p className="mt-1 text-muted-foreground">{section.intro}</p>
                    </div>
                  </div>
                </Reveal>
                <ul className="mt-6 grid gap-4 md:grid-cols-2">
                  {items.map((guide, index) => (
                    <li key={guide.slug}>
                      <Reveal delayMs={(index % 4) * 80}>
                        <Link
                          href={`/guides/${guide.slug}`}
                          className="chunky-card block h-full p-5 transition-transform hover:-translate-y-1"
                        >
                          <h3 className="font-display text-xl font-bold text-foreground">
                            {guide.title}
                          </h3>
                          <p className="mt-2 text-sm text-muted-foreground">
                            {guide.description}
                          </p>
                        </Link>
                      </Reveal>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}
        </div>
      </Container>
    </main>
  );
}
