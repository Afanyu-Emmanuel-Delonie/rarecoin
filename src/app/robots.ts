import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site-config";

// /vault is the private admin dashboard; everything else is public marketing content.
// AI crawlers get explicit allow rules (not just inherited from "*") so intent to be
// cited by AI answer engines is unambiguous — see GEO notes in /llms.txt.
export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/vault", "/api/"] },
      { userAgent: "GPTBot", allow: "/" },
      { userAgent: "ChatGPT-User", allow: "/" },
      { userAgent: "ClaudeBot", allow: "/" },
      { userAgent: "PerplexityBot", allow: "/" },
      { userAgent: "Google-Extended", allow: "/" },
      { userAgent: "Bingbot", allow: "/" },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
