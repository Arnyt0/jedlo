import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Alert } from "@/components/ui/Alert";
import { canUsePaidFeatures, getSiteForUser } from "@/lib/org";
import { requireSession } from "@/lib/session";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = {
  title: "Site",
  robots: { index: false, follow: false },
};

export default async function SiteOverviewPage({ params }: Props) {
  const session = await requireSession();
  const { id } = await params;
  const access = await getSiteForUser(session.user.id, id);
  if (!access) notFound();
  const paid = await canUsePaidFeatures(access.organisation);

  return (
    <main id="main-content">
      <p className="text-sm font-semibold uppercase tracking-wide text-primary">
        Site
      </p>
      <h1 className="mt-1 text-3xl font-bold">{access.site.name}</h1>
      <p className="mt-2 text-muted-foreground">
        <a href={access.site.baseUrl} className="underline" target="_blank" rel="noopener noreferrer">
          {access.site.baseUrl}
        </a>
      </p>

      {!paid ? (
        <Alert className="mt-6" variant="warning">
          Multi-page crawls, publishing, and PDF reports require a paid plan.
        </Alert>
      ) : null}

      <nav aria-label="Site sections" className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { href: `/app/sites/${id}/scans`, label: "Scans", body: "Run scans and review findings" },
          { href: `/app/sites/${id}/statement`, label: "Statement", body: "Edit, version, publish" },
          { href: `/app/sites/${id}/conformance`, label: "Conformance", body: "EN 301 549 matrix" },
          { href: `/app/sites/${id}/reports`, label: "Reports", body: "Immutable PDF snapshots" },
        ].map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="rounded-2xl border border-border bg-white p-5 shadow-sm hover:border-primary"
          >
            <h2 className="font-bold">{item.label}</h2>
            <p className="mt-2 text-sm text-muted-foreground">{item.body}</p>
          </Link>
        ))}
      </nav>
    </main>
  );
}
