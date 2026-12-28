import type { Metadata } from "next";
import Link from "next/link";
import AdPlaceholder from "@/components/AdPlaceholder";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Car Insurance by State for New Drivers",
  description:
    "Car insurance guides for new drivers, grouped by state: Texas, Florida, Ohio, California, and Pennsylvania. Find what coverage costs in your state and how to pay less.",
  alternates: { canonical: "/states" },
};

const STATES = [
  {
    slug: "texas",
    name: "Texas",
    blurb:
      "What car insurance costs for a 19-year-old in Texas, and how new drivers can pay less.",
  },
  {
    slug: "florida",
    name: "Florida",
    blurb:
      "The cheapest car insurance options for new drivers in Florida, one of the most expensive states to insure a car.",
  },
  {
    slug: "ohio",
    name: "Ohio",
    blurb:
      "What car insurance costs for a 19-year-old in Ohio, and the cheapest options for new drivers in one of the cheapest states.",
  },
  {
    slug: "pennsylvania",
    name: "Pennsylvania",
    blurb:
      "What car insurance costs for a 19-year-old in Pennsylvania on a family policy versus their own, and how limited tort changes the price.",
  },
  {
    slug: "california",
    name: "California",
    blurb:
      "What car insurance costs for a 19-year-old in California, and how new drivers can pay less.",
  },
];

export default function StatesIndexPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-12">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Car Insurance by State" },
        ]}
      />
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Car Insurance by State
      </h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">
        Car insurance prices change a lot from state to state, because each
        state sets its own minimum coverage rules. Pick your state below to
        see guides written for new drivers there.
      </p>

      <div className="mt-6 max-w-3xl space-y-4 leading-relaxed text-slate-600">
        <p>
          The state pages below use verified 2026 figures for a
          19-year-old driver, drawn from NAIC and Insurance Information
          Institute data via MoneyGeek. Full coverage averages about $267
          a month in Ohio, $312 to $342 in Texas, $433 to $524 in
          California, and $442 to $457 in Florida, against a national
          average near $359. Same age, same broad coverage, very
          different bills, which is why we group guides by state.
        </p>
        <p>
          Each state hub explains the local rules that change the price,
          from Florida personal injury protection to California ban on
          credit based pricing, and points you to the cheapest options
          worth quoting first. New to insurance entirely? Read the auto
          insurance guides for the basics, then return to your state page
          and run the car insurance cost estimator with your own car
          before you request quotes.
        </p>
      </div>

      <AdPlaceholder slot="header" className="mt-8" />

      <ul className="mt-8 space-y-4">
        {STATES.map((state) => (
          <li
            key={state.slug}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <Link
              href={`/states/${state.slug}`}
              className="text-lg font-bold text-teal-700 hover:underline"
            >
              Car Insurance in {state.name}
            </Link>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              {state.blurb}
            </p>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-sm leading-relaxed text-slate-600">
        Looking for the basics first? Start with our{" "}
        <Link href="/auto" className="font-semibold text-teal-700 hover:underline">
          auto insurance guides
        </Link>
        .
      </p>
    </div>
  );
}
