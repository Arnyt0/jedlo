import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { SkipLink } from "@/components/layout/SkipLink";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://accessdossier.eu";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "AccessDossier — EAA Accessibility Statement & documentation",
    template: "%s · AccessDossier",
  },
  description:
    "Free Accessibility Statement generator and EAA documentation tools for EU businesses. We document compliance — we never certify it.",
  openGraph: {
    type: "website",
    locale: "en_GB",
    siteName: "AccessDossier",
    title: "AccessDossier — EAA Accessibility Statement & documentation",
    description:
      "Produce your own Accessibility Statement and EN 301 549 self-assessment documentation for the European Accessibility Act.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex min-h-screen flex-col antialiased`}
      >
        <SkipLink />
        <Header />
        <div className="flex-1">{children}</div>
        <Footer />
      </body>
    </html>
  );
}
