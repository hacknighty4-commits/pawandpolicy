import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";

// AI search/citation crawlers and training crawlers are allowed on
// purpose: this site wants its sourced price guides found and cited by
// AI answers. Naming them explicitly (instead of relying on the "*"
// rule) keeps that decision visible and prevents a future blanket rule
// from silently blocking citation.
const AI_BOTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "GPTBot",
  "Claude-SearchBot",
  "Claude-User",
  "ClaudeBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "CCBot",
  "Applebot-Extended",
  "Meta-ExternalAgent",
  "Amazonbot",
  "cohere-ai",
  "YouBot",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      {
        userAgent: "*",
        allow: "/",
        disallow: ["/api/", "/_next/"],
      },
      ...AI_BOTS.map((userAgent) => ({
        userAgent,
        allow: "/",
        disallow: ["/api/", "/_next/"],
      })),
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
