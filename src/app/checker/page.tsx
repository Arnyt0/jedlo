import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { CheckerForm } from "@/components/checker/CheckerForm";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Free EAA accessibility checker",
  description:
    "Run a free single-page accessibility check. Automated testing detects roughly 25–33% of WCAG issues.",
};

export default function CheckerPage() {
  return (
    <main id="main-content" className="py-12">
      <Container>
        <div className="mx-auto max-w-3xl">
          <Reveal>
            <div className="mb-8 flex items-start justify-between gap-4">
              <div>
                <p className="inline-flex rounded-full border-[3px] border-ink bg-sun px-3 py-1 text-xs font-extrabold uppercase">
                  Single URL · honest coverage
                </p>
                <h1 className="mega-title mt-4 text-4xl sm:text-6xl">
                  Checker that
                  <span className="text-coral"> won’t lie </span>
                  to you.
                </h1>
                <p className="mt-3 text-lg text-muted-foreground">
                  Findings to investigate — not a certificate of compliance.
                </p>
              </div>
              <Image
                src="/images/features-visual.png"
                alt=""
                width={120}
                height={90}
                className="hidden rounded-xl border-[3px] border-ink sm:block"
                aria-hidden="true"
              />
            </div>
          </Reveal>
          <div className="chunky-card p-4 sm:p-6">
            <CheckerForm />
          </div>
        </div>
      </Container>
    </main>
  );
}
