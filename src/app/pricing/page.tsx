import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Pricing",
  description:
    "Free forever tools + Solo €149/year + Agency €399/year. Documentation, not certification.",
};

const plans = [
  {
    name: "Free forever",
    price: "€0",
    detail: "No account drama",
    color: "bg-sun",
    features: [
      "Statement generator",
      "Single-URL checker",
      "All the guides",
      "Zero overlay upsells",
    ],
    cta: { href: "/statement-generator", label: "Start free" },
  },
  {
    name: "Solo",
    price: "€149",
    detail: "per year · 1 site",
    color: "bg-coral text-white",
    highlight: true,
    features: [
      "Everything free",
      "Hosted statement + versions",
      "Crawl up to 100 pages",
      "Conformance report snapshot",
    ],
    cta: { href: "/sign-in", label: "Sign in to upgrade" },
  },
  {
    name: "Agency",
    price: "€399",
    detail: "per year · up to 5 sites",
    color: "bg-mint",
    features: [
      "Everything in Solo",
      "5 sites in one org",
      "Client-ready dossier flow",
      "Polar handles EU VAT",
    ],
    cta: { href: "/sign-in", label: "Sign in to upgrade" },
  },
];

export default function PricingPage() {
  return (
    <main id="main-content" className="py-14">
      <Container>
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <p className="inline-flex rounded-full border-[3px] border-ink bg-white px-4 py-1 text-sm font-extrabold uppercase shadow-[4px_4px_0_#12122a]">
              Pricing with personality
            </p>
            <h1 className="mega-title mt-5 text-5xl sm:text-7xl">
              Pay for the dossier.
              <span className="block text-primary">Not for fake badges.</span>
            </h1>
            <p className="mt-4 text-lg text-muted-foreground">
              Free tools stay free forever. Paid plans unlock hosted statements,
              crawls, and immutable self-assessment snapshots.
            </p>
          </div>
        </Reveal>

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {plans.map((plan, index) => (
            <Reveal key={plan.name} delayMs={index * 100}>
              <article
                className={`chunky-card flex h-full flex-col p-6 ${
                  plan.highlight ? "rotate-[-1deg] lg:-translate-y-3" : ""
                }`}
              >
                <span
                  className={`inline-flex w-fit rounded-full px-3 py-1 text-xs font-extrabold ${plan.color}`}
                >
                  {plan.name}
                </span>
                <p className="mega-title mt-4 text-5xl">{plan.price}</p>
                <p className="text-sm font-bold text-muted-foreground">{plan.detail}</p>
                <ul className="mt-6 flex-1 space-y-2 font-semibold">
                  {plan.features.map((f) => (
                    <li key={f} className="flex gap-2">
                      <span aria-hidden="true">★</span>
                      <span>{f}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  href={plan.cta.href}
                  className="chunky-btn mt-8 inline-flex items-center justify-center rounded-2xl border-[3px] border-ink bg-ink px-4 py-3 font-extrabold text-white"
                >
                  {plan.cta.label}
                </Link>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mx-auto mt-14 flex max-w-4xl flex-col items-center gap-6 rounded-[2rem] border-[3px] border-ink bg-white p-6 shadow-[8px_8px_0_#12122a] md:flex-row">
            <Image
              src="/images/stamp-doc.png"
              alt="Playful documentation stamp illustration"
              width={180}
              height={180}
              className="h-36 w-36"
            />
            <div>
              <h2 className="font-display text-3xl font-bold">
                Reminder in giant letters
              </h2>
              <p className="mt-2 text-muted-foreground">
                AccessDossier documents compliance. It does not certify it,
                warrant legal compliance, or replace an audit when you need one.
              </p>
            </div>
          </div>
        </Reveal>
      </Container>
    </main>
  );
}
