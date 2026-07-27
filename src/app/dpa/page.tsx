import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";

export const metadata: Metadata = {
  title: "Data Processing Agreement",
  description: "Data Processing Agreement (DPA) scaffold for AccessDossier.",
};

export default function DpaPage() {
  return (
    <main id="main-content" className="py-12">
      <Container>
        <article className="prose-guide mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold">Data Processing Agreement</h1>
          <p className="text-muted-foreground">Scaffold — replace with counsel-approved DPA before processing customer personal data at scale.</p>
          <h2>Roles</h2>
          <p>
            For paid workspace data (organisation contacts, site content in
            statements, scan artefacts), the customer is the controller and
            AccessDossier is the processor, except where we determine purposes for
            our own account/billing operations as an independent controller.
          </p>
          <h2>Processing scope</h2>
          <p>
            Hosting Accessibility Statements, scan results, manual test records,
            and conformance report snapshots; sending transactional email; billing
            via Polar.
          </p>
          <h2>Subprocessors</h2>
          <p>
            Expected subprocessors include hosting (e.g. Vercel), database (e.g.
            Neon/Supabase), email (Resend), payments (Polar), and scan workers
            (Railway/Fly). Publish a live list before launch.
          </p>
          <h2>Security &amp; deletion</h2>
          <p>
            Describe encryption, access control, retention, and deletion on
            contract end. This page is a placeholder for a formal DPA.
          </p>
        </article>
      </Container>
    </main>
  );
}
