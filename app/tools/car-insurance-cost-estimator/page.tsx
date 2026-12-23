import type { Metadata } from "next";
import AdPlaceholder from "@/components/AdPlaceholder";
import Breadcrumbs from "@/components/Breadcrumbs";
import CarInsuranceEstimator from "@/components/CarInsuranceEstimator";
import { STATIC_AUTO_RATES } from "@/lib/rates";

const AGE19_ROWS = STATIC_AUTO_RATES.filter((r) => r.age === 19);
const NATIONAL_AGE_ROWS = STATIC_AUTO_RATES.filter(
  (r) => r.state_code === "US" && r.age !== 19,
);

function price(low: number, high: number): string {
  return low === high ? `$${low}` : `$${low}–$${high}`;
}

export const metadata: Metadata = {
  title: "Car Insurance Cost Estimator",
  description:
    "Estimate your monthly car insurance cost by age, state, and coverage: full coverage or liability only. An educational estimate from reference data, not a quote.",
  alternates: { canonical: "/tools/car-insurance-cost-estimator" },
};

export default function CarInsuranceCostEstimatorPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-12">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Tools", href: "/tools" },
          { label: "Car Insurance Cost Estimator" },
        ]}
      />
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Car Insurance Cost Estimator
      </h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        Enter your age, state, and coverage to see a monthly estimate from
        reference data. It takes less than a minute, and it is free.
      </p>

      <div className="mt-8">
        <CarInsuranceEstimator />
      </div>

      <AdPlaceholder slot="in-article" />

      <section aria-label="Reference prices behind this estimator" className="mt-10">
        <h2 className="text-xl font-bold text-slate-900">
          Reference prices behind this estimator
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          These are the published reference ranges the estimator matches
          against. A 19-year-old pays about $359 a month for full
          coverage nationally (NAIC and III data via MoneyGeek, 2026),
          and state prices for the same age run from $267 in Ohio to
          $442–$457 in Florida. Prices are monthly, educational
          estimates, and never a quote.
        </p>
        <div className="overflow-x-auto">
          <table className="mt-4 w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-900">
                <th className="py-2 pr-4 font-bold">Profile</th>
                <th className="py-2 pr-4 font-bold">Coverage</th>
                <th className="py-2 pr-4 font-bold">Per month</th>
                <th className="py-2 font-bold">Source</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              {AGE19_ROWS.map((r) => (
                <tr
                  key={`${r.state_code}-${r.coverage}`}
                  className="border-b border-slate-100"
                >
                  <td className="py-2 pr-4">Age 19, {r.state_name}</td>
                  <td className="py-2 pr-4">
                    {r.coverage === "full" ? "Full coverage" : "Liability only"}
                  </td>
                  <td className="py-2 pr-4">{price(r.monthly_low, r.monthly_high)}</td>
                  <td className="py-2">{r.source}</td>
                </tr>
              ))}
              {NATIONAL_AGE_ROWS.map((r) => (
                <tr
                  key={`US-${r.age}-${r.coverage}`}
                  className="border-b border-slate-100"
                >
                  <td className="py-2 pr-4">Age {r.age}, United States</td>
                  <td className="py-2 pr-4">
                    {r.coverage === "full" ? "Full coverage" : "Liability only"}
                  </td>
                  <td className="py-2 pr-4">{price(r.monthly_low, r.monthly_high)}</td>
                  <td className="py-2">{r.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-label="How this estimator works" className="mt-10">
        <h2 className="text-xl font-bold text-slate-900">
          How this estimator works
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600">
          <li>
            We match your age, state, and coverage against published
            reference ranges. Where we have a range for your exact state,
            we show it; otherwise we show the national average and say so.
          </li>
          <li>
            Full coverage means liability plus collision and comprehensive.
            Liability only is cheaper but does not repair your own car.
          </li>
          <li>
            Your real premium also depends on your driving record, car,
            address, and, in states that allow it, your credit history.
          </li>
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          We are not an insurance company, agent, or broker. This tool
          gives an educational estimate, never a quote. Always compare real
          quotes from licensed insurers before you buy.
        </p>
      </section>
    </div>
  );
}
