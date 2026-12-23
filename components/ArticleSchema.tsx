import { AUTHOR_ID, AUTHOR_URL } from "@/lib/author";
import { ORGANIZATION_ID, SITE_URL } from "@/lib/site";
import type { ArticleMeta } from "@/lib/articles";

// Renders Article JSON-LD (headline, author, published/updated dates,
// publisher) for search engines. The site already carried Person, FAQ,
// Breadcrumb and HowTo schema, but no Article schema, so Google had no
// machine-readable published/updated date for our guides. Big comparison
// sites all carry it; this closes that gap at zero cost.
export default function ArticleSchema({ meta }: { meta: ArticleMeta }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: meta.title,
    description: meta.description,
    author: {
      "@type": "Person",
      "@id": AUTHOR_ID,
      name: meta.author,
      url: AUTHOR_URL,
    },
    publisher: {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: "Paw & Policy",
      url: SITE_URL,
      logo: `${SITE_URL}/icon.svg`,
    },
    datePublished: meta.date,
    dateModified: meta.lastReviewed || meta.date,
    mainEntityOfPage: `${SITE_URL}/${meta.category}/${meta.slug}`,
    ...(meta.image ? { image: `${SITE_URL}${meta.image}` } : {}),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
