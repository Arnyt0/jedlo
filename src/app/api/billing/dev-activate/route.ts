import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { organisations, subscriptions } from "@/db/schema";
import { ensureUserOrganisation } from "@/lib/org";
import { getSession } from "@/lib/session";

/**
 * Development helper to activate Solo/Agency without Polar.
 * Disabled when ALLOW_DEV_BILLING is not "true".
 */
export async function POST(request: NextRequest) {
  if (process.env.ALLOW_DEV_BILLING !== "true") {
    return NextResponse.json({ error: "Not available." }, { status: 403 });
  }

  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const plan = body.plan === "agency" ? "agency" : "solo";
  const { organisation } = await ensureUserOrganisation(session.user);

  await db
    .update(organisations)
    .set({ plan })
    .where(eq(organisations.id, organisation.id));

  await db.insert(subscriptions).values({
    id: nanoid(),
    orgId: organisation.id,
    provider: "dev",
    providerId: `dev_${nanoid()}`,
    status: "active",
    currentPeriodEnd: new Date(Date.now() + 365 * 24 * 60 * 60 * 1000),
  });

  return NextResponse.json({ ok: true, plan });
}
