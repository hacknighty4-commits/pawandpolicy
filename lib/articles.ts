import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import { AUTHOR_NAME } from "@/lib/author";

export type ArticleCategory = "auto" | "pet";

export interface FaqItem {
  question: string;
  answer: string;
}

export interface ArticleMeta {
  slug: string;
  category: ArticleCategory;
  title: string;
  description: string;
  /** First published date, YYYY-MM-DD. */
  date: string;
  /** Last reviewed date, YYYY-MM-DD. */
  lastReviewed: string;
  author: string;
  /** Hero image path, e.g. "/images/texas-19-year-old.jpg". */
  image?: string;
  /** Alt text for the hero image. */
  imageAlt?: string;
  /**
   * Profile used for the prices on this page (age, state, breed, coverage,
   * source). Shown in a "Profile used for the prices" box under the byline.
   * Only set on pages that actually carry prices; explainers omit it.
   * Never invent a profile: write only what the article's sources state.
   */
  priceProfile?: string;
  faq: FaqItem[];
}

const CONTENT_DIR = path.join(process.cwd(), "content");

function readDirSafe(dir: string): string[] {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir).filter((f) => f.endsWith(".mdx"));
}

function toDateString(value: unknown, fallback = ""): string {
  if (value instanceof Date) return value.toISOString().slice(0, 10);
  if (typeof value === "string") return value;
  return fallback;
}

interface ParsedArticle {
  data: Record<string, unknown>;
  content: string;
}

function readArticleFile(
  category: ArticleCategory,
  slug: string,
): ParsedArticle | null {
  const filePath = path.join(CONTENT_DIR, category, `${slug}.mdx`);
  if (!fs.existsSync(filePath)) return null;
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  return { data: data as Record<string, unknown>, content };
}

function toMeta(
  category: ArticleCategory,
  slug: string,
  data: Record<string, unknown>,
): ArticleMeta {
  const date = toDateString(data.date);
  return {
    slug,
    category,
    title: typeof data.title === "string" ? data.title : slug,
    description:
      typeof data.description === "string" ? data.description : "",
    date,
    lastReviewed: toDateString(data.lastReviewed, date),
    // Divisi Konten must set a real named author in frontmatter before
    // publishing. Never publish with a generic "Admin" author.
    author:
      typeof data.author === "string" ? data.author : AUTHOR_NAME,
    image: typeof data.image === "string" ? data.image : undefined,
    imageAlt: typeof data.imageAlt === "string" ? data.imageAlt : undefined,
    priceProfile:
      typeof data.priceProfile === "string" ? data.priceProfile : undefined,
    faq: Array.isArray(data.faq)
      ? (data.faq as FaqItem[]).filter(
          (f) =>
            f &&
            typeof f.question === "string" &&
            typeof f.answer === "string",
        )
      : [],
  };
}

export function getArticleSlugs(category: ArticleCategory): string[] {
  return readDirSafe(path.join(CONTENT_DIR, category)).map((f) =>
    f.replace(/\.mdx$/, ""),
  );
}

export function getArticleMeta(
  category: ArticleCategory,
  slug: string,
): ArticleMeta | null {
  const parsed = readArticleFile(category, slug);
  if (!parsed) return null;
  return toMeta(category, slug, parsed.data);
}

/** Reads an article file and returns its frontmatter plus raw MDX body. */
export function getArticleContent(
  category: ArticleCategory,
  slug: string,
): { meta: ArticleMeta; content: string } | null {
  const parsed = readArticleFile(category, slug);
  if (!parsed) return null;
  return {
    meta: toMeta(category, slug, parsed.data),
    content: parsed.content,
  };
}

export function getAllArticles(): ArticleMeta[] {
  const categories: ArticleCategory[] = ["auto", "pet"];
  const all: ArticleMeta[] = [];
  for (const category of categories) {
    for (const slug of getArticleSlugs(category)) {
      const meta = getArticleMeta(category, slug);
      if (meta) all.push(meta);
    }
  }
  return all.sort((a, b) => b.date.localeCompare(a.date));
}
