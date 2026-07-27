import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { GUIDES, GuideCategory } from "@/lib/guides";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";

export const metadata: Metadata = {
  title: "EAA accessibility guides",
  description:
    "Country, platform, and concept guides for European Accessibility Act documentation.",
};

const SECTIONS: { key: GuideCategory; title: string; intro: string }[] = [
  {
    key: "country",
    title: "Country",
    intro: "Local EAA context and statement expectations.",
  },
  {
    key: "platform",
    title: "Platform",
    intro: "Common failure patterns by CMS and commerce stack.",
  },
  {
    key: "concept",
    title: "Concepts",
    intro: "Statements, overlays, EN 301 549, automation, procurement.",
  },
];

export default function GuidesIndexPage() {
  return (
    <main id="main-content" className="py-16">
      <Container>
        <Reveal>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
            Library
          </p>
        </Reveal>
        <TextReveal
          text="Guides"
          className="display mt-4 text-5xl sm:text-6xl"
        />
        <Reveal delayMs={120}>
          <p className="mt-4 max-w-xl text-muted-foreground">
            Documentation explainers for EU websites. Not legal advice. Not
            certification.
          </p>
        </Reveal>

        <div className="mt-16 space-y-16">
          {SECTIONS.map((section) => {
            const items = GUIDES.filter((g) => g.category === section.key);
            return (
              <section key={section.key} aria-labelledby={`section-${section.key}`}>
                <Reveal>
                  <h2
                    id={`section-${section.key}`}
                    className="text-sm font-medium uppercase tracking-[0.16em] text-muted-foreground"
                  >
                    {section.title}
                  </h2>
                  <p className="mt-2 text-sm text-muted-foreground">{section.intro}</p>
                </Reveal>
                <ul className="mt-6 divide-y divide-border border-y border-border">
                  {items.map((guide, index) => (
                    <li key={guide.slug}>
                      <Reveal delayMs={(index % 6) * 40}>
                        <Link
                          href={`/guides/${guide.slug}`}
                          className="group flex flex-col gap-1 py-5 transition-colors sm:flex-row sm:items-baseline sm:justify-between"
                        >
                          <span className="font-medium tracking-tight group-hover:opacity-60">
                            {guide.title}
                          </span>
                          <span className="text-sm text-muted-foreground sm:max-w-md sm:text-right">
                            {guide.description}
                          </span>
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
