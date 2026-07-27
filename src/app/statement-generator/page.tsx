import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { StatementWizard } from "@/components/statement/StatementWizard";

export const metadata: Metadata = {
  title: "Free Accessibility Statement generator (EAA)",
  description:
    "Generate a copy-pasteable EU Accessibility Statement in HTML and Markdown. No account required. Documents compliance — does not certify it.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "AccessDossier Accessibility Statement Generator",
  applicationCategory: "BusinessApplication",
  offers: {
    "@type": "Offer",
    price: "0",
    priceCurrency: "EUR",
  },
  description:
    "Free multi-step Accessibility Statement generator modelled on Commission Implementing Decision 2018/1523.",
};

export default function StatementGeneratorPage() {
  return (
    <main id="main-content" className="py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Container>
        <div className="mx-auto max-w-4xl">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Accessibility Statement generator
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">
            Free, ungated, modelled on the EU standard statement structure
            (Commission Implementing Decision 2018/1523). Progress is saved in
            your browser session — no account needed.
          </p>
          <div className="mt-10">
            <StatementWizard />
          </div>
        </div>
      </Container>
    </main>
  );
}
