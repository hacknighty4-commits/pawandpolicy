import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import ArticleLayout from "@/components/ArticleLayout";
import CalculatorCard from "@/components/CalculatorCard";
import CostChart from "@/components/CostChart";
import { SITE_URL } from "@/lib/site";
import { extractHowToSteps } from "@/lib/howto";
import { AUTHOR_NAME, AUTHOR_URL } from "@/lib/author";
import {
  getAllArticles,
  getArticleContent,
  getArticleMeta,
  getArticleSlugs,
} from "@/lib/articles";

type PageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getArticleSlugs("auto").map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const meta = getArticleMeta("auto", slug);
  if (!meta) {
    return { title: "Guide not found" };
  }
  return {
    title: meta.title,
    description: meta.description,
    authors: [{ name: AUTHOR_NAME, url: AUTHOR_URL }],
    alternates: { canonical: `/auto/${slug}` },
    openGraph: {
      type: "article",
      title: meta.title,
      description: meta.description,
      authors: [AUTHOR_NAME],
      ...(meta.image
        ? {
            images: [
              {
                url: `${SITE_URL}${meta.image}`,
                alt: meta.imageAlt ?? meta.title,
              },
            ],
          }
        : {}),
    },
  };
}

export default async function AutoArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleContent("auto", slug);
  if (!article) notFound();

  const related = getAllArticles()
    .filter((item) => item.category === "auto" && item.slug !== slug)
    .slice(0, 3);

  const howTo = extractHowToSteps(article.content);

  return (
    <ArticleLayout meta={article.meta} related={related} howTo={howTo}>
      <MDXRemote
        source={article.content}
        components={{ CostChart, CalculatorCard }}
        options={{ mdxOptions: { remarkPlugins: [remarkGfm] } }}
      />
    </ArticleLayout>
  );
}
