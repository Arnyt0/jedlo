import { NextRequest, NextResponse } from "next/server";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { organisations } from "@/db/schema";
import { ensureUserOrganisation } from "@/lib/org";
import { getSession } from "@/lib/session";

export async function PATCH(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { organisation } = await ensureUserOrganisation(session.user);
  const body = await request.json();

  await db
    .update(organisations)
    .set({
      name: String(body.name || organisation.name),
      legalName: String(body.legalName || organisation.legalName),
      country: String(body.country || organisation.country),
      contactEmail: String(body.contactEmail || organisation.contactEmail),
      contactPhone: body.contactPhone || null,
      enforcementBodyUrl: body.enforcementBodyUrl || null,
    })
    .where(eq(organisations.id, organisation.id));

  const updated = await db.query.organisations.findFirst({
    where: eq(organisations.id, organisation.id),
  });

  return NextResponse.json({ organisation: updated });
}
