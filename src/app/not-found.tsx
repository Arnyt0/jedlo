import Link from "next/link";
import { Container } from "@/components/layout/Container";

export default function NotFound() {
  return (
    <main id="main-content" className="py-20">
      <Container className="text-center">
        <p className="font-display text-8xl font-bold text-coral">404</p>
        <h1 className="mega-title mt-4 text-4xl">This page ghosted us.</h1>
        <p className="mt-3 text-muted-foreground">
          Try the statement generator or bounce back home.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="chunky-btn inline-flex rounded-2xl border-[3px] border-ink bg-ink px-5 py-3 font-extrabold text-white"
          >
            Home
          </Link>
          <Link
            href="/statement-generator"
            className="chunky-btn inline-flex rounded-2xl border-[3px] border-ink bg-sun px-5 py-3 font-extrabold"
          >
            Generator
          </Link>
        </div>
      </Container>
    </main>
  );
}
