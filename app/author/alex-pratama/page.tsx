import type { Metadata } from "next";
import Link from "next/link";
import { AUTHOR_BIO, AUTHOR_NAME, AUTHOR_PERSON_JSON_LD } from "@/lib/author";
import { getAllArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: `${AUTHOR_NAME}: Author`,
  description: "Alex Pratama is an independent researcher on US auto and pet insurance costs for first-time buyers, comparing public rate data in plain English.",
  alternates: { canonical: "/author/alex-pratama" },
  authors: [{ name: AUTHOR_NAME, url: "/author/alex-pratama" }],
  openGraph: {
    type: "profile",
    title: `${AUTHOR_NAME}: Author | Paw & Policy`,
    description: "Alex Pratama is an independent researcher on US auto and pet insurance costs for first-time buyers, comparing public rate data in plain English.",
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
          I kept running into the same problem from the reader&apos;s side:
          search for what insurance costs and you get either a sales page
          that wants your phone number, or a single average price with no
          hint of who it applies to. A first-time driver does not need a
          national average for a 40-year-old homeowner. A new Beagle owner
          does not need the average across every breed and age. I started
          Paw &amp; Policy to write the version I could not find, one that
          says whose price this is, where the number came from, and how
          much trust to put in it.
        </p>

        <h2>How I work</h2>
        <p>
          My job is to read the rate data and industry reports so you do
          not have to. For car insurance that means public data from the
          NAIC, state insurance departments, and published rate analyses.
          For pet insurance it means industry data from NAPHIA and the
          published premium data of individual insurers and comparison
          services. I compare those sources against each other, and when
          they disagree I would rather show you both figures and explain
          the gap than hide it behind one confident number.
        </p>
        <p>
          I also re-check prices after they are published. Insurers file
          new rates, reports get updated, and a range that was right when
          a guide was written can drift. Each guide shows the date it was
          last reviewed, and if you spot a price that looks out of date,
          tell me through the contact page. Corrections from readers are
          part of how this site stays honest.
        </p>

        <h2>What I am not</h2>
        <p>
          To be clear about my limits: I am a researcher and writer, not a
          licensed insurance agent or broker, and Paw &amp; Policy is not
          an insurance company. I cannot sell you a policy, quote your
          exact premium, or tell you which plan to buy. What I can do is
          help you understand the going rates well enough to compare real
          quotes with confidence. For a decision about your own policy,
          compare quotes from licensed insurers and, when in doubt, talk
          to a licensed agent.
        </p>
      </div>

      <section aria-label="Articles by Alex Pratama" className="mt-10">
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
