import type { Metadata } from "next";
import Link from "next/link";
import { NewSiteForm } from "@/components/sites/NewSiteForm";
import {
  ensureUserOrganisation,
  resolveEffectivePlan,
  siteLimitForPlan,
} from "@/lib/org";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Add a site",
  robots: { index: false, follow: false },
};

export default async function NewSitePage() {
  const session = await requireSession();
  const { organisation } = await ensureUserOrganisation(session.user);
  const plan = await resolveEffectivePlan(organisation);
  const canAdd = siteLimitForPlan(plan) > 0;

  return (
    <main id="main-content">
      <h1 className="text-3xl font-bold">Add a site</h1>
      <p className="mt-2 text-muted-foreground">
        Managed sites unlock crawls, hosted statements, and conformance PDFs.
      </p>
      <div className="mt-8">
        <NewSiteForm canAdd={canAdd} />
      </div>
      <p className="mt-6">
        <Link href="/app" className="font-semibold text-primary underline">
          ← Back to dashboard
        </Link>
      </p>
    </main>
  );
}
