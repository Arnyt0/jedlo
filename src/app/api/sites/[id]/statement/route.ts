import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { nonConformances, statements } from "@/db/schema";
import { canUsePaidFeatures, getSiteForUser } from "@/lib/org";
import { getSession } from "@/lib/session";

type Params = { params: Promise<{ id: string }> };

function slugify(input: string) {
  return input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48);
}

export async function GET(_request: NextRequest, { params }: Params) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const access = await getSiteForUser(session.user.id, id);
  if (!access) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const list = await db
    .select()
    .from(statements)
    .where(eq(statements.siteId, id))
    .orderBy(desc(statements.version));

  return NextResponse.json({ statements: list });
}

export async function POST(request: NextRequest, { params }: Params) {
  const session = await getSession();
  if (!session) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { id } = await params;
  const access = await getSiteForUser(session.user.id, id);
  if (!access) return NextResponse.json({ error: "Not found" }, { status: 404 });

  const body = await request.json();
  const action = String(body.action || "save");
  const content = body.contentJson || {};
  const complianceStatus = body.complianceStatus as "full" | "partial" | "none";
  if (!["full", "partial", "none"].includes(complianceStatus)) {
    return NextResponse.json({ error: "Invalid compliance status." }, { status: 400 });
  }

  const existing = await db
    .select()
    .from(statements)
    .where(eq(statements.siteId, id))
    .orderBy(desc(statements.version));
  const nextVersion = (existing[0]?.version || 0) + 1;

  if (action === "publish") {
    const paid = await canUsePaidFeatures(access.organisation);
    if (!paid) {
      return NextResponse.json(
        { error: "Publishing a hosted statement requires a paid plan." },
        { status: 402 }
      );
    }

    const slugBase =
      slugify(String(content.legalName || access.site.name || "statement")) ||
      "statement";
    const slug = `${slugBase}-${nanoid(6)}`;
    const statementId = nanoid();

    await db.insert(statements).values({
      id: statementId,
      siteId: id,
      version: nextVersion,
      status: "published",
      complianceStatus,
      publishedAt: new Date(),
      slug,
      contentJson: content,
    });

    const rows = Array.isArray(body.nonConformances) ? body.nonConformances : [];
    for (const row of rows) {
      if (!row?.description) continue;
      await db.insert(nonConformances).values({
        id: nanoid(),
        statementId,
        description: String(row.description),
        reason: row.reason || "non_conformance",
        alternativeText: row.alternativeText || null,
        wcagRefs: String(row.wcagRefs || "")
          .split(",")
          .map((s: string) => s.trim())
          .filter(Boolean),
      });
    }

    const statement = await db.query.statements.findFirst({
      where: eq(statements.id, statementId),
    });
    return NextResponse.json({ statement }, { status: 201 });
  }

  // Save draft — always allowed for signed-in managed sites
  const statementId = nanoid();
  await db.insert(statements).values({
    id: statementId,
    siteId: id,
    version: nextVersion,
    status: "draft",
    complianceStatus,
    contentJson: content,
  });

  const statement = await db.query.statements.findFirst({
    where: eq(statements.id, statementId),
  });
  return NextResponse.json({ statement }, { status: 201 });
}
