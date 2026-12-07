import type { ReactNode } from "react";
import Link from "next/link";
import type { ArticleMeta } from "@/lib/articles";
import AdPlaceholder from "@/components/AdPlaceholder";
import ArticleSchema from "@/components/ArticleSchema";
import AuthorBox from "@/components/AuthorBox";
import AuthorSchema from "@/components/AuthorSchema";
import Breadcrumbs from "@/components/Breadcrumbs";
import type { HowToStep } from "@/lib/howto";
import FaqSchema from "@/components/FaqSchema";
import FaqAccordion from "@/components/FaqAccordion";
import HowToSchema from "@/components/HowToSchema";
import StickyCta from "@/components/StickyCta";
import TableScrollShadows from "@/components/TableScrollShadows";

interface ArticleLayoutProps {
  meta: ArticleMeta;
  related: ArticleMeta[];
  howTo?: HowToStep[];
  children: ReactNode;
}

const CATEGORY_LABELS: Record<ArticleMeta["category"], string> = {
  auto: "Auto Insurance",
  pet: "Pet Insurance",
};

export default function ArticleLayout({
  meta,
  related,
  howTo,
  children,
}: ArticleLayoutProps) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:py-10">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          {
            label: CATEGORY_LABELS[meta.category],
            href: `/${meta.category}`,
          },
          { label: meta.title },
        ]}
      />

      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_300px]">
        {/* min-w-0 on both grid children: without it, a wide .prose table
          * forces the single-column track to the table's intrinsic width
          * (~389px), so the whole page scrolled sideways on phones and
          * the table never scrolled internally. */}
        <article className="min-w-0">
          <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-4xl">
            {meta.title}
          </h1>
          {meta.description && (
            <p className="mt-4 text-lg leading-relaxed text-slate-600">
              {meta.description}
            </p>
          )}
          <p className="mt-4 text-sm text-slate-500">
            By{" "}
            <Link
              href="/author/alex-pratama"
              className="font-medium text-teal-700 hover:underline"
            >
              {meta.author}
            </Link>
            {meta.date && <> · Published {meta.date}</>}
            {meta.lastReviewed && <> · Last reviewed {meta.lastReviewed}</>}
            {" · "}
            <Link
              href="/how-we-research"
              className="font-medium text-teal-700 hover:underline"
            >
              How we research
            </Link>
          </p>
          <AuthorSchema />
          <ArticleSchema meta={meta} />

          {meta.priceProfile && (
            <aside
              aria-label="Profile used for the prices on this page"
              className="mt-4 rounded-lg border border-slate-200 bg-slate-50 p-4 text-sm leading-relaxed text-slate-600"
            >
              <strong className="text-slate-900">
                Profile used for the prices on this page:
              </strong>{" "}
              {meta.priceProfile}{" "}
              <Link
                href="/how-we-research"
                className="font-medium text-teal-700 hover:underline"
              >
                How we research →
              </Link>
            </aside>
          )}

          {meta.image && (
            <figure className="mt-6">
              <img
                src={meta.image}
                alt={meta.imageAlt ?? meta.title}
                className="h-auto w-full rounded-xl object-cover"
                // Hero is above the fold (LCP image): load eagerly, not lazy.
                // Lazy-loading it delayed the first paint of the hero on
                // some articles (seen 2026-12-05 on the full-coverage 19yo
                // article, whose SVG is only 3,429 bytes).
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
            </figure>
          )}

          <AdPlaceholder slot="in-article" className="mt-6" />

          <TableScrollShadows />

          <div className="prose prose-slate mt-8 max-w-none prose-headings:font-bold prose-headings:text-slate-900 prose-a:text-teal-700 prose-a:no-underline hover:prose-a:underline prose-table:text-sm">
            {children}
          </div>

          {meta.faq.length > 0 && (
            <section aria-label="Frequently asked questions" className="mt-10">
              <h2 className="text-2xl font-bold text-slate-900">
                Frequently Asked Questions
              </h2>
              <FaqAccordion faqs={meta.faq} idPrefix="article-faq" />
              <FaqSchema faqs={meta.faq} />
            </section>
          )}

          <HowToSchema
            name={meta.title}
            description={meta.description}
            steps={howTo ?? []}
          />

          <aside
            aria-label="Disclaimer"
            className="mt-10 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900"
          >
            <strong>Disclaimer:</strong> We are not an insurance agent,
            broker, or company. All prices on this page are average estimates
            from public sources, not quotes. Your actual price depends on
            your age, state, vehicle or pet, and driving or claims history.
            Always compare real quotes before you buy.
          </aside>

          <AuthorBox
            author={meta.author}
            lastReviewed={meta.lastReviewed}
          />

          <section
            aria-label="What to do next"
            className="mt-10 rounded-xl border border-teal-200 bg-teal-50 p-5"
          >
            <h2 className="text-xl font-bold text-slate-900">
              What to do next
            </h2>
            <div className="mt-3 flex flex-col gap-2 text-sm font-bold">
              <Link
                href={
                  meta.category === "auto"
                    ? "/tools/car-insurance-cost-estimator"
                    : "/tools/pet-vet-bill-calculator"
                }
                className="text-teal-700 hover:underline"
              >
                Try your own estimate →{" "}
                {meta.category === "auto"
                  ? "Car Insurance Cost Estimator"
                  : "Pet Vet Bill Calculator"}
              </Link>
            </div>
            {related.length > 0 && (
              <>
                <p className="mt-4 text-sm font-bold text-slate-900">
                  Keep reading
                </p>
                <ul className="mt-2 space-y-2 text-sm">
                  {related.map((item) => (
                    <li key={`${item.category}-${item.slug}`}>
                      <Link
                        href={`/${item.category}/${item.slug}`}
                        className="font-medium text-teal-700 hover:underline"
                      >
                        {item.title}
                      </Link>
                    </li>
                  ))}
                </ul>
              </>
            )}
          </section>
        </article>

        <aside className="min-w-0 space-y-6">
          <StickyCta category={meta.category} />
          <AdPlaceholder slot="sidebar" />
          {related.length > 0 && (
            <nav
              aria-label="Related guides"
              className="rounded-xl border border-slate-200 bg-white p-5"
            >
              <h2 className="text-base font-bold text-slate-900">
                Related guides
              </h2>
              <ul className="mt-3 space-y-3 text-sm">
                {related.map((item) => (
                  <li key={`${item.category}-${item.slug}`}>
                    <Link
                      href={`/${item.category}/${item.slug}`}
                      className="font-medium text-teal-700 hover:underline"
                    >
                      {item.title}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          )}
          <div className="rounded-xl border border-slate-200 bg-slate-50 p-5 text-sm leading-relaxed text-slate-600">
            <p className="font-bold text-slate-900">
              Not sure what coverage you need?
            </p>
            <p className="mt-1">
              Try our free tools to estimate your costs before you compare
              quotes.
            </p>
            <div className="mt-3 space-y-1 text-sm">
              <Link
                href="/tools/car-insurance-cost-estimator"
                className="block font-medium text-teal-700 hover:underline"
              >
                Car Insurance Cost Estimator →
              </Link>
              <Link
                href="/tools/pet-vet-bill-calculator"
                className="block font-medium text-teal-700 hover:underline"
              >
                Pet Vet Bill Calculator →
              </Link>
            </div>
            <Link
              href="/tools"
              className="mt-3 inline-block font-medium text-teal-700 hover:underline"
            >
              See all tools →
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
