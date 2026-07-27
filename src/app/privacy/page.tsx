import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for AccessDossier.",
};

export default function PrivacyPage() {
  return (
    <main id="main-content" className="py-12">
      <Container>
        <article className="prose-guide mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold">Privacy Policy</h1>
          <p className="text-muted-foreground">Last updated: 1 July 2026</p>
          <h2>Who we are</h2>
          <p>
            AccessDossier provides documentation tools for Accessibility
            Statements and EN 301 549 self-assessment reports. Replace this
            section with your controller identity and contact details before
            launch.
          </p>
          <h2>Free tools</h2>
          <p>
            The Accessibility Statement generator stores progress in your
            browser&apos;s <code>sessionStorage</code>. It does not require an
            account. The free checker may process the URL you submit to return
            automated findings and may rate-limit by IP address.
          </p>
          <h2>What we collect later</h2>
          <p>
            When accounts, billing, hosted statements, and email magic links are
            enabled, we will process account email addresses, organisation
            details, site URLs, scan findings, and subscription metadata as
            needed to provide the service.
          </p>
          <h2>Legal bases</h2>
          <p>
            Depending on the processing: contract performance, legitimate
            interests in operating and securing the service, and consent where
            required.
          </p>
          <h2>Your rights</h2>
          <p>
            Under the GDPR you may have rights of access, rectification, erasure,
            restriction, portability, and objection. Contact us to exercise them.
          </p>
          <h2>Contact</h2>
          <p>privacy@accessdossier.eu (placeholder — replace before launch).</p>
        </article>
      </Container>
    </main>
  );
}
