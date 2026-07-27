import Link from "next/link";
import Image from "next/image";
import type { Metadata } from "next";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Why accessibility overlays don't work",
  description:
    "Overlays do not create EAA compliance. AccessDossier never ships or recommends them.",
};

export default function OverlaysPage() {
  return (
    <main id="main-content" className="py-14">
      <Container>
        <article className="mx-auto max-w-4xl">
          <Reveal>
            <p className="inline-flex rounded-full border-[3px] border-ink bg-sun px-4 py-1 text-sm font-extrabold uppercase shadow-[4px_4px_0_#12122a]">
              Credibility page
            </p>
            <h1 className="mega-title mt-5 text-5xl sm:text-7xl">
              Overlays don’t
              <span className="text-coral"> magic </span>
              your site accessible.
            </h1>
          </Reveal>

          <Reveal>
            <div className="chunky-card mt-10 overflow-hidden p-3">
              <Image
                src="/images/no-overlays.png"
                alt="Illustration of rejecting accessibility overlay widgets"
                width={1280}
                height={720}
                className="h-auto w-full rounded-2xl"
              />
            </div>
          </Reveal>

          <Reveal>
            <div className="prose-guide mt-10 rounded-[2rem] border-[3px] border-ink bg-white p-6 shadow-[8px_8px_0_#12122a] sm:p-10">
              <h2>What they promise</h2>
              <p>
                Drop in a script. Suddenly everything is “compliant.” Sounds
                cheap. Sounds easy. Sounds like something a sales deck invented.
              </p>
              <h2>What actually works</h2>
              <ul>
                <li>Semantic HTML and real labels</li>
                <li>Keyboard access without traps</li>
                <li>Meaningful alternatives and captions</li>
                <li>Contrast, focus, and human content decisions</li>
              </ul>
              <h2>Our stance</h2>
              <p>
                AccessDossier will never ship, suggest, or upsell an overlay.
                We help you document a self-assessment. That’s the product.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 flex flex-wrap gap-4">
            <Link
              href="/statement-generator"
              className="chunky-btn inline-flex rounded-2xl border-[3px] border-ink bg-coral px-5 py-3 font-extrabold text-white"
            >
              Make a real statement
            </Link>
            <Link
              href="/guides/automated-testing-limits"
              className="chunky-btn inline-flex rounded-2xl border-[3px] border-ink bg-white px-5 py-3 font-extrabold"
            >
              Automation limits
            </Link>
          </div>
        </article>
      </Container>
    </main>
  );
}
