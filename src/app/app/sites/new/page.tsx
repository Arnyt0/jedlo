import type { Metadata } from "next";
import Link from "next/link";
import { Alert } from "@/components/ui/Alert";

export const metadata: Metadata = {
  title: "Add a site",
  robots: { index: false, follow: false },
};

export default function NewSitePage() {
  return (
    <main id="main-content">
      <h1 className="text-3xl font-bold">Add a site</h1>
      <Alert className="mt-8" variant="info">
        Sites CRUD is the next feature step. The
        <code className="mx-1">sites</code> table already exists in Postgres.
      </Alert>
      <p className="mt-6">
        <Link href="/app" className="font-semibold text-primary underline">
          ← Back to dashboard
        </Link>
      </p>
    </main>
  );
}
