import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { desc, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import {
  findings,
  manualResults,
  reports,
  scanPages,
  scans,
} from "@/db/schema";
import { canUsePaidFeatures, getSiteForUser } from "@/lib/org";
import { getSession } from "@/lib/session";
import { WCAG_22_A_AA } from "@/lib/wcag";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, { params }: Params) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const access = await getSiteForUser(session.user.id, id);
  if (!access) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const list = await db
    .select()
    .from(reports)
    .where(eq(reports.siteId, id))
    .orderBy(desc(reports.generatedAt));

  return NextResponse.json({ reports: list });
}

export async function POST(_request: NextRequest, { params }: Params) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const access = await getSiteForUser(session.user.id, id);
  if (!access) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const paid = await canUsePaidFeatures(access.organisation);
  if (!paid) {
    return NextResponse.json(
      { error: "Conformance PDF reports require a paid plan." },
      { status: 402 }
    );
  }

  const matrix = await db
    .select()
    .from(manualResults)
    .where(eq(manualResults.siteId, id));

  const latestScan = await db.query.scans.findFirst({
    where: eq(scans.siteId, id),
    orderBy: [desc(scans.createdAt)],
  });

  let scanFindings: Array<Record<string, unknown>> = [];
  let pagesCrawled = 0;
  if (latestScan) {
    const pages = await db
      .select()
      .from(scanPages)
      .where(eq(scanPages.scanId, latestScan.id));
    pagesCrawled = pages.length;
    const pageIds = pages.map((p) => p.id);
    if (pageIds.length) {
      scanFindings = await db
        .select()
        .from(findings)
        .where(inArray(findings.scanPageId, pageIds));
    }
  }

  const reportId = nanoid();
  const snapshot = {
    reportId,
    generatedAt: new Date().toISOString(),
    organisation: {
      legalName: access.organisation.legalName,
      country: access.organisation.country,
      contactEmail: access.organisation.contactEmail,
      logoUrl: access.organisation.logoUrl,
    },
    site: {
      name: access.site.name,
      baseUrl: access.site.baseUrl,
    },
    scope: {
      pagesCrawled,
      latestScanId: latestScan?.id || null,
      latestScanStatus: latestScan?.status || null,
    },
    methodology: {
      target: "WCAG 2.2 Level AA",
      standard: "EN 301 549",
      tools: ["axe-core via AccessDossier worker", "customer manual testing"],
      automationCoverageNote:
        "Automated testing covers roughly 25–33% of criteria. Manual results were provided by the customer.",
    },
    criteriaCatalog: WCAG_22_A_AA,
    manualResults: matrix,
    automatedFindings: scanFindings,
    disclaimer:
      `This report documents a self-assessment carried out by ${access.organisation.legalName}. It is not a certification and does not constitute legal advice.`,
  };

  // Immutable snapshot — never regenerate historical reports from live data later.
  await db.insert(reports).values({
    id: reportId,
    siteId: id,
    snapshotJson: snapshot,
    pdfUrl: `/internal/report-template/${reportId}`,
  });

  const report = await db.query.reports.findFirst({
    where: eq(reports.id, reportId),
  });

  return NextResponse.json({ report }, { status: 201 });
}
