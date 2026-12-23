import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";
import { STATIC_AUTO_RATES, formatRange } from "@/lib/rates";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Car Insurance Costs by State for a 19-Year-Old",
  description:
    "Compare full coverage costs for a 19-year-old in Texas, Florida, Ohio, California, and New York against the national average. Averages from public sources.",
  alternates: { canonical: "/compare-states" },
};

// States with a hub page on the site; every other researched state links
// to the national 19-year-old guide instead. States we have not
// researched are not given a number anywhere on this page.
const STATE_HUBS: Record<string, string> = {
  TX: "/states/texas",
  FL: "/states/florida",
  OH: "/states/ohio",
  CA: "/states/california",
};

const NATIONAL_GUIDE = "/auto/how-much-is-car-insurance-for-a-19-year-old";

export default function CompareStatesPage() {
  const fullRates = STATIC_AUTO_RATES.filter(
    (rate) => rate.age === 19 && rate.coverage === "full",
  );
  const national = fullRates.find((rate) => rate.state_code === "US");
  const states = fullRates
    .filter((rate) => rate.state_code !== "US")
    .sort((a, b) => a.monthly_low - b.monthly_low);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Full coverage car insurance costs by state for a 19-year-old (2026)",
    url: `${SITE_URL}/compare-states`,
    itemListElement: states.map((rate, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `${rate.state_name}: ${formatRange(rate.monthly_low, rate.monthly_high)} a month for full coverage at age 19 (${rate.source})`,
    })),
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Compare States" }]}
      />
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Car Insurance Costs by State for a 19-Year-Old
      </h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">
        The same 19-year-old driver pays a very different price depending on
        the state, because each state sets its own minimum coverage rules
        and prices vary by where you live. This table compares the states we
        have researched so far, all for full coverage at age 19.
      </p>

      <div className="mt-8 overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full min-w-[560px] border-collapse bg-white text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50 text-slate-900">
              <th className="px-4 py-3 font-bold">State</th>
              <th className="px-4 py-3 font-bold">
                Full coverage / month (age 19)
              </th>
              <th className="px-4 py-3 font-bold">Source</th>
              <th className="px-4 py-3 font-bold">Guide</th>
            </tr>
          </thead>
          <tbody>
            {national && (
              <tr className="border-b border-slate-200 bg-teal-50/60 font-semibold">
                <td className="px-4 py-3 text-slate-900">
                  United States (national average)
                </td>
                <td className="px-4 py-3 text-slate-900">
                  {formatRange(national.monthly_low, national.monthly_high)}
                </td>
                <td className="px-4 py-3 text-slate-600">
                  {national.source}
                </td>
                <td className="px-4 py-3">
                  <Link
                    href={NATIONAL_GUIDE}
                    className="font-medium text-teal-700 hover:underline"
                  >
                    National guide →
                  </Link>
                </td>
              </tr>
            )}
            {states.map((rate) => (
              <tr
                key={rate.state_code}
                className="border-b border-slate-200 last:border-b-0"
              >
                <td className="px-4 py-3 font-medium text-slate-900">
                  {rate.state_name}
                </td>
                <td className="px-4 py-3 text-slate-900">
                  {formatRange(rate.monthly_low, rate.monthly_high)}
                </td>
                <td className="px-4 py-3 text-slate-600">{rate.source}</td>
                <td className="px-4 py-3">
                  <Link
                    href={STATE_HUBS[rate.state_code] ?? NATIONAL_GUIDE}
                    className="font-medium text-teal-700 hover:underline"
                  >
                    {STATE_HUBS[rate.state_code]
                      ? `${rate.state_name} guide →`
                      : "National guide →"}
                  </Link>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="prose prose-slate mt-8 max-w-none prose-headings:font-bold prose-headings:text-slate-900">
        <h2>Why the same driver pays more in Florida than in Ohio</h2>
        <p>
          Florida is one of the most expensive states on this table and
          Ohio the cheapest: about $442–$457 a month in Florida against
          about $267 in Ohio for the same 19-year-old with full coverage.
          California&apos;s range actually runs higher at the top end (up to
          about $524 a month), but Florida&apos;s floor is the highest on
          the table: even the cheapest Florida figure sits above where
          California&apos;s range starts. The gap comes from state rules
          (Florida&apos;s no-fault system and PIP requirement), how often
          claims happen there, and how much claims cost. Your state&apos;s rules are one of the few things about your
          price you cannot change, but the company you pick, your
          deductible, and the discounts you claim can still move the number
          a lot.
        </p>
        <h2>States we have not researched yet</h2>
        <p>
          We have not researched the other states yet, so we do not show a
          number for them. A made-up number would be worse than no number.
          We add states as we research them. Start with the{" "}
          <Link
            href="/tools/car-insurance-cost-estimator"
            className="font-medium text-teal-700 hover:underline"
          >
            Car Insurance Cost Estimator
          </Link>{" "}
          for a rough estimate, or browse the{" "}
          <Link
            href="/states"
            className="font-medium text-teal-700 hover:underline"
          >
            states we already cover
          </Link>
          .
        </p>
      </div>

      <aside className="mt-10 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
        <strong>Remember:</strong> these are average estimates from public
        sources, not quotes. Your real premium depends on your age, state,
        car, and driving history. We are not an insurance agent or broker,
        so always compare real quotes before you buy. See{" "}
        <Link
          href="/how-we-research"
          className="font-medium text-teal-700 underline"
        >
          how we research
        </Link>{" "}
        for where every number comes from.
      </aside>
    </div>
  );
}
