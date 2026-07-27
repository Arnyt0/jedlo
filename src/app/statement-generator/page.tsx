import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { StatementWizard } from "@/components/statement/StatementWizard";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Free Accessibility Statement generator (EAA)",
  description:
    "Generate a copy-pasteable EU Accessibility Statement in HTML and Markdown. No account required.",
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "AccessDossier Accessibility Statement Generator",
  applicationCategory: "BusinessApplication",
  offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" },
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
          <Reveal>
            <div className="mb-10 flex flex-col items-start gap-6 md:flex-row md:items-center md:justify-between">
              <div>
                <p className="inline-flex rounded-full border-[3px] border-ink bg-mint px-3 py-1 text-xs font-extrabold uppercase">
                  Free · ungated · session only
                </p>
                <h1 className="mega-title mt-4 text-4xl sm:text-6xl">
                  Statement generator
                  <span className="block text-primary">with big energy.</span>
                </h1>
                <p className="mt-3 max-w-2xl text-lg text-muted-foreground">
                  Modelled on the EU standard statement structure. Progress stays
                  in your browser. You declare compliance status — we never
                  silently pick “fully compliant.”
                </p>
              </div>
              <Image
                src="/images/stamp-doc.png"
                alt=""
                width={140}
                height={140}
                className="bounce-soft h-28 w-28"
                aria-hidden="true"
              />
            </div>
          </Reveal>
          <div className="chunky-card p-4 sm:p-6">
            <StatementWizard />
          </div>
        </div>
      </Container>
    </main>
  );
}
