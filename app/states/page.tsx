import type { Metadata } from "next";
import Link from "next/link";
import AdPlaceholder from "@/components/AdPlaceholder";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Car Insurance by State for New Drivers",
  description:
    "Car insurance guides for new drivers, grouped by state: Texas, Florida, Ohio, and California. Find what coverage costs in your state and how to pay less.",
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

      <AdPlaceholder slot="header" className="mt-8" />

      <ul className="mt-8 space-y-4">
        {STATES.map((state) => (
          <li
            key={state.slug}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <Link
              href={`/states/${state.slug}`}
              className="text-lg font-bold text-brand-navy hover:underline"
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
        <Link href="/auto" className="font-semibold text-brand-navy hover:underline">
          auto insurance guides
        </Link>
        .
      </p>
    </div>
  );
}
