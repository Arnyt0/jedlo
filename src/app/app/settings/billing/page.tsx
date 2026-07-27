import type { Metadata } from "next";
import { Alert } from "@/components/ui/Alert";
import { BillingActions } from "@/components/billing/BillingActions";
import { ensureUserOrganisation, resolveEffectivePlan } from "@/lib/org";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Billing",
  robots: { index: false, follow: false },
};

export default async function BillingSettingsPage() {
  const session = await requireSession();
  const { organisation } = await ensureUserOrganisation(session.user);
  const plan = await resolveEffectivePlan(organisation);

  return (
    <main id="main-content">
      <h1 className="text-3xl font-bold">Billing</h1>
      <p className="mt-2 text-muted-foreground">
        Solo €149/year (1 site) · Agency €399/year (up to 5 sites). Polar is the
        merchant of record and handles EU VAT when configured.
      </p>
      <Alert className="mt-6" variant="info">
        Free generator and free single-URL checker are never gated. Site limits
        and paid features are enforced server-side.
      </Alert>
      <div className="mt-8 rounded-2xl border border-border bg-white p-6 shadow-sm">
        <BillingActions
          plan={plan}
          allowDevBilling={process.env.ALLOW_DEV_BILLING === "true"}
        />
      </div>
    </main>
  );
}
