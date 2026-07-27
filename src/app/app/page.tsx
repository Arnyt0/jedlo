import type { Metadata } from "next";
import Link from "next/link";
import { Alert } from "@/components/ui/Alert";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export default async function AppDashboardPage() {
  const session = await requireSession();

  return (
    <main id="main-content">
      <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
      <p className="mt-2 text-muted-foreground">
        Welcome, {session.user.name || session.user.email}. Sites, scans, and
        hosted statements land here next.
      </p>

      <Alert className="mt-8" variant="info" title="Build progress">
        Auth and the database schema are live. Sites CRUD, crawls, Polar
        billing, hosted statements, and conformance PDFs come in the following
        build steps. Free tools remain ungated.
      </Alert>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {[
          {
            title: "Add a site",
            body: "Coming next — register a base URL under your organisation.",
            href: "/app/sites/new",
          },
          {
            title: "Free statement generator",
            body: "Still available without signing in.",
            href: "/statement-generator",
          },
          {
            title: "Free checker",
            body: "Single-URL automated findings with honest coverage limits.",
            href: "/checker",
          },
        ].map((card) => (
          <article
            key={card.title}
            className="rounded-2xl border border-border bg-white p-5 shadow-sm"
          >
            <h2 className="text-lg font-bold">{card.title}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{card.body}</p>
            <Link
              href={card.href}
              className="mt-4 inline-block text-sm font-semibold text-primary underline"
            >
              Open
            </Link>
          </article>
        ))}
      </div>
    </main>
  );
}
