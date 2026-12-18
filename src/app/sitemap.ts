import type { MetadataRoute } from "next";
import { getAllPosts } from "@/lib/blog";

// TODO: Set NEXT_PUBLIC_SITE_URL in production environment variables
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://nodnul.tech").replace(
  /\/$/,
  ""
);

const STATIC_ROUTES = [
  "",
  "/products",
  "/products/crams",
  "/products/reache",
  "/services",
  "/services/websites",
  "/services/mobile-apps",
  "/services/automation",
  "/about",
  "/contact",
  "/blog",
  "/privacy",
  "/terms",
];

export default function sitemap(): MetadataRoute.Sitemap {
  const staticEntries: MetadataRoute.Sitemap = STATIC_ROUTES.map((route) => ({
    url: `${siteUrl}${route || "/"}`,
    changeFrequency: route === "" || route === "/blog" ? "weekly" : "monthly",
    priority: route === "" ? 1 : 0.7,
  }));

  const postEntries: MetadataRoute.Sitemap = getAllPosts().map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: post.date ? new Date(post.date) : undefined,
    changeFrequency: "monthly",
    priority: 0.6,
  }));

  return [...staticEntries, ...postEntries];
}
