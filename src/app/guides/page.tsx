import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { GUIDES, GuideCategory } from "@/lib/guides";

export const metadata: Metadata = {
  title: "EAA accessibility guides",
  description:
    "Country guides, platform guides, and concept articles for European Accessibility Act documentation.",
};

const SECTIONS: { key: GuideCategory; title: string; intro: string }[] = [
  {
    key: "country",
    title: "Country guides",
    intro: "What the EAA means in each market and what your statement should include.",
  },
  {
    key: "platform",
    title: "Platform guides",
    intro: "Common accessibility failures by CMS / commerce platform.",
  },
  {
    key: "concept",
    title: "Concept articles",
    intro: "Statements, overlays, EN 301 549, automation limits, and procurement.",
  },
];

export default function GuidesIndexPage() {
  return (
    <main id="main-content" className="py-12">
      <Container>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          EAA accessibility guides
        </h1>
        <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
          Long-tail documentation for EU businesses. These guides explain how to
          document accessibility — they are not legal advice and not
          certification.
        </p>

        <div className="mt-12 space-y-14">
          {SECTIONS.map((section) => {
            const items = GUIDES.filter((g) => g.category === section.key);
            return (
              <section key={section.key} aria-labelledby={`section-${section.key}`}>
                <h2
                  id={`section-${section.key}`}
                  className="text-2xl font-bold"
                >
                  {section.title}
                </h2>
                <p className="mt-2 text-muted-foreground">{section.intro}</p>
                <ul className="mt-6 grid gap-4 md:grid-cols-2">
                  {items.map((guide) => (
                    <li key={guide.slug}>
                      <Link
                        href={`/guides/${guide.slug}`}
                        className="block h-full rounded-2xl border border-border bg-white p-5 shadow-sm transition-colors hover:border-primary focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring"
                      >
                        <h3 className="text-lg font-semibold text-foreground">
                          {guide.title}
                        </h3>
                        <p className="mt-2 text-sm text-muted-foreground">
                          {guide.description}
                        </p>
                      </Link>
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
