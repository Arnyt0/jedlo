import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { CheckerForm } from "@/components/checker/CheckerForm";
import { Reveal } from "@/components/motion/Reveal";
import { TextReveal } from "@/components/motion/TextReveal";

export const metadata: Metadata = {
  title: "Free accessibility checker",
  description:
    "Single-page accessibility check with honest coverage limits.",
};

export default function CheckerPage() {
  return (
    <main id="main-content" className="py-16">
      <Container>
        <div className="mx-auto max-w-2xl">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Single URL
            </p>
          </Reveal>
          <TextReveal
            text="Checker with honest limits"
            className="display mt-4 text-4xl sm:text-5xl"
          />
          <Reveal delayMs={160}>
            <p className="mt-4 text-muted-foreground">
              Findings to investigate — not a certificate of compliance.
            </p>
          </Reveal>
          <div className="soft-card mt-10 p-5 sm:p-8">
            <CheckerForm />
          </div>
        </div>
      </Container>
    </main>
  );
}
