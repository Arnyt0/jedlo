import type { Metadata } from "next";
import { redirect } from "next/navigation";
import { Container } from "@/components/layout/Container";
import { SignInForm } from "@/components/auth/SignInForm";
import { getSession } from "@/lib/session";
import { Reveal } from "@/components/motion/Reveal";

export const metadata: Metadata = {
  title: "Sign in",
  description: "Sign in to AccessDossier with a magic link.",
  robots: { index: false, follow: false },
};

export default async function SignInPage() {
  const session = await getSession();
  if (session) redirect("/app");

  return (
    <main id="main-content" className="py-20">
      <Container>
        <div className="mx-auto max-w-md">
          <Reveal>
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground">
              Account
            </p>
            <h1 className="display mt-4 text-4xl">Sign in</h1>
            <p className="mt-3 text-sm text-muted-foreground">
              Magic link only. Free tools do not require an account.
            </p>
          </Reveal>
          <div className="soft-card mt-8 p-6">
            <SignInForm />
          </div>
        </div>
      </Container>
    </main>
  );
}
