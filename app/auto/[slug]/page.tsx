import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MDXRemote } from "next-mdx-remote";
import { serialize } from "next-mdx-remote/serialize";
import remarkGfm from "remark-gfm";
import ArticleLayout from "@/components/ArticleLayout";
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
    openGraph: {
      type: "article",
      title: meta.title,
      description: meta.description,
    },
  };
}

export default async function AutoArticlePage({ params }: PageProps) {
  const { slug } = await params;
  const article = getArticleContent("auto", slug);
  if (!article) notFound();

  const mdxSource = await serialize(article.content, {
    mdxOptions: { remarkPlugins: [remarkGfm] },
  });

  const related = getAllArticles()
    .filter((item) => item.category === "auto" && item.slug !== slug)
    .slice(0, 3);

  return (
    <ArticleLayout meta={article.meta} related={related}>
      <MDXRemote {...mdxSource} />
    </ArticleLayout>
  );
}
