import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ReportsPanel } from "@/components/sites/ReportsPanel";
import { canUsePaidFeatures, getSiteForUser } from "@/lib/org";
import { requireSession } from "@/lib/session";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = {
  title: "Reports",
  robots: { index: false, follow: false },
};

export default async function ReportsPage({ params }: Props) {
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
      <h1 className="mt-2 text-3xl font-bold">Conformance reports</h1>
      <div className="mt-8">
        <ReportsPanel siteId={id} paid={paid} />
      </div>
    </main>
  );
}
