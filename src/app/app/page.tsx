import type { Metadata } from "next";
import Link from "next/link";
import { Alert } from "@/components/ui/Alert";
import {
  ensureUserOrganisation,
  listSitesForUser,
  resolveEffectivePlan,
  siteLimitForPlan,
} from "@/lib/org";
import { requireSession } from "@/lib/session";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { scans, statements } from "@/db/schema";

export const metadata: Metadata = {
  title: "Dashboard",
  robots: { index: false, follow: false },
};

export default async function AppDashboardPage() {
  const session = await requireSession();
  const { organisation } = await ensureUserOrganisation(session.user);
  const plan = await resolveEffectivePlan(organisation);
  const siteList = await listSitesForUser(session.user.id);

  const siteCards = await Promise.all(
    siteList.map(async (site) => {
      const latestScan = await db.query.scans.findFirst({
        where: eq(scans.siteId, site.id),
        orderBy: [desc(scans.createdAt)],
      });
      const latestStatement = await db.query.statements.findFirst({
        where: eq(statements.siteId, site.id),
        orderBy: [desc(statements.createdAt)],
      });
      return { site, latestScan, latestStatement };
    })
  );

  return (
    <main id="main-content">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight">Dashboard</h1>
          <p className="mt-2 text-muted-foreground">
            {organisation.legalName} · plan: <strong>{plan}</strong> · site
            limit {siteLimitForPlan(plan)}
          </p>
        </div>
        <Link
          href="/app/sites/new"
          className="inline-flex rounded-lg bg-primary px-4 py-2.5 font-semibold text-primary-foreground hover:bg-primary-hover"
        >
          Add site
        </Link>
      </div>

      <Alert className="mt-8" variant="info" title="Documentation tool">
        AccessDossier documents your self-assessment. It does not certify
        compliance. Automated scans detect roughly 25–33% of WCAG issues.
      </Alert>

      <div className="mt-8 grid gap-4">
        {siteCards.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-border bg-white p-8 text-center">
            <p className="font-semibold">No sites yet</p>
            <p className="mt-2 text-sm text-muted-foreground">
              Add a managed site on a paid plan, or keep using the free
              generator and checker without an account.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <Link href="/app/sites/new" className="font-semibold text-primary underline">
                Add site
              </Link>
              <Link href="/statement-generator" className="font-semibold text-primary underline">
                Free generator
              </Link>
            </div>
          </div>
        ) : (
          siteCards.map(({ site, latestScan, latestStatement }) => (
            <article
              key={site.id}
              className="rounded-2xl border border-border bg-white p-5 shadow-sm"
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-xl font-bold">
                    <Link href={`/app/sites/${site.id}`} className="hover:underline">
                      {site.name}
                    </Link>
                  </h2>
                  <p className="text-sm text-muted-foreground">{site.baseUrl}</p>
                </div>
                <Link
                  href={`/app/sites/${site.id}`}
                  className="text-sm font-semibold text-primary underline"
                >
                  Open
                </Link>
              </div>
              <dl className="mt-4 grid gap-2 text-sm sm:grid-cols-2">
                <div>
                  <dt className="text-muted-foreground">Latest scan</dt>
                  <dd className="font-medium capitalize">
                    {latestScan
                      ? `${latestScan.status} · ${latestScan.pagesScanned} pages`
                      : "None yet"}
                  </dd>
                </div>
                <div>
                  <dt className="text-muted-foreground">Statement</dt>
                  <dd className="font-medium capitalize">
                    {latestStatement
                      ? `${latestStatement.status}${
                          latestStatement.slug ? ` · /s/${latestStatement.slug}` : ""
                        }`
                      : "None yet"}
                  </dd>
                </div>
              </dl>
            </article>
          ))
        )}
      </div>
    </main>
  );
}
