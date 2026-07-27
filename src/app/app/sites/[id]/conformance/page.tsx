import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ConformanceMatrix } from "@/components/sites/ConformanceMatrix";
import { getSiteForUser } from "@/lib/org";
import { requireSession } from "@/lib/session";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = {
  title: "EN 301 549 conformance",
  robots: { index: false, follow: false },
};

export default async function ConformancePage({ params }: Props) {
  const session = await requireSession();
  const { id } = await params;
  const access = await getSiteForUser(session.user.id, id);
  if (!access) notFound();

  return (
    <main id="main-content">
      <p className="text-sm">
        <Link href={`/app/sites/${id}`} className="font-semibold text-primary underline">
          ← {access.site.name}
        </Link>
      </p>
      <h1 className="mt-2 text-3xl font-bold">EN 301 549 / WCAG 2.2 matrix</h1>
      <p className="mt-2 text-muted-foreground">
        Record your own manual results. Suggestions from scans must be confirmed
        explicitly.
      </p>
      <div className="mt-8">
        <ConformanceMatrix siteId={id} />
      </div>
    </main>
  );
}
