import type { MetadataRoute } from "next";

// TODO: Set NEXT_PUBLIC_SITE_URL in production environment variables
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://nodnul.tech").replace(
  /\/$/,
  ""
);

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/"],
      },
    ],
    sitemap: `${siteUrl}/sitemap.xml`,
  };
}
