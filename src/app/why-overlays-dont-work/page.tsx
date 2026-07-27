import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Alert } from "@/components/ui/Alert";

export const metadata: Metadata = {
  title: "Why accessibility overlays don't work",
  description:
    "Accessibility overlay widgets do not create EAA or WCAG compliance. AccessDossier never ships or recommends overlays.",
};

export default function OverlaysPage() {
  return (
    <main id="main-content" className="py-12">
      <Container>
        <article className="mx-auto max-w-3xl">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Why accessibility overlays don&apos;t work
          </h1>
          <p className="mt-4 text-lg text-muted-foreground">
            AccessDossier will never ship, suggest, or upsell an accessibility
            overlay widget. That is a credibility marker for the buyers we serve.
          </p>

          <Alert className="mt-8" variant="danger" title="Our position">
            Overlay widgets do not create compliance with the European
            Accessibility Act, EN&nbsp;301&nbsp;549, or WCAG. Treating them as a
            fix is how organisations get surprised by regulators, disability
            advocates, and procurement reviewers.
          </Alert>

          <div className="prose-guide mt-10">
            <h2>What overlays claim</h2>
            <p>
              Overlay vendors often imply that dropping a script onto a website
              remediates accessibility barriers automatically. That message is
              attractive because it sounds cheaper than fixing templates,
              content, and components.
            </p>

            <h2>What actually creates accessibility</h2>
            <ul>
              <li>Semantic HTML and correct labelling</li>
              <li>Keyboard operability without traps</li>
              <li>Meaningful text alternatives and captions</li>
              <li>Sufficient contrast and resizable text</li>
              <li>Accessible names and states for custom widgets</li>
              <li>Content and design decisions made by humans</li>
            </ul>

            <h2>Why overlays fail that test</h2>
            <p>
              Overlays sit on top of broken markup. They cannot reliably rewrite
              every interaction, every third-party widget, every PDF, or every
              content decision. Assistive technology users frequently disable
              them. Disability organisations have publicly criticised overlay
              marketing for years.
            </p>

            <h2>What to do instead</h2>
            <ol>
              <li>Test with automation and manual methods</li>
              <li>Fix root causes in your theme, templates, and content</li>
              <li>Publish an honest Accessibility Statement</li>
              <li>Keep an evidence trail for information requests</li>
            </ol>

            <h2>How AccessDossier fits</h2>
            <p>
              We help you document self-declared statements and self-assessment
              reports. We do not certify compliance, and we do not sell overlay
              theatre.
            </p>
          </div>

          <div className="mt-10 flex flex-wrap gap-3">
            <Link
              href="/statement-generator"
              className="inline-flex rounded-lg bg-primary px-4 py-2.5 font-semibold text-primary-foreground hover:bg-primary-hover"
            >
              Generate a real statement
            </Link>
            <Link
              href="/guides/automated-testing-limits"
              className="inline-flex rounded-lg border border-border bg-white px-4 py-2.5 font-semibold hover:bg-muted"
            >
              Read automation limits
            </Link>
          </div>
        </article>
      </Container>
    </main>
  );
}
