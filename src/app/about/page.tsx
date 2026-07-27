import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "AccessDossier helps EU businesses document accessibility without certificate theatre.",
};

export default function AboutPage() {
  return (
    <main id="main-content" className="py-20">
      <Container>
        <article className="mx-auto max-w-2xl">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              About
            </p>
          </Reveal>
          <TextReveal
            text="Documentation with clear limits."
            className="display mt-4 text-4xl sm:text-6xl"
          />
          <Reveal delayMs={160}>
            <div className="prose-guide mt-10">
              <p>
                AccessDossier helps small and mid-size EU businesses produce
                Accessibility Statements and EN&nbsp;301&nbsp;549 self-assessment
                documentation under the European Accessibility Act.
              </p>
              <h2>What we are</h2>
              <p>A documentation product. Structured, dated, and honest.</p>
              <h2>What we are not</h2>
              <ul>
                <li>Not an auditor</li>
                <li>Not a certification body</li>
                <li>Not legal advice</li>
                <li>Not an overlay vendor</li>
              </ul>
              <h2>Business details</h2>
              <p>
                Replace this section with your real legal entity name, address,
                and contact details before taking payment.
              </p>
            </div>
          </Reveal>
        </article>
      </Container>
    </main>
  );
}
