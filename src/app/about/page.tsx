import type { Metadata } from "next";
import Image from "next/image";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "About",
  description:
    "AccessDossier helps EU businesses document accessibility without certificate theatre.",
};

export default function AboutPage() {
  return (
    <main id="main-content" className="py-12">
      <Container>
        <article className="mx-auto max-w-3xl">
          <Reveal>
            <h1 className="mega-title text-5xl sm:text-7xl">
              Built for people who
              <span className="text-coral"> hate </span>
              compliance theatre.
            </h1>
          </Reveal>
          <Reveal>
            <div className="chunky-card mt-8 overflow-hidden p-3">
              <Image
                src="/images/hero-illustration.png"
                alt="Illustration representing accessibility documentation work"
                width={1280}
                height={720}
                className="rounded-2xl"
              />
            </div>
          </Reveal>
          <div className="prose-guide mt-8 rounded-[2rem] border-[3px] border-ink bg-white p-6 shadow-[8px_8px_0_#12122a] sm:p-8">
            <p>
              AccessDossier helps small and mid-size EU businesses produce the
              accessibility documentation the European Accessibility Act makes
              hard to ignore.
            </p>
            <h2>What we are</h2>
            <p>A documentation product with personality and honest limits.</p>
            <h2>What we are not</h2>
            <ul>
              <li>Not an auditor</li>
              <li>Not a certification body</li>
              <li>Not legal advice</li>
              <li>Not an overlay vendor</li>
            </ul>
            <h2>Business details</h2>
            <p>
              Replace this section with your real legal entity name, registered
              address, and contact details before taking payment.
            </p>
          </div>
        </article>
      </Container>
    </main>
  );
}
