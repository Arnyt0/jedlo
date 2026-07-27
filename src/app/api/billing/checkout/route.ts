import { NextRequest, NextResponse } from "next/server";
import { getPolar, POLAR_PRODUCTS } from "@/lib/polar";
import { ensureUserOrganisation } from "@/lib/org";
import { getSession } from "@/lib/session";

export async function POST(request: NextRequest) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const body = await request.json();
  const plan = body.plan === "agency" ? "agency" : "solo";
  const productId = POLAR_PRODUCTS[plan];
  const polar = getPolar();
  const { organisation } = await ensureUserOrganisation(session.user);

  if (!polar || !productId) {
    return NextResponse.json(
      {
        error:
          "Polar is not configured. Set POLAR_ACCESS_TOKEN and product IDs, or use the local billing activate endpoint in development.",
        configured: false,
      },
      { status: 503 }
    );
  }

  const successUrl =
    process.env.POLAR_SUCCESS_URL ||
    `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/app/settings/billing?checkout=success`;

  const checkout = await polar.checkouts.create({
    products: [productId],
    successUrl,
    customerEmail: session.user.email,
    metadata: {
      orgId: organisation.id,
      plan,
      userId: session.user.id,
    },
  });

  return NextResponse.json({ url: checkout.url });
}
