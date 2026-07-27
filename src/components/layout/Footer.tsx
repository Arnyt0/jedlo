import Link from "next/link";
import { Container } from "@/components/layout/Container";

const FOOTER_LINKS = [
  {
    title: "Product",
    links: [
      { href: "/statement-generator", label: "Statement generator" },
      { href: "/checker", label: "Accessibility checker" },
      { href: "/pricing", label: "Pricing" },
      { href: "/why-overlays-dont-work", label: "Why overlays don't work" },
    ],
  },
  {
    title: "Guides",
    links: [
      { href: "/guides", label: "All guides" },
      { href: "/guides/eaa-germany", label: "EAA Germany (BFSG)" },
      { href: "/guides/eaa-slovakia", label: "EAA Slovakia" },
      { href: "/guides/shopify-accessibility", label: "Shopify accessibility" },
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
    <footer className="mt-auto border-t border-border bg-slate-50">
      <Container className="py-12">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <p className="text-lg font-bold">
              Access<span className="text-primary">Dossier</span>
            </p>
            <p className="mt-3 text-sm text-muted-foreground">
              Documentation tools for European Accessibility Act statements and
              EN&nbsp;301&nbsp;549 self-assessment reports. We document
              compliance — we never certify it.
            </p>
          </div>
          {FOOTER_LINKS.map((group) => (
            <div key={group.title}>
              <p className="font-semibold text-foreground">{group.title}</p>
              <ul className="mt-3 space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground underline-offset-2 hover:text-foreground hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-10 border-t border-border pt-6 text-sm text-muted-foreground">
          <p>
            AccessDossier is a documentation product. Outputs are based on your
            own declarations and testing. Automated scanning detects roughly
            25–33% of WCAG issues. Manual testing is required for a complete
            assessment.
          </p>
          <p className="mt-2">
            © {new Date().getFullYear()} AccessDossier. Not legal advice. Not a
            certification.
          </p>
        </div>
      </Container>
    </footer>
  );
}
