import { AUTHOR_PERSON_JSON_LD } from "@/lib/author";

// Renders Person JSON-LD (author schema) for search engines. Rendered on
// every article via ArticleLayout, so all 15 guides carry the same named
// author instead of a generic team byline.
export default function AuthorSchema() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(AUTHOR_PERSON_JSON_LD),
      }}
    />
  );
}
