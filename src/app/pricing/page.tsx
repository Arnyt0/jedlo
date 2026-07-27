import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Free forever tools + Solo €149/year + Agency €399/year. Documentation, not certification.",
};

const plans = [
  {
    name: "Free",
    price: "€0",
    detail: "No account",
    features: ["Statement generator", "Single-URL checker", "Guides"],
    cta: { href: "/statement-generator", label: "Start free" },
  },
  {
    name: "Solo",
    price: "€149",
    detail: "per year · 1 site",
    features: [
      "Hosted statement + versions",
      "Crawl up to 100 pages",
      "Conformance report snapshot",
    ],
    cta: { href: "/sign-in", label: "Sign in" },
    highlight: true,
  },
  {
    name: "Agency",
    price: "€399",
    detail: "per year · up to 5 sites",
    features: [
      "Everything in Solo",
      "5 sites / organisation",
      "Polar merchant of record",
    ],
    cta: { href: "/sign-in", label: "Sign in" },
  },
];

export default function PricingPage() {
  return (
    <main id="main-content" className="py-20">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Pricing
            </p>
          </Reveal>
          <TextReveal
            text="Simple plans. Clear boundaries."
            className="display mt-4 text-4xl sm:text-6xl"
          />
          <Reveal delayMs={200}>
            <p className="mt-4 text-muted-foreground">
              Free tools stay free. Paid unlocks hosted statements, crawls, and
              immutable reports.
            </p>
          </Reveal>
        </div>

        <div className="mt-16 grid gap-4 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <Reveal key={plan.name} delayMs={index * 100}>
              <article
                className={`soft-card flex h-full flex-col p-7 ${
                  plan.highlight ? "ring-1 ring-foreground" : ""
                }`}
              >
                <p className="text-xs uppercase tracking-[0.16em] text-muted-foreground">
                  {plan.name}
                </p>
                <p className="display mt-5 text-4xl">{plan.price}</p>
                <p className="mt-1 text-sm text-muted-foreground">{plan.detail}</p>
                <ul className="mt-8 flex-1 space-y-3 text-sm text-muted-foreground">
                  {plan.features.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <Link
                  href={plan.cta.href}
                  className={`btn-lift mt-8 inline-flex items-center justify-center rounded-full px-4 py-2.5 text-sm font-medium ${
                    plan.highlight
                      ? "bg-foreground text-background"
                      : "border border-border bg-white hover:border-foreground"
                  }`}
                >
                  {plan.cta.label}
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <p className="mx-auto mt-12 max-w-2xl text-center text-sm text-muted-foreground">
            AccessDossier documents compliance. It does not certify it or
            constitute legal advice.
          </p>
        </Reveal>
      </Container>
    </main>
  );
}
