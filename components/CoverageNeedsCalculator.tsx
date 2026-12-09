"use client";

import { useState } from "react";
import Link from "next/link";
import { US_STATES } from "@/lib/rates";

type AgeBand = "18-21" | "22-25" | "26-plus";
type CarAge = "newer" | "mid" | "older";
type Ownership = "loan" | "owned";
type Afford = "yes" | "no" | "not-sure";

type RecommendationKind =
  | "full-required"
  | "full-strong"
  | "liability-ok"
  | "full-worth-it";

const AGE_LABELS: Record<AgeBand, string> = {
  "18-21": "18–21",
  "22-25": "22–25",
  "26-plus": "26+",
};

const CAR_AGE_LABELS: Record<CarAge, string> = {
  newer: "Newer car, under 5 years old",
  mid: "5–10 years old",
  older: "Older than 10 years, or low value",
};

const OWNERSHIP_LABELS: Record<Ownership, string> = {
  loan: "Loan or lease: I still make payments",
  owned: "Owned outright: no payments",
};

const AFFORD_LABELS: Record<Afford, string> = {
  yes: "Yes, I could replace it",
  no: "No, I could not afford that",
  "not-sure": "Not sure",
};

function getRecommendation(
  carAge: CarAge,
  ownership: Ownership,
  afford: Afford,
): RecommendationKind {
  // Lenders require full coverage on a financed or leased car.
  if (ownership === "loan") return "full-required";
  // An older, low-value car you own outright and could replace is the
  // one case where liability only may be enough.
  if (carAge === "older" && ownership === "owned" && afford === "yes") {
    return "liability-ok";
  }
  // A newer, higher-value car you could not replace out of pocket
  // needs the protection of full coverage.
  if (carAge === "newer" && afford === "no") return "full-strong";
  // Everything in between: full coverage is usually worth it.
  return "full-worth-it";
}

const RECOMMENDATION_HEADINGS: Record<RecommendationKind, string> = {
  "full-required": "Full coverage: it is required",
  "full-strong": "Full coverage: strongly recommended",
  "liability-ok": "Liability only may be enough",
  "full-worth-it": "Full coverage is usually worth it",
};

