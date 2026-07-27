import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { StatementWizard } from "@/components/statement/StatementWizard";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";

export const metadata: Metadata = {
  title: "Free Accessibility Statement generator",
  description:
    "Generate a copy-pasteable EU Accessibility Statement in HTML and Markdown. No account required.",
};

export default function StatementGeneratorPage() {
  return (
    <main id="main-content" className="py-16">
      <Container>
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Free · ungated
            </p>
          </Reveal>
          <TextReveal
            text="Accessibility Statement generator"
            className="display mt-4 text-4xl sm:text-5xl"
          />
          <Reveal delayMs={180}>
            <p className="mt-4 max-w-2xl text-muted-foreground">
              Modelled on the EU standard structure. Progress stays in
              sessionStorage. You declare compliance status.
            </p>
          </Reveal>
          <div className="soft-card mt-10 p-5 sm:p-8">
            <StatementWizard />
          </div>
        </div>
      </Container>
    </main>
  );
}
