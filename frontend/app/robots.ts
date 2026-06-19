import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      // Keep the dashboard and admin out of search engine crawls —
      // they require authentication and have no public content.
      disallow: ["/dashboard", "/admin"],
    },
    sitemap: "https://www.medicalsafar.com/sitemap.xml",
  };
}
