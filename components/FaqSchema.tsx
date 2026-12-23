import { stripMarkdownInline } from "@/lib/howto";

export interface FaqItem {
  question: string;
  answer: string;
}

interface FaqSchemaProps {
  faqs: FaqItem[];
}

// Renders FAQ JSON-LD (FAQPage schema) for search engines. Returns null
// when there are no FAQs. The visible FAQ list is rendered by the article
// template; this component only adds the structured data.
export default function FaqSchema({ faqs }: FaqSchemaProps) {
  if (faqs.length === 0) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: stripMarkdownInline(faq.question),
      acceptedAnswer: {
        "@type": "Answer",
        text: stripMarkdownInline(faq.answer),
      },
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
