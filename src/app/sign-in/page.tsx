import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { SignInForm } from "@/components/auth/SignInForm";
import { getSession } from "@/lib/session";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to AccessDossier with a magic link. No passwords.",
  robots: { index: false, follow: false },
};

export default async function SignInPage() {
  const session = await getSession();
  if (session) redirect("/app");

  return (
    <main id="main-content" className="py-12">
      <Container>
        <div className="mx-auto max-w-md">
          <h1 className="text-3xl font-bold tracking-tight">Sign in</h1>
          <p className="mt-2 text-muted-foreground">
            Access your sites, hosted statements, crawls, and conformance
            reports. Documentation tools — not certification.
          </p>
          <div className="mt-8 rounded-2xl border border-border bg-white p-6 shadow-sm">
            <SignInForm />
          </div>
        </div>
      </Container>
    </main>
  );
}
