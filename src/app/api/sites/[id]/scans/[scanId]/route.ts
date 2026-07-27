import { NextResponse } from "next/server";
import { eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { findings, scanPages, scans } from "@/db/schema";
import { getSiteForUser } from "@/lib/org";
import { getSession } from "@/lib/session";

type Params = { params: Promise<{ id: string; scanId: string }> };

export async function GET(_request: Request, { params }: Params) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id, scanId } = await params;
  const access = await getSiteForUser(session.user.id, id);
  if (!access) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const scan = await db.query.scans.findFirst({
    where: eq(scans.id, scanId),
  });
  if (!scan || scan.siteId !== id) {
    return NextResponse.json({ error: "Scan not found" }, { status: 404 });
  }

  const pages = await db.select().from(scanPages).where(eq(scanPages.scanId, scanId));
  const pageIds = pages.map((p) => p.id);
  const allFindings =
    pageIds.length === 0
      ? []
      : await db.select().from(findings).where(inArray(findings.scanPageId, pageIds));

  return NextResponse.json({ scan, pages, findings: allFindings });
}
