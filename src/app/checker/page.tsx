import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { CheckerForm } from "@/components/checker/CheckerForm";

export const metadata: Metadata = {
  title: "Free EAA accessibility checker (single URL)",
  description:
    "Run a free single-page accessibility check for EU websites. Automated testing detects roughly 25–33% of WCAG issues — we say so on every result.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "AccessDossier Accessibility Checker",
  applicationCategory: "BusinessApplication",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
};

export default function CheckerPage() {
  return (
    <main id="main-content" className="py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Container>
        <div className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Free accessibility checker
          </h1>
          <p className="mt-3 text-lg text-muted-foreground">
            Single-URL automated scan for EAA documentation. No account. Results
            are findings to investigate — not a certificate of compliance.
          </p>
          <div className="mt-10">
            <CheckerForm />
          </div>
        </div>
      </Container>
    </main>
  );
}
