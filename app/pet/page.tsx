import type { Metadata } from "next";
import Link from "next/link";
import AdPlaceholder from "@/components/AdPlaceholder";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getArticleSlugs, getArticleMeta } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Pet Insurance Guides for New Owners",
  description:
    "Beginner-friendly guides to pet insurance costs in the US: monthly prices by breed, accident-only vs full coverage, and whether insurance is worth it for a puppy.",
  alternates: { canonical: "/pet" },
};

export default function PetHubPage() {
  const articles = getArticleSlugs("pet")
    .map((slug) => getArticleMeta("pet", slug))
    .filter((meta): meta is NonNullable<typeof meta> => meta !== null);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-12">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Pet Insurance" }]}
      />
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Pet Insurance Guides
      </h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">
        Plain-English guides for new pet owners: what pet insurance costs by
        breed, what it covers, and when it is actually worth it.
      </p>

      <p className="mt-4 text-sm leading-relaxed text-slate-600">
        <Link
          href="/breeds"
          className="font-semibold text-brand-navy hover:underline"
        >
          Browse by breed
        </Link>{" "}
        — Golden Retrievers and cats.
      </p>

      <AdPlaceholder slot="header" className="mt-8" />

      {articles.length === 0 ? (
        <p className="mt-8 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm leading-relaxed text-slate-600">
          Our pet insurance guides are being written right now. The first
          batch covers costs for Golden Retrievers, Labradors, French
          Bulldogs, and cats — plus whether insurance is worth it for a new
          puppy. Check back soon.
        </p>
      ) : (
        <ul className="mt-8 space-y-4">
          {articles.map((article) => (
            <li
              key={article.slug}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <Link
                href={`/pet/${article.slug}`}
                className="text-lg font-bold text-brand-navy hover:underline"
              >
                {article.title}
              </Link>
              {article.description && (
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  {article.description}
                </p>
              )}
              {article.date && (
                <p className="mt-2 text-xs text-slate-500">
                  Published {article.date}
                </p>
              )}
            </li>
          ))}
        </ul>
      )}

      <aside className="mt-10 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
        <strong>Remember:</strong> prices on this site are average estimates
        from public sources, not quotes. Your real premium depends on your
        pet&apos;s breed, age, and health history.
      </aside>
    </div>
  );
}
