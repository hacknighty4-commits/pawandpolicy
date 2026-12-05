import type { Metadata } from "next";
import Link from "next/link";
import { AUTHOR_BIO, AUTHOR_NAME, AUTHOR_PERSON_JSON_LD } from "@/lib/author";
import { getAllArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: `${AUTHOR_NAME} — Author`,
  description: AUTHOR_BIO,
  alternates: { canonical: "/author/bakhtiyar-rozaqi" },
  authors: [{ name: AUTHOR_NAME, url: "/author/bakhtiyar-rozaqi" }],
  openGraph: {
    type: "profile",
    title: `${AUTHOR_NAME} — Author | Paw & Policy`,
    description: AUTHOR_BIO,
  },
};

export default function AuthorPage() {
  const articles = getAllArticles();

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(AUTHOR_PERSON_JSON_LD),
        }}
      />
      <div className="flex items-start gap-5">
        <svg
          viewBox="0 0 64 64"
          role="img"
          aria-label="Paw & Policy author avatar"
          className="h-20 w-20 shrink-0"
        >
          <circle cx="32" cy="32" r="32" fill="#2563EB" />
          <g fill="#ffffff">
            <ellipse cx="32" cy="41" rx="10" ry="8" />
            <circle cx="18" cy="29" r="5" />
            <circle cx="28" cy="22" r="5" />
            <circle cx="38" cy="22" r="5" />
            <circle cx="47" cy="29" r="5" />
          </g>
        </svg>
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            {AUTHOR_NAME}
          </h1>
          <p className="mt-1 text-sm font-bold text-slate-600">
            Independent Insurance Researcher
          </p>
        </div>
      </div>

      <div className="prose prose-slate mt-6 max-w-none prose-headings:font-bold prose-headings:text-slate-900">
        <p>{AUTHOR_BIO}</p>

        <h2>Why I started Paw &amp; Policy</h2>
        <p>
          Insurance in the United States is confusing, and the people who
          need it explained most — new drivers, new pet owners, and new
          residents — are the ones least likely to find a clear answer. I
          started Paw &amp; Policy to give them one: plain-English guides
          that answer a single question — how much will my car or pet
          insurance cost, and which option is most worth it for my budget?
        </p>
        <p>
          Every guide starts with a clear answer in the first paragraph,
          then breaks down the numbers, compares the options in a table,
          and ends with a FAQ. Prices are average estimates from public
          sources, shown as ranges, never as a single exact number, and
          every article lists its sources and the date it was last
          reviewed.
        </p>

        <h2>What I am not</h2>
        <p>
          I am not an insurance agent or broker, and Paw &amp; Policy is
          not an insurance company. I do not sell insurance, and I do not
          give quotes. Nothing on this site is a quote or an offer of
          insurance, and nothing here is financial advice. For a decision
          about your own policy, compare real quotes and, when in doubt,
          talk to a licensed agent.
        </p>
      </div>

      <section aria-label="Articles by Bakhtiyar Rozaqi" className="mt-10">
        <h2 className="text-2xl font-bold text-slate-900">
          Guides by {AUTHOR_NAME}
        </h2>
        <ul className="mt-4 space-y-3">
          {articles.map((article) => (
            <li key={`${article.category}-${article.slug}`}>
              <Link
                href={`/${article.category}/${article.slug}`}
                className="font-medium text-teal-700 hover:underline"
              >
                {article.title}
              </Link>
            </li>
          ))}
        </ul>
      </section>

      <p className="mt-10 text-sm leading-relaxed text-slate-600">
        Learn more on the{" "}
        <Link href="/about" className="font-medium text-teal-700 hover:underline">
          About Paw &amp; Policy
        </Link>{" "}
        page, or get in touch via the{" "}
        <Link href="/contact" className="font-medium text-teal-700 hover:underline">
          contact page
        </Link>
        .
      </p>
    </div>
  );
}
