import type { Metadata } from "next";
import AdPlaceholder from "@/components/AdPlaceholder";
import Breadcrumbs from "@/components/Breadcrumbs";
import CarInsuranceEstimator from "@/components/CarInsuranceEstimator";

export const metadata: Metadata = {
  title: "Car Insurance Cost Estimator",
  description:
    "Estimate your monthly car insurance cost by age, state, and coverage — full coverage or liability only. An educational estimate from reference data, not a quote.",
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
        reference data. It takes less than a minute — and it is free.
      </p>

      <div className="mt-8">
        <CarInsuranceEstimator />
      </div>

      <AdPlaceholder slot="in-article" />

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
            address, and — in states that allow it — your credit history.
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
