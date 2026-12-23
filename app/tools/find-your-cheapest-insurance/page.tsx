import type { Metadata } from "next";
import AdPlaceholder from "@/components/AdPlaceholder";
import Breadcrumbs from "@/components/Breadcrumbs";
import FindYourCheapest from "@/components/FindYourCheapest";
import {
  YOUNG_FULL_COMPANY_PRICES,
  YOUNG_FULL_COMPANY_SOURCE,
} from "@/lib/rates";

export const metadata: Metadata = {
  title: "Find Your Cheapest Insurance",
  description:
    "Answer three questions about your state or pet, age group, and coverage to see the cheapest typical monthly price. An educational estimate, not a quote.",
  alternates: { canonical: "/tools/find-your-cheapest-insurance" },
};

export default function FindYourCheapestInsurancePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-12">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Tools", href: "/tools" },
          { label: "Find Your Cheapest Insurance" },
        ]}
      />
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Find Your Cheapest Insurance
      </h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        Answer three questions and see the cheapest typical monthly price
        for your profile, from the reference data we track. It takes less
        than a minute, and it is free.
      </p>

      <div className="mt-8">
        <FindYourCheapest />
      </div>

      <AdPlaceholder slot="in-article" />

      <section aria-label="Cheapest companies we compare" className="mt-10">
        <h2 className="text-xl font-bold text-slate-900">
          Cheapest companies we compare
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          For young drivers on a parent&apos;s full-coverage policy, the
          national averages we compare are GEICO at $336 a month, State
          Farm at $404, and Progressive at $446 ({YOUNG_FULL_COMPANY_SOURCE}).
          The cheapest company in your state may differ.
        </p>
        <div className="overflow-x-auto">
          <table className="mt-4 w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-900">
                <th className="py-2 pr-4 font-bold">Company</th>
                <th className="py-2 font-bold">Per month</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              {YOUNG_FULL_COMPANY_PRICES.map((c) => (
                <tr key={c.name} className="border-b border-slate-100">
                  <td className="py-2 pr-4">{c.name}</td>
                  <td className="py-2">${c.monthly}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-label="How this tool works" className="mt-10">
        <h2 className="text-xl font-bold text-slate-900">
          How this tool works
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600">
          <li>
            For cars, we match your state, age group, and coverage against
            published reference ranges. Our car data covers 19-year-old
            drivers, so only the 18 to 25 age group has a published price
            yet. For older age groups we say so instead of guessing.
          </li>
          <li>
            For pets, we match your pet type, breed, and plan. Cat and dog
            prices come from the same reference tables as our other pet
            tools.
          </li>
          <li>
            For full coverage car insurance, we also show the cheapest of
            the three companies we compare nationally for young drivers:
            GEICO, State Farm, and Progressive (MoneyGeek, 2026). That
            comparison is national, so the cheapest company in your state
            may differ.
          </li>
          <li>
            Where we have a range for your exact state or breed, we show
            it. Otherwise we show the national average or the price for
            dogs or cats in general, and we say so.
          </li>
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          We are not an insurance company, agent, or broker. This tool
          gives an educational estimate, never a quote or an offer of
          insurance. Always compare real quotes from licensed insurers
          before you buy.
        </p>
      </section>
    </div>
  );
}
