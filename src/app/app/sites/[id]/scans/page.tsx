import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ScansPanel } from "@/components/sites/ScansPanel";
import { canUsePaidFeatures, getSiteForUser } from "@/lib/org";
import { requireSession } from "@/lib/session";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = {
  title: "Scans",
  robots: { index: false, follow: false },
};

export default async function SiteScansPage({ params }: Props) {
  const session = await requireSession();
  const { id } = await params;
  const access = await getSiteForUser(session.user.id, id);
  if (!access) notFound();
  const paid = await canUsePaidFeatures(access.organisation);

  return (
    <main id="main-content">
      <p className="text-sm">
        <Link href={`/app/sites/${id}`} className="font-semibold text-primary underline">
          ← {access.site.name}
        </Link>
      </p>
      <h1 className="mt-2 text-3xl font-bold">Scans</h1>
      <p className="mt-2 text-muted-foreground">
        Queued jobs are picked up by the Playwright worker. Keep the worker
        running locally with <code>npm run worker</code>.
      </p>
      <div className="mt-8">
        <ScansPanel siteId={id} paid={paid} />
      </div>
    </main>
  );
}
