import type { Metadata } from "next";
import { OrganisationForm } from "@/components/org/OrganisationForm";
import { ensureUserOrganisation } from "@/lib/org";
import { requireSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Organisation settings",
  robots: { index: false, follow: false },
};

export default async function OrganisationSettingsPage() {
  const session = await requireSession();
  const { organisation } = await ensureUserOrganisation(session.user);

  return (
    <main id="main-content">
      <h1 className="text-3xl font-bold">Organisation</h1>
      <p className="mt-2 text-muted-foreground">
        Legal name, country, enforcement body, and contact details used on
        hosted statements and reports.
      </p>
      <div className="mt-8">
        <OrganisationForm
          initial={{
            name: organisation.name,
            legalName: organisation.legalName,
            country: organisation.country,
            contactEmail: organisation.contactEmail,
            contactPhone: organisation.contactPhone || "",
            enforcementBodyUrl: organisation.enforcementBodyUrl || "",
          }}
        />
      </div>
    </main>
  );
}
