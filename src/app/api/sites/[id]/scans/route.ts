import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { desc, eq } from "drizzle-orm";
import { db } from "@/db";
import { scans } from "@/db/schema";
import { canUsePaidFeatures, getSiteForUser } from "@/lib/org";
import { getSession } from "@/lib/session";

type Params = { params: Promise<{ id: string }> };

export async function GET(_request: NextRequest, { params }: Params) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const access = await getSiteForUser(session.user.id, id);
  if (!access) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const list = await db.query.scans.findMany({
    where: eq(scans.siteId, id),
    orderBy: [desc(scans.createdAt)],
  });

  return NextResponse.json({ scans: list });
}

export async function POST(request: NextRequest, { params }: Params) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await params;
  const access = await getSiteForUser(session.user.id, id);
  if (!access) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }

  const body = await request.json().catch(() => ({}));
  const requestedMax = Number(body.maxPages || 1);
  const paid = await canUsePaidFeatures(access.organisation);

  const maxPages = paid ? Math.min(Math.max(requestedMax, 1), 100) : 1;
  if (!paid && requestedMax > 1) {
    return NextResponse.json(
      { error: "Multi-page crawls require a paid plan." },
      { status: 402 }
    );
  }

  const scanId = nanoid();
  await db.insert(scans).values({
    id: scanId,
    siteId: id,
    status: "queued",
    maxPages,
    pagesScanned: 0,
  });

  const scan = await db.query.scans.findFirst({ where: eq(scans.id, scanId) });
  return NextResponse.json({ scan }, { status: 201 });
}
