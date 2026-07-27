import Link from "next/link";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";

export const metadata: Metadata = {
  title: "Why accessibility overlays don't work",
  description:
    "Overlays do not create EAA compliance. AccessDossier never ships or recommends them.",
};

export default function OverlaysPage() {
  return (
    <main id="main-content" className="py-20">
      <Container>
        <article className="mx-auto max-w-2xl">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Position
            </p>
          </Reveal>
          <TextReveal
            text="Overlays are not compliance."
            className="display mt-4 text-4xl sm:text-6xl"
          />
          <Reveal delayMs={200}>
            <p className="mt-6 text-lg text-muted-foreground">
              AccessDossier will never ship, suggest, or upsell an accessibility
              overlay widget.
            </p>
          </Reveal>

          <Reveal delayMs={100}>
            <div className="prose-guide mt-12 space-y-2">
              <h2>What they claim</h2>
              <p>
                A script on your site will remediate accessibility barriers
                automatically.
              </p>
              <h2>What actually works</h2>
              <ul>
                <li>Semantic HTML and correct labelling</li>
                <li>Keyboard operability without traps</li>
                <li>Meaningful alternatives and captions</li>
                <li>Human content and design decisions</li>
              </ul>
              <h2>What we sell instead</h2>
              <p>
                Documentation of your own testing and declarations — statements,
                scan evidence, and self-assessment reports.
              </p>
            </div>
          </Reveal>

          <Reveal>
            <div className="mt-12 flex flex-wrap gap-3">
              <Link
                href="/statement-generator"
                className="btn-lift inline-flex rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background"
              >
                Generate a statement
              </Link>
              <Link
                href="/guides/automated-testing-limits"
                className="btn-lift inline-flex rounded-full border border-border px-5 py-2.5 text-sm font-medium"
              >
                Automation limits
              </Link>
            </div>
          </Reveal>
        </article>
      </Container>
    </main>
  );
}
