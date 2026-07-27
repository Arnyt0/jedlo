import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { and, eq, inArray } from "drizzle-orm";
import { db } from "@/db";
import { findings, manualResults, scanPages, scans } from "@/db/schema";
import { getSiteForUser } from "@/lib/org";
import { getSession } from "@/lib/session";
import { AXE_TO_WCAG, WCAG_22_A_AA } from "@/lib/wcag";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, { params }: Params) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const access = await getSiteForUser(session.user.id, id);
  if (!access) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const results = await db
    .select()
    .from(manualResults)
    .where(eq(manualResults.siteId, id));

  const suggestions: Record<string, string[]> = {};
  const latestScan = await db.query.scans.findFirst({
    where: and(eq(scans.siteId, id), eq(scans.status, "completed")),
  });

  if (latestScan) {
    const pages = await db
      .select()
      .from(scanPages)
      .where(eq(scanPages.scanId, latestScan.id));
    const pageIds = pages.map((p) => p.id);
    if (pageIds.length) {
      const all = await db
        .select()
        .from(findings)
        .where(inArray(findings.scanPageId, pageIds));
      for (const f of all) {
        for (const sc of AXE_TO_WCAG[f.ruleId] || []) {
          suggestions[sc] = suggestions[sc] || [];
          if (!suggestions[sc].includes(f.ruleId)) {
            suggestions[sc].push(f.ruleId);
          }
        }
      }
    }
  }

  return NextResponse.json({
    criteria: WCAG_22_A_AA,
    results,
    suggestions,
  });
}

export async function POST(request: NextRequest, { params }: Params) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const access = await getSiteForUser(session.user.id, id);
  if (!access) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const body = await request.json();
  const wcagSc = String(body.wcagSc || "");
  const criterion = WCAG_22_A_AA.find((c) => c.number === wcagSc);
  if (!criterion) {
    return NextResponse.json({ error: "Unknown criterion." }, { status: 400 });
  }

  const result = body.result as
    | "supports"
    | "partially_supports"
    | "does_not_support"
    | "not_applicable";
  if (
    !["supports", "partially_supports", "does_not_support", "not_applicable"].includes(
      result
    )
  ) {
    return NextResponse.json({ error: "Invalid result." }, { status: 400 });
  }

  if (!body.confirmed) {
    return NextResponse.json(
      { error: "Confirm the result manually before it is recorded." },
      { status: 400 }
    );
  }

  const existing = await db.query.manualResults.findFirst({
    where: and(eq(manualResults.siteId, id), eq(manualResults.wcagSc, wcagSc)),
  });

  const payload = {
    result,
    notes: body.notes || null,
    testedAt: new Date(),
    testedBy: body.testedBy || session.user.name || session.user.email,
    suggestedFromScan: Boolean(body.suggestedFromScan),
    confirmed: true as const,
    en301549Clause: criterion.en301549,
  };

  if (existing) {
    await db.update(manualResults).set(payload).where(eq(manualResults.id, existing.id));
  } else {
    await db.insert(manualResults).values({
      id: nanoid(),
      siteId: id,
      wcagSc,
      ...payload,
    });
  }

  return NextResponse.json({ ok: true });
}
