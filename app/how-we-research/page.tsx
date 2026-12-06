import type { Metadata } from "next";
import Link from "next/link";
import { AUTHOR_BIO, AUTHOR_NAME } from "@/lib/author";

export const metadata: Metadata = {
  title: "How We Research",
  description:
    "Where Paw & Policy prices come from, how often we review them, who writes the research, and what we do not do. No quotes, no selling, no invented numbers.",
  alternates: { canonical: "/how-we-research" },
};

export default function HowWeResearchPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-12">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        How We Research
      </h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">
        Every price range on this site comes from public sources, not from a
        quote form and not from a guess. This page explains where the numbers
        come from, how often we check them, who does the work, and what we
        will never do.
      </p>

      <div className="prose prose-slate mt-8 max-w-none prose-headings:font-bold prose-headings:text-slate-900">
        <h2>Where prices come from</h2>
        <p>
          Our price ranges are built from public industry and government
          sources. We never buy data from a lead seller, and we never
          present a single insurer&apos;s price as if it were the market
          price. The main sources are:
        </p>
        <ul>
          <li>
            <a
              href="https://www.naic.org"
              target="_blank"
              rel="noopener noreferrer"
            >
              National Association of Insurance Commissioners (NAIC)
            </a>:
            the organization of state insurance regulators, which
            publishes industry data and consumer guides.
          </li>
          <li>
            <a
              href="https://www.iii.org"
              target="_blank"
              rel="noopener noreferrer"
            >
              Insurance Information Institute (Triple-I)
            </a>:
            an industry research group that publishes average premium
            data and plain-English explainers.
          </li>
          <li>
            <a
              href="https://naphia.org"
              target="_blank"
              rel="noopener noreferrer"
            >
              North American Pet Health Insurance Association (NAPHIA)
            </a>:
            the trade association for pet insurers in the United States
            and Canada, which publishes industry premium and claims data.
          </li>
          <li>
            <strong>State insurance departments</strong>: the regulators
            that publish rate filings, consumer guides, and complaint
            data for their state, including the{" "}
            <a
              href="https://www.tdi.texas.gov"
              target="_blank"
              rel="noopener noreferrer"
            >
              Texas Department of Insurance
            </a>
            , the{" "}
            <a
              href="https://www.floir.com"
              target="_blank"
              rel="noopener noreferrer"
            >
              Florida Office of Insurance Regulation
            </a>
            , the{" "}
            <a
              href="https://insurance.ohio.gov"
              target="_blank"
              rel="noopener noreferrer"
            >
              Ohio Department of Insurance
            </a>
            , and the{" "}
            <a
              href="https://www.insurance.ca.gov"
              target="_blank"
              rel="noopener noreferrer"
            >
              California Department of Insurance
            </a>
            .
          </li>
          <li>
            <strong>Insurer official pages</strong>: published rate
            examples and coverage descriptions from major insurers&apos;
            own websites, used only to cross-check the ranges above, never
            as the only source.
          </li>
        </ul>
        <p>
          Every article lists the sources it used. Prices are always shown
          as a range, never as one exact number, because the same driver or
          the same dog can be quoted very different prices by different
          companies.
        </p>

        <h2>When prices were last reviewed</h2>
        <p>
          Insurance prices change every quarter, so we review our price
          ranges every quarter. The ranges currently on this site were last
          reviewed in December 2026, and the next full price review is
          scheduled for January 2027. If a source publishes a major update
          between reviews, for example when a state approves a large rate
          change, we update the affected articles sooner.
        </p>
        <p>
          A price range that is out of date is worse than no price at all.
          If you find a number on this site that looks wrong, email us at{" "}
          <a href="mailto:hello@pawandpolicy.com">
            hello@pawandpolicy.com
          </a>{" "}
          and we will check it.
        </p>

        <h2>Who writes the research</h2>
        <p>
          All research on this site is done by {AUTHOR_NAME}, an
          independent insurance researcher. {AUTHOR_BIO}{" "}
          <Link
            href="/author/alex-pratama"
            className="font-medium text-teal-700 hover:underline"
          >
            Read the full author profile →
          </Link>
        </p>

        <h2>What we do not do</h2>
        <ul>
          <li>
            <strong>We are not an insurance agent, broker, or
            company.</strong>{" "}
            We do not sell insurance and we do not earn a commission on
            any policy.
          </li>
          <li>
            <strong>We do not give quotes.</strong> Nothing on this site is
            a quote or an offer of insurance. The numbers are average
            ranges for learning, not a price any insurer will charge you.
          </li>
          <li>
            <strong>We do not give financial advice.</strong> Our guides
            explain options in plain English. For a decision about your
            own policy, compare real quotes and, when in doubt, talk to a
            licensed agent.
          </li>
          <li>
            <strong>No company can pay us to change a price or a
            recommendation.</strong>{" "}
            Advertising and affiliate links never decide what we write.
          </li>
        </ul>
      </div>

      <section
        aria-label="What to read next"
        className="mt-10 rounded-xl border border-teal-200 bg-teal-50 p-5"
      >
        <h2 className="text-xl font-bold text-slate-900">
          What to read next
        </h2>
        <p className="mt-2 text-sm leading-relaxed text-slate-600">
          Now that you know where our numbers come from, put them to use.
        </p>
        <div className="mt-3 flex flex-col gap-2 text-sm font-bold">
          <Link
            href="/start-here"
            className="text-teal-700 hover:underline"
          >
            Start with our beginner guides →
          </Link>
          <Link
            href="/tools/car-insurance-cost-estimator"
            className="text-teal-700 hover:underline"
          >
            Estimate your car insurance cost →
          </Link>
        </div>
      </section>
    </div>
  );
}
