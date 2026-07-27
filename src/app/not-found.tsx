import Link from "next/link";
import { Container } from "@/components/layout/Container";

export default function NotFound() {
  return (
    <main id="main-content" className="py-20">
      <Container className="text-center">
        <h1 className="text-3xl font-bold">Page not found</h1>
        <p className="mt-3 text-muted-foreground">
          That URL does not exist. Try the statement generator or guides index.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <Link
            href="/"
            className="rounded-lg bg-primary px-4 py-2.5 font-semibold text-primary-foreground"
          >
            Home
          </Link>
          <Link
            href="/guides"
            className="rounded-lg border border-border px-4 py-2.5 font-semibold"
          >
            Guides
          </Link>
        </div>
      </Container>
    </main>
  );
}
