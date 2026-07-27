import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Alert } from "@/components/ui/Alert";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "AccessDossier pricing: free statement generator and checker, Solo €149/year, Agency €399/year. Documentation — not certification.",
};

const plans = [
  {
    name: "Free",
    price: "€0",
    detail: "No account required",
    features: [
      "Accessibility Statement generator (HTML + Markdown)",
      "Single-URL automated checker",
      "Country and platform guides",
    ],
    cta: { href: "/statement-generator", label: "Start free" },
    highlight: false,
  },
  {
    name: "Solo",
    price: "€149",
    detail: "per year · 1 site",
    features: [
      "Everything in Free",
      "Hosted statement page with version history",
      "Multi-page crawl up to 100 pages",
      "EN 301 549 conformance report PDF",
    ],
    cta: { href: "/contact", label: "Contact to subscribe" },
    highlight: true,
  },
  {
    name: "Agency",
    price: "€399",
    detail: "per year · up to 5 sites",
    features: [
      "Everything in Solo",
      "Up to 5 sites under one organisation",
      "Shared documentation workflow for clients",
      "Priority onboarding help",
    ],
    cta: { href: "/contact", label: "Contact to subscribe" },
    highlight: false,
  },
];

export default function PricingPage() {
  return (
    <main id="main-content" className="py-12">
      <Container>
        <div className="mx-auto max-w-3xl text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Simple pricing for documentation that holds up
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">
            The free tools stay free. Paid plans unlock hosted statements,
            crawls, and immutable self-assessment PDFs.
          </p>
        </div>

        <Alert className="mx-auto mt-8 max-w-3xl" variant="info">
          AccessDossier documents compliance. It does not certify it, warrant
          legal compliance, or replace an audit when you need one.
        </Alert>

        <div className="mt-10 grid gap-6 lg:grid-cols-3">
          {plans.map((plan) => (
            <article
              key={plan.name}
              className={`flex flex-col rounded-2xl border bg-white p-6 shadow-sm ${
                plan.highlight ? "border-primary ring-2 ring-primary/20" : "border-border"
              }`}
            >
              <h2 className="text-xl font-bold">{plan.name}</h2>
              <p className="mt-3 text-4xl font-bold">{plan.price}</p>
              <p className="text-sm text-muted-foreground">{plan.detail}</p>
              <ul className="mt-6 flex-1 space-y-2 text-sm">
                {plan.features.map((f) => (
                  <li key={f} className="flex gap-2">
                    <span aria-hidden="true" className="text-success">
                      ✓
                    </span>
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Link
                href={plan.cta.href}
                className={`mt-8 inline-flex items-center justify-center rounded-lg px-4 py-2.5 font-semibold focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring ${
                  plan.highlight
                    ? "bg-primary text-primary-foreground hover:bg-primary-hover"
                    : "border border-border bg-white hover:bg-muted"
                }`}
              >
                {plan.cta.label}
              </Link>
            </article>
          ))}
        </div>

        <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-border bg-slate-50 p-6">
          <h2 className="text-xl font-bold">What stays ungated forever</h2>
          <p className="mt-2 text-muted-foreground">
            The statement generator and single-URL checker are the distribution
            strategy. They will not be locked behind an account or email wall.
          </p>
        </div>
      </Container>
    </main>
  );
}
