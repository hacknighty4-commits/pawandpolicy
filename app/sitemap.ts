import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getAllArticles } from "@/lib/articles";

// Static pages and category hubs. Article URLs are added automatically from
// the MDX files in content/, so the sitemap stays correct as new guides are
// published.
const STATIC_PAGES: {
  path: string;
  priority: number;
  changeFrequency: "monthly" | "weekly";
}[] = [
  { path: "", priority: 1, changeFrequency: "monthly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly" },
  { path: "/start-here", priority: 0.8, changeFrequency: "monthly" },
  {
    path: "/share-your-rate",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  { path: "/glossary", priority: 0.8, changeFrequency: "monthly" },
  {
    path: "/how-we-research",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/author/alex-pratama",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly" },
  { path: "/privacy-policy", priority: 0.8, changeFrequency: "monthly" },
  { path: "/disclaimer", priority: 0.8, changeFrequency: "monthly" },
  { path: "/terms", priority: 0.8, changeFrequency: "monthly" },
  { path: "/auto", priority: 0.9, changeFrequency: "weekly" },
  { path: "/pet", priority: 0.9, changeFrequency: "weekly" },
  { path: "/tools", priority: 0.9, changeFrequency: "weekly" },
  {
    path: "/tools/car-insurance-cost-estimator",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/tools/pet-vet-bill-calculator",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/tools/coverage-needs-calculator",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  {
    path: "/tools/find-your-cheapest-insurance",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  { path: "/states", priority: 0.8, changeFrequency: "weekly" },
  {
    path: "/compare-states",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  {
    path: "/compare",
    priority: 0.8,
    changeFrequency: "monthly",
  },
  { path: "/states/texas", priority: 0.7, changeFrequency: "monthly" },
  { path: "/states/florida", priority: 0.7, changeFrequency: "monthly" },
  { path: "/states/ohio", priority: 0.7, changeFrequency: "monthly" },
  {
    path: "/states/california",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  { path: "/breeds", priority: 0.8, changeFrequency: "weekly" },
  {
    path: "/breeds/golden-retriever",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  {
    path: "/breeds/labrador-retriever",
    priority: 0.7,
    changeFrequency: "monthly",
  },
  { path: "/breeds/beagle", priority: 0.7, changeFrequency: "monthly" },
  { path: "/breeds/maine-coon", priority: 0.7, changeFrequency: "monthly" },
  { path: "/breeds/cats", priority: 0.7, changeFrequency: "monthly" },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();

  const staticUrls: MetadataRoute.Sitemap = STATIC_PAGES.map((page) => ({
    url: `${SITE_URL}${page.path}`,
    lastModified: now,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  const articleUrls: MetadataRoute.Sitemap = getAllArticles().map(
    (article) => ({
      url: `${SITE_URL}/${article.category}/${article.slug}`,
      lastModified: article.lastReviewed
        ? new Date(article.lastReviewed)
        : now,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  return [...staticUrls, ...articleUrls];
}
