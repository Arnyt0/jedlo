import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Terms of Service",
  description: "Terms of Service for AccessDossier.",
};

export default function TermsPage() {
  return (
    <main id="main-content" className="py-12">
      <Container>
        <article className="prose-guide mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold">Terms of Service</h1>
          <p className="text-muted-foreground">Last updated: 1 July 2026</p>
          <h2>Documentation, not certification</h2>
          <p>
            AccessDossier is a documentation tool. Outputs are based on your
            declarations and testing. We do not certify accessibility, warrant
            legal compliance, or provide legal advice.
          </p>
          <h2>Free tools</h2>
          <p>
            Free tools are provided as-is, without an account wall. We may rate
            limit abusive use of the checker.
          </p>
          <h2>Paid features</h2>
          <p>
            Paid subscriptions (Solo / Agency) will be billed via Polar as
            merchant of record. Site limits are enforced server-side. Have your
            counsel review final commercial terms before launch.
          </p>
          <h2>Acceptable use</h2>
          <p>
            Do not use the service to scan systems you are not authorised to
            test, to misrepresent certification, or to distribute malware.
          </p>
          <h2>Limitation of liability</h2>
          <p>
            To the fullest extent permitted by law, AccessDossier is not liable
            for decisions made based on generated statements, scan findings, or
            reports. Replace with jurisdiction-specific terms before taking
            payment.
          </p>
        </article>
      </Container>
    </main>
  );
}
