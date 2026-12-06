import type { Metadata } from "next";
import Link from "next/link";
import { AUTHOR_BIO, AUTHOR_NAME } from "@/lib/author";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Paw & Policy is a beginner-friendly guide to car and pet insurance costs in the US. Learn who we write for, how we research prices, and what we are not.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-12">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        About Us
      </h1>
      <div className="prose prose-slate mt-6 max-w-none prose-headings:font-bold prose-headings:text-slate-900">
        <p>
          Paw &amp; Policy exists for one reason: insurance in the United
          States is confusing, and the people who need it explained most,
          new drivers, new pet owners, and new residents, are the ones least
          likely to find a clear answer.
        </p>
        <h2>What we do</h2>
        <p>
          We write plain-English guides that answer one question:{" "}
          <em>
            How much will my car or pet insurance cost, and which option is
            most worth it for my budget?
          </em>{" "}
          Every guide starts with a clear answer in the first paragraph, then
          breaks down the numbers, compares the options in a table, and ends
          with a FAQ.
        </p>
        <h2>About the author</h2>
        <div className="flex items-start gap-4 not-prose rounded-xl border border-slate-200 bg-slate-50 p-5">
          <svg
            viewBox="0 0 64 64"
            role="img"
            aria-label="Paw & Policy author avatar"
            className="h-16 w-16 shrink-0"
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
            <p className="text-base font-bold text-slate-900">
              {AUTHOR_NAME}, Independent Insurance Researcher
            </p>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              {AUTHOR_BIO}
            </p>
            <p className="mt-2 text-sm">
              <Link
                href="/author/alex-pratama"
                className="font-medium text-teal-700 hover:underline"
              >
                Read the full author profile →
              </Link>
            </p>
          </div>
        </div>
        <p>
          {AUTHOR_NAME} started Paw &amp; Policy because insurance in the
          United States is confusing, and the people who need it explained
          most, new drivers, new pet owners, and new residents, are the
          ones least likely to find a clear answer. He is not an insurance
          agent or broker, and he does not sell insurance.
        </p>
        <h2>Who we write for</h2>
        <ul>
          <li>
            <strong>New drivers (18–25)</strong> who just got their license
            and their first used car.
          </li>
          <li>
            <strong>New pet owners</strong> who just adopted a dog or a cat
            and want to understand vet costs.
          </li>
          <li>
            <strong>New residents in the US</strong> who are meeting terms
            like liability, collision, and full coverage for the first time.
          </li>
        </ul>
        <h2>How we research prices</h2>
        <p>
          Prices on this site are average estimates from public industry
          sources such as the National Association of Insurance
          Commissioners (NAIC), the Insurance Information Institute (III),
          and the North American Pet Health Insurance Association (NAPHIA).
          Every price is a range, never a single exact number, and every
          article lists its sources and the date it was last reviewed.
          Insurance prices change every quarter, so we re-check and update
          our guides regularly.
        </p>
        <h2>What we are not</h2>
        <p>
          We are not an insurance company, agent, or broker. We do not sell
          insurance, and we do not give quotes. Nothing on this site is a
          quote or an offer of insurance, and nothing here is financial
          advice. For a decision about your own policy, compare real quotes
          and, when in doubt, talk to a licensed agent.
        </p>
        <h2>How we make money</h2>
        <p>
          This site is supported by advertising and, in the future, by
          affiliate links to insurance comparison services. Advertising never
          decides what we write, and a company can never pay us to change a
          price range or a recommendation.
        </p>
        <h2>Contact</h2>
        <p>
          Questions, corrections, or a price that looks out of date? Email
          us at{" "}
          <a href="mailto:hello@pawandpolicy.com">
            hello@pawandpolicy.com
          </a>{" "}
          or use the{" "}
          <a href="/contact">contact page</a>.
        </p>
      </div>

      <section
        aria-label="What to do next"
        className="mt-10 rounded-xl border border-teal-200 bg-teal-50 p-5"
      >
        <h2 className="text-xl font-bold text-slate-900">
          What to do next
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          New here? Start with the guides written for beginners, or
          estimate your own costs with a free tool.
        </p>
        <div className="mt-3 flex flex-col gap-2 text-sm font-bold">
          <Link href="/start-here" className="text-teal-700 hover:underline">
            Start here →
          </Link>
          <Link href="/tools" className="text-teal-700 hover:underline">
            Try a free cost tool →
          </Link>
        </div>
      </section>
    </div>
  );
}
