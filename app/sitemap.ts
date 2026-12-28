import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/site";
import { getAllArticles } from "@/lib/articles";

// Static pages and category hubs. Article URLs are added automatically from
// the MDX files in content/, so the sitemap stays correct as new guides are
// published.
// lastModified is the date the page content last really changed
// (YYYY-MM-DD), updated by hand when a page is edited. It must never
// be the build time: crawlers learn to ignore a lastmod that moves on
// every deploy. Index pages that list articles (home, /auto, /pet,
// /states, /breeds) use the newest article date instead, because
// publishing a guide really does change them.
const STATIC_PAGES: {
  path: string;
  priority: number;
  changeFrequency: "monthly" | "weekly";
  lastModified?: string;
}[] = [
  { path: "", priority: 1, changeFrequency: "monthly" },
  { path: "/about", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-21",
  },
  { path: "/start-here", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-09",
  },
  {
    path: "/share-your-rate",
    priority: 0.7,
    changeFrequency: "monthly",
  lastModified: "2026-12-09",
  },
  { path: "/glossary", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-23",
  },
  {
    path: "/how-we-research",
    priority: 0.8,
    changeFrequency: "monthly",
  lastModified: "2026-12-07",
  },
  {
    path: "/author/alex-pratama",
    priority: 0.8,
    changeFrequency: "monthly",
  lastModified: "2026-12-21",
  },
  { path: "/contact", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-06",
  },
  { path: "/privacy-policy", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-15",
  },
  { path: "/disclaimer", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-05",
  },
  { path: "/terms", priority: 0.8, changeFrequency: "monthly", lastModified: "2026-12-05",
  },
  { path: "/auto", priority: 0.9, changeFrequency: "weekly" },
  { path: "/pet", priority: 0.9, changeFrequency: "weekly" },
  { path: "/tools", priority: 0.9, changeFrequency: "weekly", lastModified: "2026-12-21",
  },
  {
    path: "/tools/car-insurance-cost-estimator",
    priority: 0.8,
    changeFrequency: "monthly",
  lastModified: "2026-12-23",
  },
  {
    path: "/tools/pet-vet-bill-calculator",
    priority: 0.8,
    changeFrequency: "monthly",
  lastModified: "2026-12-23",
  },
  {
    path: "/tools/coverage-needs-calculator",
    priority: 0.8,
    changeFrequency: "monthly",
  lastModified: "2026-12-21",
  },
  {
    path: "/tools/find-your-cheapest-insurance",
    priority: 0.8,
    changeFrequency: "monthly",
  lastModified: "2026-12-23",
  },
  { path: "/states", priority: 0.8, changeFrequency: "weekly" },
  {
    path: "/compare-states",
    priority: 0.7,
    changeFrequency: "monthly",
  lastModified: "2026-12-21",
  },
  {
    path: "/compare",
    priority: 0.8,
    changeFrequency: "monthly",
  lastModified: "2026-12-21",
  },
  { path: "/states/texas", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-20",
  },
  { path: "/states/florida", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-20",
  },
  { path: "/states/ohio", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-20",
  },
  {
    path: "/states/california",
    priority: 0.7,
    changeFrequency: "monthly",
  lastModified: "2026-12-20",
  },
  { path: "/states/pennsylvania", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-29",
  },
  { path: "/breeds", priority: 0.8, changeFrequency: "weekly" },
  {
    path: "/breeds/golden-retriever",
    priority: 0.7,
    changeFrequency: "monthly",
  lastModified: "2026-12-20",
  },
  {
    path: "/breeds/labrador-retriever",
    priority: 0.7,
    changeFrequency: "monthly",
  lastModified: "2026-12-20",
  },
  { path: "/breeds/beagle", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-20",
  },
  { path: "/breeds/maine-coon", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-22",
  },
  { path: "/breeds/cats", priority: 0.7, changeFrequency: "monthly", lastModified: "2026-12-20",
  },
];

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getAllArticles();
  const newestArticle = articles[0]?.lastReviewed || articles[0]?.date;

  const staticUrls: MetadataRoute.Sitemap = STATIC_PAGES.map((page) => ({
    url: `${SITE_URL}${page.path}`,
    lastModified: page.lastModified
      ? new Date(page.lastModified)
      : newestArticle
        ? new Date(newestArticle)
        : undefined,
    changeFrequency: page.changeFrequency,
    priority: page.priority,
  }));

  const articleUrls: MetadataRoute.Sitemap = articles.map(
    (article) => ({
      url: `${SITE_URL}/${article.category}/${article.slug}`,
      lastModified: article.lastReviewed
        ? new Date(article.lastReviewed)
        : undefined,
      changeFrequency: "monthly",
      priority: 0.7,
    }),
  );

  return [...staticUrls, ...articleUrls];
}
