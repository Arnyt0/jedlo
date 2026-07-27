"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/layout/Container";
import { cn } from "@/lib/utils";

const NAV = [
  { href: "/statement-generator", label: "Statement" },
  { href: "/checker", label: "Checker" },
  { href: "/guides", label: "Guides" },
  { href: "/pricing", label: "Pricing" },
];

export function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b-[3px] border-ink bg-white/90 backdrop-blur">
      <Container className="flex items-center justify-between gap-4 py-3">
        <Link
          href="/"
          className="font-display text-2xl font-bold tracking-tight text-ink wiggle"
        >
          Access<span className="text-coral">Dossier</span>
          <span className="ml-2 rounded-full bg-sun px-2 py-0.5 text-xs font-extrabold uppercase">
            EAA
          </span>
        </Link>

        <nav aria-label="Primary" className="hidden items-center gap-2 md:flex">
          {NAV.map((item) => {
            const active =
              pathname === item.href || pathname.startsWith(`${item.href}/`);
            return (
              <Link
                key={item.href}
                href={item.href}
                className={cn(
                  "rounded-full px-3 py-2 text-sm font-bold",
                  "focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-ring",
                  active ? "bg-ink text-white" : "text-ink hover:bg-sun"
                )}
                aria-current={active ? "page" : undefined}
              >
                {item.label}
              </Link>
            );
          })}
          <Link
            href="/sign-in"
            className="rounded-full px-3 py-2 text-sm font-bold text-ink hover:bg-mint/40"
          >
            Sign in
          </Link>
          <Link
            href="/statement-generator"
            className="chunky-btn inline-flex items-center justify-center rounded-2xl border-[3px] border-ink bg-coral px-4 py-2 text-sm font-extrabold text-white"
          >
            Make a statement →
          </Link>
        </nav>

        <Button
          variant="sun"
          size="sm"
          className="md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </Button>
      </Container>

      {open ? (
        <div id="mobile-nav" className="border-t-[3px] border-ink bg-white md:hidden">
          <Container className="flex flex-col gap-2 py-4">
            {NAV.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-2xl bg-muted px-4 py-3 text-base font-bold"
                onClick={() => setOpen(false)}
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/sign-in"
              className="rounded-2xl px-4 py-3 text-base font-bold"
              onClick={() => setOpen(false)}
            >
              Sign in
            </Link>
            <Link
              href="/statement-generator"
              className="chunky-btn mt-1 inline-flex items-center justify-center rounded-2xl border-[3px] border-ink bg-coral px-4 py-3 font-extrabold text-white"
              onClick={() => setOpen(false)}
            >
              Make a statement →
            </Link>
          </Container>
        </div>
      ) : null}
    </header>
  );
}
