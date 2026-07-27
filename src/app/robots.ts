import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://accessdossier.eu";
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/app/", "/api/", "/internal/", "/sign-in"],
    },
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
