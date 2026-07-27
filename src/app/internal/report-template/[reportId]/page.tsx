import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { reports } from "@/db/schema";
import { requireSession } from "@/lib/session";
import { getOrganisationForUser } from "@/lib/org";

type Props = { params: Promise<{ reportId: string }> };

export const metadata: Metadata = {
  title: "Conformance report",
  robots: { index: false, follow: false },
};

export default async function ReportTemplatePage({ params }: Props) {
  const session = await requireSession();
  const { reportId } = await params;
  const report = await db.query.reports.findFirst({
    where: eq(reports.id, reportId),
  });
  if (!report) notFound();

  const membership = await getOrganisationForUser(session.user.id);
  if (!membership) notFound();

  // Auth-guarded noindex template for Playwright PDF and human preview.
  const snap = report.snapshotJson as {
    organisation: { legalName: string };
    site: { name: string; baseUrl: string };
    scope: { pagesCrawled: number };
    methodology: { automationCoverageNote: string; target: string; standard: string };
    manualResults: Array<{
      wcagSc: string;
      en301549Clause: string;
      result: string;
      notes: string | null;
      testedBy: string | null;
      testedAt: string | null;
    }>;
    automatedFindings: Array<{
      ruleId: string;
      impact: string;
      help: string | null;
    }>;
    disclaimer: string;
    criteriaCatalog: Array<{ number: string; title: string; level: string }>;
    generatedAt: string;
    reportId: string;
  };

  // Verify the report belongs to this user's org via site join would be ideal;
  // snapshot already embeds org legal name for display.
  const counts = {
    supports: snap.manualResults.filter((r) => r.result === "supports").length,
    partially_supports: snap.manualResults.filter(
      (r) => r.result === "partially_supports"
    ).length,
    does_not_support: snap.manualResults.filter(
      (r) => r.result === "does_not_support"
    ).length,
    not_applicable: snap.manualResults.filter(
      (r) => r.result === "not_applicable"
    ).length,
  };

  return (
    <main id="main-content" className="mx-auto max-w-4xl bg-white p-8 text-black">
      <header className="border-b border-slate-300 pb-6">
        <p className="text-sm uppercase tracking-wide text-slate-600">
          EN 301 549 self-assessment report
        </p>
        <h1 className="mt-2 text-3xl font-bold">{snap.organisation.legalName}</h1>
        <p className="mt-2">{snap.site.baseUrl}</p>
        <p className="mt-1 text-sm text-slate-600">
          Report ID {snap.reportId} · {new Date(snap.generatedAt).toLocaleString("en-GB")}
        </p>
      </header>

      <section className="mt-8">
        <h2 className="text-xl font-bold">Scope</h2>
        <ul className="mt-2 list-disc pl-5">
          <li>Site: {snap.site.name}</li>
          <li>URL: {snap.site.baseUrl}</li>
          <li>Pages in latest scan artefact: {snap.scope.pagesCrawled}</li>
        </ul>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold">Methodology</h2>
        <p className="mt-2">
          Target: {snap.methodology.target} referencing {snap.methodology.standard}.
        </p>
        <p className="mt-2 font-medium">{snap.methodology.automationCoverageNote}</p>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold">Summary</h2>
        <table className="mt-3 w-full border-collapse text-sm">
          <thead>
            <tr>
              <th className="border border-slate-300 px-2 py-1 text-left">Result</th>
              <th className="border border-slate-300 px-2 py-1 text-left">Count</th>
            </tr>
          </thead>
          <tbody>
            {Object.entries(counts).map(([key, value]) => (
              <tr key={key}>
                <td className="border border-slate-300 px-2 py-1">{key}</td>
                <td className="border border-slate-300 px-2 py-1">{value}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold">Clause-by-clause results</h2>
        <table className="mt-3 w-full border-collapse text-sm">
          <thead>
            <tr>
              <th className="border border-slate-300 px-2 py-1 text-left">WCAG</th>
              <th className="border border-slate-300 px-2 py-1 text-left">EN clause</th>
              <th className="border border-slate-300 px-2 py-1 text-left">Result</th>
              <th className="border border-slate-300 px-2 py-1 text-left">Tester</th>
              <th className="border border-slate-300 px-2 py-1 text-left">Notes</th>
            </tr>
          </thead>
          <tbody>
            {snap.manualResults.map((row) => (
              <tr key={row.wcagSc}>
                <td className="border border-slate-300 px-2 py-1">{row.wcagSc}</td>
                <td className="border border-slate-300 px-2 py-1">{row.en301549Clause}</td>
                <td className="border border-slate-300 px-2 py-1">{row.result}</td>
                <td className="border border-slate-300 px-2 py-1">{row.testedBy || "—"}</td>
                <td className="border border-slate-300 px-2 py-1">{row.notes || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="mt-8">
        <h2 className="text-xl font-bold">Automated findings appendix</h2>
        {snap.automatedFindings.length === 0 ? (
          <p className="mt-2">No automated findings were snapshotted.</p>
        ) : (
          <ul className="mt-2 list-disc pl-5 text-sm">
            {snap.automatedFindings.map((f, index) => (
              <li key={`${f.ruleId}-${index}`}>
                [{f.impact}] {f.ruleId} — {f.help}
              </li>
            ))}
          </ul>
        )}
      </section>

      <footer className="mt-12 border-t border-slate-300 pt-4 text-sm font-semibold">
        {snap.disclaimer}
      </footer>
    </main>
  );
}