export default function CoverageNeedsCalculator() {
  const [ageBand, setAgeBand] = useState<AgeBand>("18-21");
  const [stateCode, setStateCode] = useState("US");
  const [carAge, setCarAge] = useState<CarAge>("newer");
  const [ownership, setOwnership] = useState<Ownership>("owned");
  const [afford, setAfford] = useState<Afford>("not-sure");
  const [result, setResult] = useState<RecommendationKind | null>(null);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setResult(getRecommendation(carAge, ownership, afford));
  }

  const stateName =
    stateCode === "US"
      ? "your state"
      : (US_STATES.find((s) => s.code === stateCode)?.name ?? stateCode);

  const bullets: string[] = [];
  if (result === "full-required") {
    bullets.push(
      "Your lender or leasing company requires full coverage until the loan or lease is paid off. This is part of your contract, not a choice.",
      "Full coverage means liability plus collision and comprehensive, so your own car is repaired or replaced after an accident, theft, or storm.",
      "Once the loan is paid off, you can revisit this question. Your needs change when you own the car outright.",
    );
  } else if (result === "full-strong") {
    bullets.push(
      "Your car is newer, so it is worth a lot, and you said you could not replace it out of pocket if it were totaled tomorrow.",
      "Full coverage pays to repair or replace your own car after an accident, theft, or storm, so one bad day does not leave you without a car and without money.",
      "Ask about a higher deductible when you get quotes. It usually lowers your premium, and you only pay it if you make a claim.",
    );
  } else if (result === "liability-ok") {
    bullets.push(
      "Your car is older and low value, you own it outright, and you could afford to replace it, so paying for collision and comprehensive may cost more than the car is worth.",
      "Liability only still covers damage you cause to other people and their cars, which is the part your state requires.",
      "Keep an emergency fund for a replacement car, and recheck this if you buy a newer car or take out a loan.",
    );
  } else if (result === "full-worth-it") {
    bullets.push(
      "Your answers sit in the middle. Your car still has real value, or replacing it would be a stretch.",
      "Full coverage protects your own car after an accident, theft, or storm, so you are not stuck paying for repairs or a replacement alone.",
      "A higher deductible is the usual way to make full coverage cheaper. You pay more only if you make a claim.",
    );
  }

  if (result && ageBand === "18-21") {
    bullets.push(
      "As a driver aged 18–21, a crash is more likely to be expensive for you, so full coverage limits how much one accident can cost you.",
    );
  }

  return (
    <div>
      <form onSubmit={handleSubmit} className="space-y-5">
        <fieldset>
          <legend className="text-sm font-bold text-slate-900">
            1. Your age
          </legend>
          <div className="mt-2 flex flex-wrap gap-4">
            {(Object.keys(AGE_LABELS) as AgeBand[]).map((value) => (
              <label
                key={value}
                className="flex items-center gap-2 text-sm text-slate-700"
              >
                <input
                  type="radio"
                  name="age-band"
                  value={value}
                  checked={ageBand === value}
                  onChange={() => setAgeBand(value)}
                  className="accent-teal-700"
                />
                {AGE_LABELS[value]}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label
            htmlFor="state"
            className="block text-sm font-bold text-slate-900"
          >
            2. Your state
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
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Every state sets its own minimum liability limits, so the
            minimum you must buy depends on where you live.
          </p>
        </div>

        <fieldset>
          <legend className="text-sm font-bold text-slate-900">
            3. How old is your car?
          </legend>
          <div className="mt-2 space-y-2">
            {(Object.keys(CAR_AGE_LABELS) as CarAge[]).map((value) => (
              <label
                key={value}
                className="flex items-start gap-2 text-sm text-slate-700"
              >
                <input
                  type="radio"
                  name="car-age"
                  value={value}
                  checked={carAge === value}
                  onChange={() => setCarAge(value)}
                  className="mt-0.5 accent-teal-700"
                />
                <span>{CAR_AGE_LABELS[value]}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-bold text-slate-900">
            4. Do you have a loan or lease on the car?
          </legend>
          <div className="mt-2 space-y-2">
            {(Object.keys(OWNERSHIP_LABELS) as Ownership[]).map((value) => (
              <label
                key={value}
                className="flex items-start gap-2 text-sm text-slate-700"
              >
                <input
                  type="radio"
                  name="ownership"
                  value={value}
                  checked={ownership === value}
                  onChange={() => setOwnership(value)}
                  className="mt-0.5 accent-teal-700"
                />
                <span>{OWNERSHIP_LABELS[value]}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <fieldset>
          <legend className="text-sm font-bold text-slate-900">
            5. If your car were totaled tomorrow, could you afford to
            replace it out of pocket?
          </legend>
          <div className="mt-2 space-y-2">
            {(Object.keys(AFFORD_LABELS) as Afford[]).map((value) => (
              <label
                key={value}
                className="flex items-start gap-2 text-sm text-slate-700"
              >
                <input
                  type="radio"
                  name="afford"
                  value={value}
                  checked={afford === value}
                  onChange={() => setAfford(value)}
                  className="mt-0.5 accent-teal-700"
                />
                <span>{AFFORD_LABELS[value]}</span>
              </label>
            ))}
          </div>
        </fieldset>

        <button
          type="submit"
          className="rounded-lg bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800"
        >
          See my recommendation
        </button>
      </form>

      {result && (
        <div
          role="status"
          className="mt-8 rounded-xl border border-teal-200 bg-teal-50 p-5"
        >
          <p className="text-sm font-bold uppercase tracking-wide text-teal-800">
            Your recommendation
          </p>
          <p className="mt-2 text-2xl font-extrabold tracking-tight text-slate-900">
            {RECOMMENDATION_HEADINGS[result]}
          </p>
          <p className="mt-1 text-sm leading-relaxed text-slate-600">
            Based on your answers for a driver aged{" "}
            {AGE_LABELS[ageBand]} in {stateName}.
          </p>
          <ul className="mt-4 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-700">
            {bullets.map((bullet) => (
              <li key={bullet}>{bullet}</li>
            ))}
          </ul>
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
          <div className="mt-5 flex flex-col gap-2 border-t border-teal-200 pt-4 text-sm font-bold">
            <Link
              href="/tools/car-insurance-cost-estimator"
              className="text-teal-700 hover:underline"
            >
              See what it costs → Car Insurance Cost Estimator
            </Link>
            <Link
              href="/auto/liability-vs-full-coverage-new-driver"
              className="text-teal-700 hover:underline"
            >
              Learn more → Liability vs. Full Coverage for New Drivers
            </Link>
          </div>
        </div>
      )}

      <aside className="mt-8 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
        <strong>Good to know:</strong> this tool gives educational guidance,
        not financial advice. We are not an insurance agent or broker, and
        prices vary by insurer, driving record, car, and where you live.
        Always compare real quotes before you buy.
      </aside>
    </div>
  );
}
