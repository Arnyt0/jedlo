import Link from "next/link";
import { Container } from "@/components/layout/Container";

export default function NotFound() {
  return (
    <main id="main-content" className="py-28">
      <Container className="text-center">
        <p className="text-xs uppercase tracking-[0.2em] text-muted-foreground">404</p>
        <h1 className="display mt-4 text-4xl sm:text-5xl">Page not found</h1>
        <p className="mt-3 text-muted-foreground">
          That URL does not exist.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="btn-lift inline-flex rounded-full bg-foreground px-5 py-2.5 text-sm font-medium text-background"
          >
            Home
          </Link>
          <Link
            href="/guides"
            className="btn-lift inline-flex rounded-full border border-border px-5 py-2.5 text-sm font-medium"
          >
            Guides
          </Link>
        </div>
      </Container>
    </main>
  );
}
