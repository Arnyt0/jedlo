import { nanoid } from "nanoid";
import { and, desc, eq, sql } from "drizzle-orm";
import { db } from "@/db";
import { memberships, organisations, sites, subscriptions } from "@/db/schema";

export async function ensureUserOrganisation(user: {
  id: string;
  email: string;
  name?: string | null;
}) {
  const existing = await db.query.memberships.findFirst({
    where: eq(memberships.userId, user.id),
    with: { organisation: true },
  });
  if (existing?.organisation) {
    return {
      membership: existing,
      organisation: existing.organisation,
    };
  }

  const orgId = nanoid();
  const membershipId = nanoid();
  const orgName =
    user.name?.trim() || user.email.split("@")[0] || "My organisation";

  await db.insert(organisations).values({
    id: orgId,
    name: orgName,
    legalName: orgName,
    country: "DE",
    contactEmail: user.email,
    plan: "free",
  });

  await db.insert(memberships).values({
    id: membershipId,
    userId: user.id,
    orgId,
    role: "owner",
  });

  const organisation = (await db.query.organisations.findFirst({
    where: eq(organisations.id, orgId),
  }))!;

  return {
    membership: {
      id: membershipId,
      userId: user.id,
      orgId,
      role: "owner" as const,
      organisation,
    },
    organisation,
  };
}

export async function getOrganisationForUser(userId: string) {
  return db.query.memberships.findFirst({
    where: eq(memberships.userId, userId),
    with: { organisation: true },
  });
}

export async function listSitesForUser(userId: string) {
  const membership = await getOrganisationForUser(userId);
  if (!membership) return [];
  return db.query.sites.findMany({
    where: eq(sites.orgId, membership.orgId),
    orderBy: [desc(sites.createdAt)],
  });
}

export async function getSiteForUser(userId: string, siteId: string) {
  const membership = await getOrganisationForUser(userId);
  if (!membership) return null;
  const site = await db.query.sites.findFirst({
    where: and(eq(sites.id, siteId), eq(sites.orgId, membership.orgId)),
  });
  if (!site) return null;
  return { site, membership, organisation: membership.organisation };
}

export async function countSitesForOrg(orgId: string) {
  const rows = await db
    .select({ count: sql<number>`count(*)::int` })
    .from(sites)
    .where(eq(sites.orgId, orgId));
  return rows[0]?.count ?? 0;
}

export function siteLimitForPlan(plan: "free" | "solo" | "agency") {
  if (plan === "agency") return 5;
  if (plan === "solo") return 1;
  return 0;
}

export async function resolveEffectivePlan(org: {
  id: string;
  plan: "free" | "solo" | "agency";
}): Promise<"free" | "solo" | "agency"> {
  if (org.plan === "solo" || org.plan === "agency") return org.plan;
  const sub = await db.query.subscriptions.findFirst({
    where: and(
      eq(subscriptions.orgId, org.id),
      eq(subscriptions.status, "active")
    ),
  });
  return sub ? "solo" : "free";
}

export async function canUsePaidFeatures(org: {
  id: string;
  plan: "free" | "solo" | "agency";
}) {
  const plan = await resolveEffectivePlan(org);
  return plan !== "free";
}
