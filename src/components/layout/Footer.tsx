import Link from "next/link";
import { Container } from "@/components/layout/Container";

const FOOTER_LINKS = [
  {
    title: "Play with it",
    links: [
      { href: "/statement-generator", label: "Statement generator" },
      { href: "/checker", label: "Accessibility checker" },
      { href: "/pricing", label: "Pricing" },
      { href: "/why-overlays-dont-work", label: "No overlays, ever" },
    ],
  },
  {
    title: "Learn fast",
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
    <footer className="mt-auto border-t-[3px] border-ink bg-ink text-white">
      <Container className="py-14">
        <div className="grid gap-10 md:grid-cols-4">
          <div>
            <p className="font-display text-3xl font-bold">
              Access<span className="text-coral">Dossier</span>
            </p>
            <p className="mt-4 text-sm text-white/80">
              The entertainingly honest toolkit for European Accessibility Act
              paperwork. We document. We never certify. We never sell overlays.
            </p>
          </div>
          {FOOTER_LINKS.map((group) => (
            <div key={group.title}>
              <p className="font-display text-lg font-bold text-sun">{group.title}</p>
              <ul className="mt-3 space-y-2">
                {group.links.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/80 underline-offset-2 hover:text-white hover:underline"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-12 border-t border-white/20 pt-6 text-sm text-white/70">
          <p>
            Automated scanning catches roughly 25–33% of WCAG issues. Manual
            testing is required for a complete assessment. Outputs are
            self-declared documentation — not legal advice, not a certificate.
          </p>
          <p className="mt-2">© {new Date().getFullYear()} AccessDossier</p>
        </div>
      </Container>
    </footer>
  );
}
