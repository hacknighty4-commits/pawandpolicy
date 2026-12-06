"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  fetchAutoRates,
  formatRange,
  formatUsd,
  US_STATES,
  type AutoRate,
} from "@/lib/rates";

type Coverage = "full" | "liability";

type MatchFlags = {
  stateFallback: boolean;
  ageFallback: boolean;
};

function findRate(
  rates: AutoRate[],
  stateCode: string,
  age: number,
  coverage: Coverage,
): { rate: AutoRate; match: MatchFlags } {
  const exact = rates.find(
    (r) =>
      r.state_code === stateCode && r.age === age && r.coverage === coverage,
  );
  if (exact) {
    return { rate: exact, match: { stateFallback: false, ageFallback: false } };
  }

  const nationalSameAge = rates.find(
    (r) => r.state_code === "US" && r.age === age && r.coverage === coverage,
  );
  if (nationalSameAge) {
    return {
      rate: nationalSameAge,
      match: { stateFallback: stateCode !== "US", ageFallback: false },
    };
  }

  const national19 = rates.find(
    (r) => r.state_code === "US" && r.age === 19 && r.coverage === coverage,
  );
  // The reference data always contains the national 19-year-old rows,
  // so this fallback is guaranteed by the static data.
  return {
    rate:
      national19 ??
      ({
        state_code: "US",
        state_name: "United States",
        age: 19,
        coverage,
        monthly_low: 0,
        monthly_high: 0,
        source: "Reference data, 2026",
      } satisfies AutoRate),
    match: { stateFallback: stateCode !== "US", ageFallback: age !== 19 },
  };
}

const COVERAGE_LABELS: Record<Coverage, string> = {
  full: "Full coverage",
  liability: "Liability only",
};

export default function CarInsuranceEstimator() {
  const [rates, setRates] = useState<AutoRate[]>([]);
  const [age, setAge] = useState(19);
  const [stateCode, setStateCode] = useState("US");
  const [coverage, setCoverage] = useState<Coverage>("full");
  const [result, setResult] = useState<{
    rate: AutoRate;
    match: MatchFlags;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchAutoRates().then(({ rates }) => {
      if (!cancelled) setRates(rates);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const safeAge = Math.min(99, Math.max(16, age || 19));
    setAge(safeAge);
    setResult(findRate(rates, stateCode, safeAge, coverage));
  }

  const stateName =
    stateCode === "US"
      ? "the United States (national average)"
      : (US_STATES.find((s) => s.code === stateCode)?.name ?? stateCode);

  return (
    <div>
      <form onSubmit={handleSubmit} className="space-y-5">
        <div>
          <label
            htmlFor="age"
            className="block text-sm font-bold text-slate-900"
          >
            Your age
          </label>
          <input
            id="age"
            name="age"
            type="number"
            min={16}
            max={99}
            value={age}
            onChange={(event) => setAge(Number(event.target.value))}
            className="mt-1 w-full max-w-xs rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
          />
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Our reference data covers 19-year-old drivers. Other ages use
            the same national range. See the note under your result.
          </p>
        </div>

        <div>
          <label
            htmlFor="state"
            className="block text-sm font-bold text-slate-900"
          >
            State
          </label>
          <select
            id="state"
            name="state"
            value={stateCode}
            onChange={(event) => setStateCode(event.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
          >
            <option value="US">United States (national average)</option>
            {US_STATES.map((state) => (
              <option key={state.code} value={state.code}>
                {state.name}
              </option>
            ))}
          </select>
        </div>

        <fieldset>
          <legend className="text-sm font-bold text-slate-900">
            Coverage
          </legend>
          <div className="mt-2 space-y-2">
            {(Object.keys(COVERAGE_LABELS) as Coverage[]).map((value) => (
              <label key={value} className="flex items-start gap-2 text-sm text-slate-700">
                <input
                  type="radio"
                  name="coverage"
                  value={value}
                  checked={coverage === value}
                  onChange={() => setCoverage(value)}
                  className="mt-0.5 accent-teal-700"
                />
                <span>
                  <span className="font-bold text-slate-900">
                    {COVERAGE_LABELS[value]}
                  </span>
                  {value === "full"
                    ? ": liability + collision + comprehensive. Usually required if you have a car loan."
                    : ": covers damage you cause to others only. Cheaper, but it does not repair your own car."}
                </span>
              </label>
            ))}
          </div>
        </fieldset>

        <button
          type="submit"
          className="rounded-lg bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800"
        >
          Estimate my cost
        </button>
      </form>

      {result && (
        <div
          role="status"
          className="mt-8 rounded-xl border border-teal-200 bg-teal-50 p-5"
        >
          <p className="text-sm font-bold uppercase tracking-wide text-teal-800">
            Your estimated cost
          </p>
          <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
            {formatRange(result.rate.monthly_low, result.rate.monthly_high)}
            <span className="text-base font-bold text-slate-600">
              {" "}
              / month
            </span>
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            About{" "}
            {formatRange(
              result.rate.monthly_low * 12,
              result.rate.monthly_high * 12,
            )}{" "}
            per year for {COVERAGE_LABELS[coverage].toLowerCase()} in{" "}
            {stateName}, age {age}.
          </p>

          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700">
            {result.match.stateFallback && (
              <li>
                We do not have a published range for this state yet, so we
                show the national average instead.
              </li>
            )}
            {result.match.ageFallback && (
              <li>
                Our reference data is for 19-year-old drivers. Your price
                will differ by age. Drivers 25 and older usually pay less,
                and drivers under 19 usually pay more.
              </li>
            )}
            <li>
              This is an educational estimate from reference data, not a
              quote or an offer of insurance. Your real price depends on
              your driving record, car, address, and credit history in
              states that allow it. Always compare real quotes before you
              buy.
            </li>
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            Source: {result.rate.source}. Prices are averages from public
            sources and change over time.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            Help other new drivers:{" "}
            <Link
              href="/share-your-rate"
              className="font-bold text-teal-700 hover:underline"
            >
              share what you pay
            </Link>
            . It is anonymous and takes less than a minute.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-600">
            Shopping for your first policy?{" "}
            <a
              href="/new-driver-insurance-checklist.pdf"
              className="font-bold text-teal-700 hover:underline"
            >
              Download your free New Driver Insurance Checklist (PDF)
            </a>
            .
          </p>
          <div className="mt-5 flex flex-col gap-2 border-t border-teal-200 pt-4 text-sm font-bold">
            <Link
              href="/tools/find-your-cheapest-insurance"
              className="text-teal-700 hover:underline"
            >
              Find your cheapest price → Find Your Cheapest Insurance
            </Link>
            <Link
              href="/auto/how-much-is-car-insurance-for-a-19-year-old"
              className="text-teal-700 hover:underline"
            >
              Learn more → How Much Is Car Insurance for a 19-Year-Old
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
