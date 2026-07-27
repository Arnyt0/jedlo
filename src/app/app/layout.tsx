import Link from "next/link";
import { ReactNode } from "react";
import { Container } from "@/components/layout/Container";
import { requireSession } from "@/lib/session";
import { SignOutButton } from "@/components/auth/SignOutButton";

const NAV = [
  { href: "/app", label: "Dashboard" },
  { href: "/app/settings/organisation", label: "Organisation" },
  { href: "/app/settings/billing", label: "Billing" },
];

export default async function AppLayout({ children }: { children: ReactNode }) {
  const session = await requireSession();

  return (
    <div className="min-h-[70vh] bg-slate-50">
      <div className="border-b border-border bg-white">
        <Container className="flex flex-wrap items-center justify-between gap-4 py-4">
          <div>
            <p className="text-sm font-semibold uppercase tracking-wide text-primary">
              App
            </p>
            <p className="text-sm text-muted-foreground">
              Signed in as {session.user.email}
            </p>
          </div>
          <nav aria-label="App" className="flex flex-wrap items-center gap-2">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-lg px-3 py-2 text-sm font-semibold text-foreground hover:bg-muted"
              >
                {item.label}
              </Link>
            ))}
            <SignOutButton />
          </nav>
        </Container>
      </div>
      <Container className="py-10">{children}</Container>
    </div>
  );
}
