import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { StatementManager } from "@/components/sites/StatementManager";
import { canUsePaidFeatures, getSiteForUser } from "@/lib/org";
import { requireSession } from "@/lib/session";

type Props = { params: Promise<{ id: string }> };

export const metadata: Metadata = {
  title: "Statement",
  robots: { index: false, follow: false },
};

export default async function SiteStatementPage({ params }: Props) {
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
      <h1 className="mt-2 text-3xl font-bold">Accessibility Statement</h1>
      <div className="mt-8">
        <StatementManager
          siteId={id}
          paid={paid}
          defaults={{
            legalName: access.organisation.legalName,
            websiteUrl: access.site.baseUrl,
            contactEmail: access.organisation.contactEmail,
            country: access.organisation.country,
          }}
        />
      </div>
    </main>
  );
}
