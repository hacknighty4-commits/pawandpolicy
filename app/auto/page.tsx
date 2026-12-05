import type { Metadata } from "next";
import Link from "next/link";
import AdPlaceholder from "@/components/AdPlaceholder";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getArticleSlugs, getArticleMeta } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Auto Insurance Guides for New Drivers",
  description:
    "Beginner-friendly guides to car insurance costs in the US: full coverage vs liability, state minimums, and what new drivers actually pay by state.",
  alternates: { canonical: "/auto" },
};

export default function AutoHubPage() {
  const articles = getArticleSlugs("auto")
    .map((slug) => getArticleMeta("auto", slug))
    .filter((meta): meta is NonNullable<typeof meta> => meta !== null);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-12">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Auto Insurance" }]}
      />
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Auto Insurance Guides
      </h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">
        Plain-English guides for new drivers: what coverage means, what it
        costs in your state, and how to pay less — without the jargon.
      </p>

      <p className="mt-4 text-sm leading-relaxed text-slate-600">
        <Link
          href="/states"
          className="font-semibold text-brand-navy hover:underline"
        >
          Browse by state
        </Link>{" "}
        — Texas, Florida, Ohio, and California.
      </p>

      <AdPlaceholder slot="header" className="mt-8" />

      {articles.length === 0 ? (
        <p className="mt-8 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm leading-relaxed text-slate-600">
          Our auto insurance guides are being written right now. The first
          batch covers the basics — how to get insurance for the first time,
          what liability means, and what a 19-year-old pays in Ohio, Texas,
          Florida, and California. Check back soon.
        </p>
      ) : (
        <ul className="mt-8 space-y-4">
          {articles.map((article) => (
            <li
              key={article.slug}
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <Link
                href={`/auto/${article.slug}`}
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
        age, state, car, and driving history.
      </aside>
    </div>
  );
}
