import Link from "next/link";
import { Container } from "@/components/layout/Container";

const FOOTER_LINKS = [
  {
    title: "Product",
    links: [
      { href: "/statement-generator", label: "Statement generator" },
      { href: "/checker", label: "Checker" },
      { href: "/pricing", label: "Pricing" },
      { href: "/why-overlays-dont-work", label: "Why overlays fail" },
    ],
  },
  {
    title: "Guides",
    links: [
      { href: "/guides", label: "All guides" },
      { href: "/guides/eaa-germany", label: "Germany / BFSG" },
      { href: "/guides/eaa-slovakia", label: "Slovakia" },
      { href: "/guides/shopify-accessibility", label: "Shopify" },
    ],
  },
  {
    title: "Company",
    links: [
      { href: "/about", label: "About" },
      { href: "/contact", label: "Contact" },
      { href: "/privacy", label: "Privacy" },
      { href: "/terms", label: "Terms" },
      { href: "/dpa", label: "DPA" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="mt-auto border-t border-border">
      <Container className="py-16">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <p className="text-sm font-semibold tracking-tight">AccessDossier</p>
            <p className="mt-4 max-w-xs text-sm text-muted-foreground">
              Documentation tools for the European Accessibility Act. We help
              you declare and evidence — we never certify.
            </p>
          </div>
          {FOOTER_LINKS.map((group) => (
            <div key={group.title}>
              <p className="text-xs font-medium uppercase tracking-[0.16em] text-muted-foreground">
                {group.title}
              </p>
              <ul className="mt-4 space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="link-underline text-sm text-muted-foreground hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-14 border-t border-border pt-6 text-xs text-muted-foreground">
          <p>
            Automated scanning detects roughly 25–33% of WCAG issues. Manual
            testing is required for a complete assessment.
          </p>
          <p className="mt-2">© {new Date().getFullYear()} AccessDossier</p>
        </div>
      </Container>
    </footer>
  );
}
