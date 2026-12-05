import type { Metadata } from "next";
import AdPlaceholder from "@/components/AdPlaceholder";
import Breadcrumbs from "@/components/Breadcrumbs";
import CoverageNeedsCalculator from "@/components/CoverageNeedsCalculator";

export const metadata: Metadata = {
  title: "Coverage Needs Calculator",
  description:
    "Answer five simple questions about your age, state, car, and budget to find out whether you need full coverage or liability only. Educational guidance, not financial advice.",
  alternates: { canonical: "/tools/coverage-needs-calculator" },
};

export default function CoverageNeedsCalculatorPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-12">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Tools", href: "/tools" },
          { label: "Coverage Needs Calculator" },
        ]}
      />
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Coverage Needs Calculator
      </h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        Not sure whether you need full coverage or liability only? Answer
        five simple questions about your car and your budget, and we will
        point you to the coverage that fits. It takes less than a minute —
        and it is free.
      </p>

      <div className="mt-8">
        <CoverageNeedsCalculator />
      </div>

      <AdPlaceholder slot="in-article" />

      <section aria-label="How this calculator works" className="mt-10">
        <h2 className="text-xl font-bold text-slate-900">
          How this calculator works
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600">
          <li>
            If you have a loan or lease, your lender requires full coverage
            until the car is paid off.
          </li>
          <li>
            If your car is newer and you could not afford to replace it,
            full coverage protects you from a bill you cannot pay.
          </li>
          <li>
            If your car is older and low value, you own it outright, and you
            could afford a replacement, liability only may be enough.
          </li>
          <li>
            This tool gives a recommendation, not a price. Use the Car
            Insurance Cost Estimator to see what each option costs.
          </li>
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          We are not an insurance company, agent, or broker. This tool
          gives educational guidance, never financial advice. Always compare
          real quotes from licensed insurers before you buy.
        </p>
      </section>
    </div>
  );
}
