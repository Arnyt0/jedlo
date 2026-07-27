import type { Metadata } from "next";
import { Alert } from "@/components/ui/Alert";

export const metadata: Metadata = {
  title: "Billing",
  robots: { index: false, follow: false },
};

export default function BillingSettingsPage() {
  return (
    <main id="main-content">
      <h1 className="text-3xl font-bold">Billing</h1>
      <p className="mt-2 text-muted-foreground">
        Solo €149/year (1 site) · Agency €399/year (up to 5 sites), billed via
        Polar.
      </p>
      <Alert className="mt-8" variant="info">
        Polar checkout, webhooks, and the customer portal link arrive in the
        billing build step. The
        <code className="mx-1">subscriptions</code> table is ready.
      </Alert>
    </main>
  );
}
