import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact AccessDossier about EAA documentation plans and free tools.",
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
