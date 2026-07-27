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
          <p className="inline-flex rounded-full border-[3px] border-ink bg-sun px-3 py-1 text-xs font-extrabold uppercase">
            Passwordless
          </p>
          <h1 className="mega-title mt-4 text-4xl sm:text-5xl">Sign in</h1>
          <p className="mt-2 text-muted-foreground">
            Magic link only. Free tools still don’t need an account.
          </p>
          <div className="chunky-card mt-8 p-6">
            <SignInForm />
          </div>
        </div>
      </Container>
    </main>
  );
}
