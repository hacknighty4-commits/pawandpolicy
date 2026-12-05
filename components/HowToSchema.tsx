import type { HowToStep } from "@/lib/howto";

interface HowToSchemaProps {
  name: string;
  description?: string;
  steps: HowToStep[];
}

// Renders HowTo JSON-LD for search engines. Returns null when there are
// no steps. This component only adds structured data; it renders nothing
// visible on the page.
export default function HowToSchema({
  name,
  description,
  steps,
}: HowToSchemaProps) {
  if (steps.length === 0) return null;

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    ...(description ? { description } : {}),
    step: steps.map((step) => ({
      "@type": "HowToStep",
      name: step.name,
      text: step.text,
    })),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
