import type { Metadata } from "next";
import { Alert } from "@/components/ui/Alert";

export const metadata: Metadata = {
  title: "Organisation settings",
  robots: { index: false, follow: false },
};

export default function OrganisationSettingsPage() {
  return (
    <main id="main-content">
      <h1 className="text-3xl font-bold">Organisation</h1>
      <p className="mt-2 text-muted-foreground">
        Legal name, country, enforcement body, and branding for hosted
        statements and PDFs.
      </p>
      <Alert className="mt-8" variant="info">
        Organisation CRUD ships with the Sites dashboard step. Schema tables
        <code className="mx-1">organisations</code> and
        <code className="mx-1">memberships</code> are already migrated.
      </Alert>
    </main>
  );
}
