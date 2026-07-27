import { NextRequest, NextResponse } from "next/server";
import { nanoid } from "nanoid";
import { eq } from "drizzle-orm";
import { db } from "@/db";
import { organisations, subscriptions } from "@/db/schema";
import { validateEvent, WebhookVerificationError } from "@polar-sh/sdk/webhooks";

export async function POST(request: NextRequest) {
  const secret = process.env.POLAR_WEBHOOK_SECRET;
  if (!secret) {
    return NextResponse.json(
      { error: "POLAR_WEBHOOK_SECRET is not configured." },
      { status: 503 }
    );
  }

  const body = await request.text();
  const headers = Object.fromEntries(request.headers.entries());

  let event: {
    type?: string;
    data?: {
      id?: string;
      status?: string;
      currentPeriodEnd?: string | Date;
      metadata?: Record<string, string>;
      product?: { metadata?: Record<string, string> };
    };
  };

  try {
    event = validateEvent(body, headers, secret) as typeof event;
  } catch (error) {
    if (error instanceof WebhookVerificationError) {
      return NextResponse.json({ error: "Invalid signature" }, { status: 403 });
    }
    throw error;
  }

  const type = event.type || "";
  if (
    !type.startsWith("subscription.") &&
    type !== "subscription.created" &&
    type !== "subscription.updated" &&
    type !== "subscription.canceled"
  ) {
    // Still accept Polar subscription.* family
  }

  if (
    type === "subscription.created" ||
    type === "subscription.updated" ||
    type === "subscription.active" ||
    type === "subscription.canceled"
  ) {
    const data = event.data || {};
    const orgId = data.metadata?.orgId;
    const plan = (data.metadata?.plan === "agency" ? "agency" : "solo") as
      | "solo"
      | "agency";
    const providerId = String(data.id || "");
    if (!orgId || !providerId) {
      return NextResponse.json({ ok: true, skipped: true });
    }

    const status =
      type === "subscription.canceled"
        ? "canceled"
        : data.status === "active" || type.includes("active") || type.endsWith("created")
          ? "active"
          : data.status === "past_due"
            ? "past_due"
            : "active";

    const existing = await db.query.subscriptions.findFirst({
      where: eq(subscriptions.providerId, providerId),
    });

    if (existing) {
      await db
        .update(subscriptions)
        .set({
          status,
          currentPeriodEnd: data.currentPeriodEnd
            ? new Date(data.currentPeriodEnd)
            : null,
          updatedAt: new Date(),
        })
        .where(eq(subscriptions.id, existing.id));
    } else {
      await db.insert(subscriptions).values({
        id: nanoid(),
        orgId,
        provider: "polar",
        providerId,
        status,
        currentPeriodEnd: data.currentPeriodEnd
          ? new Date(data.currentPeriodEnd)
          : null,
      });
    }

    if (status === "active") {
      await db
        .update(organisations)
        .set({ plan })
        .where(eq(organisations.id, orgId));
    }
    if (status === "canceled") {
      await db
        .update(organisations)
        .set({ plan: "free" })
        .where(eq(organisations.id, orgId));
    }
  }

  return NextResponse.json({ received: true });
}
