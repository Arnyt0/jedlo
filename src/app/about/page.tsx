import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "About",
  description:
    "AccessDossier is an EAA documentation product for EU businesses. We help you produce statements and self-assessment reports — we do not certify compliance.",
};

export default function AboutPage() {
  return (
    <main id="main-content" className="py-12">
      <Container>
        <article className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">About AccessDossier</h1>
          <div className="prose-guide mt-8">
            <p>
              AccessDossier helps small and mid-size EU businesses produce the
              accessibility documentation the European Accessibility Act makes
              hard to ignore: Accessibility Statements, scan evidence, and
              EN&nbsp;301&nbsp;549 self-assessment reports.
            </p>
            <h2>What we are</h2>
            <p>
              A documentation SaaS. You bring your testing and your declarations.
              We help you structure, publish, and keep a trail.
            </p>
            <h2>What we are not</h2>
            <ul>
              <li>Not an auditor</li>
              <li>Not a certification body</li>
              <li>Not legal advice</li>
              <li>Not an accessibility overlay vendor</li>
            </ul>
            <h2>Who it is for</h2>
            <p>
              E-commerce, booking, SaaS, and other consumer-facing websites selling
              into the EU — especially teams that need credible artefacts for
              regulators and procurement without pretending a scan equals
              compliance.
            </p>
            <h2>Business details</h2>
            <p>
              Replace this section with your real legal entity name, registered
              address, and contact details before taking payment. Compliance
              buyers check.
            </p>
          </div>
        </article>
      </Container>
    </main>
  );
}
