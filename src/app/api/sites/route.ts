import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { sites } from "@/db/schema";
import {
  countSitesForOrg,
  ensureUserOrganisation,
  resolveEffectivePlan,
  siteLimitForPlan,
} from "@/lib/org";
import { getSession } from "@/lib/session";

export async function GET() {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { organisation } = await ensureUserOrganisation(session.user);
  const list = await db.query.sites.findMany({
    where: eq(sites.orgId, organisation.id),
  });
  const plan = await resolveEffectivePlan(organisation);
  return NextResponse.json({
    sites: list,
    organisation,
    plan,
    siteLimit: siteLimitForPlan(plan),
  });
}

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const name = String(body.name || "").trim();
  const baseUrl = String(body.baseUrl || "").trim();

  if (!name) {
    return NextResponse.json({ error: "Name is required." }, { status: 400 });
  }
  if (!/^https?:\/\//i.test(baseUrl)) {
    return NextResponse.json(
      { error: "Base URL must start with http(s)://" },
      { status: 400 }
    );
  }

  const { organisation } = await ensureUserOrganisation(session.user);
  const plan = await resolveEffectivePlan(organisation);
  const effectiveLimit = siteLimitForPlan(plan);
  const current = await countSitesForOrg(organisation.id);

  if (effectiveLimit === 0) {
    return NextResponse.json(
      {
        error:
          "Adding managed sites requires a Solo or Agency plan. Free tools stay available without an account.",
      },
      { status: 402 }
    );
  }

  if (current >= effectiveLimit) {
    return NextResponse.json(
      { error: `Site limit reached for your plan (${effectiveLimit}).` },
      { status: 402 }
    );
  }

  const id = nanoid();
  await db.insert(sites).values({
    id,
    orgId: organisation.id,
    name,
    baseUrl,
  });

  const site = await db.query.sites.findFirst({ where: eq(sites.id, id) });
  return NextResponse.json({ site }, { status: 201 });
}
