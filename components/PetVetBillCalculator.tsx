"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  fetchPetRates,
  formatRange,
  formatUsd,
  VET_COSTS,
  type PetRate,
} from "@/lib/rates";

type PetType = "dog" | "cat";
type Plan = "accident-only" | "accident-illness";
type Age = "under-1" | "1-6" | "7-plus";

const AGE_LABELS: Record<Age, string> = {
  "under-1": "Under 1 year",
  "1-6": "1–6 years",
  "7-plus": "7+ years",
};

const DOG_BREEDS = [
  "Not sure / mixed breed",
  "Golden Retriever",
  "French Bulldog",
  "Labrador Retriever",
  "Beagle",
  "Other breed",
];

const CAT_BREEDS = [
  "Not sure / mixed breed",
  "Domestic Shorthair",
  "Other breed",
];

const PLAN_LABELS: Record<Plan, string> = {
  "accident-only": "Accident-only",
  "accident-illness": "Accident + illness",
};

function findRate(
  rates: PetRate[],
  petType: PetType,
  breed: string,
  plan: Plan,
): PetRate | null {
  const breedRow =
    breed !== "Not sure / mixed breed" &&
    breed !== "Other breed" &&
    breed !== "Domestic Shorthair"
      ? rates.find(
          (r) => r.pet_type === petType && r.breed === breed && r.plan === plan,
        )
      : undefined;
  if (breedRow) return breedRow;
  return (
    rates.find(
      (r) => r.pet_type === petType && r.breed === null && r.plan === plan,
    ) ?? null
  );
}

export default function PetVetBillCalculator() {
  const [rates, setRates] = useState<PetRate[]>([]);
  const [petType, setPetType] = useState<PetType>("dog");
  const [breed, setBreed] = useState(DOG_BREEDS[0]);
  const [age, setAge] = useState<Age>("1-6");
  const [plan, setPlan] = useState<Plan>("accident-illness");
  const [result, setResult] = useState<{
    rate: PetRate;
    breedMatched: boolean;
  } | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchPetRates().then(({ rates }) => {
      if (!cancelled) setRates(rates);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  function handlePetTypeChange(next: PetType) {
    setPetType(next);
    setBreed(next === "dog" ? DOG_BREEDS[0] : CAT_BREEDS[0]);
    setResult(null);
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const rate = findRate(rates, petType, breed, plan);
    if (!rate) return;
    const breedMatched =
      breed !== "Not sure / mixed breed" &&
      breed !== "Other breed" &&
      breed !== "Domestic Shorthair" &&
      rate.breed === breed;
    setResult({ rate, breedMatched });
  }

  const breeds = petType === "dog" ? DOG_BREEDS : CAT_BREEDS;
  const routine = VET_COSTS.routineYearly[petType];
  const avgSpend = VET_COSTS.averageYearlySpend[petType];

  return (
    <div>
      <form onSubmit={handleSubmit} className="space-y-5">
        <fieldset>
          <legend className="text-sm font-bold text-slate-900">
            Type of pet
          </legend>
          <div className="mt-2 flex gap-4">
            {(["dog", "cat"] as PetType[]).map((value) => (
              <label key={value} className="flex items-center gap-2 text-sm text-slate-700">
                <input
                  type="radio"
                  name="pet-type"
                  value={value}
                  checked={petType === value}
                  onChange={() => handlePetTypeChange(value)}
                  className="accent-teal-700"
                />
                {value === "dog" ? "Dog" : "Cat"}
              </label>
            ))}
          </div>
        </fieldset>

        <div>
          <label
            htmlFor="breed"
            className="block text-sm font-bold text-slate-900"
          >
            Breed (optional)
          </label>
          <select
            id="breed"
            name="breed"
            value={breed}
            onChange={(event) => setBreed(event.target.value)}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
          >
            {breeds.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Breed-specific prices are available for Golden Retrievers,
            French Bulldogs, Labrador Retrievers, and Beagles. Other breeds
            use the average for{" "}
            {petType === "dog" ? "dogs" : "cats"}.
          </p>
        </div>

        <div>
          <label
            htmlFor="age"
            className="block text-sm font-bold text-slate-900"
          >
            Age
          </label>
          <select
            id="age"
            name="age"
            value={age}
            onChange={(event) => setAge(event.target.value as Age)}
            className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
          >
            {(Object.keys(AGE_LABELS) as Age[]).map((value) => (
              <option key={value} value={value}>
                {AGE_LABELS[value]}
              </option>
            ))}
          </select>
          <p className="mt-1 text-xs leading-relaxed text-slate-500">
            Age does not change the premium below. It is the adult
            baseline. It does change what vet care to expect; see the notes
            under your result.
          </p>
        </div>

        <fieldset>
          <legend className="text-sm font-bold text-slate-900">Plan</legend>
          <div className="mt-2 space-y-2">
            {(Object.keys(PLAN_LABELS) as Plan[]).map((value) => (
              <label key={value} className="flex items-start gap-2 text-sm text-slate-700">
                <input
                  type="radio"
                  name="plan"
                  value={value}
                  checked={plan === value}
                  onChange={() => setPlan(value)}
                  className="mt-0.5 accent-teal-700"
                />
                <span>
                  <span className="font-bold text-slate-900">
                    {PLAN_LABELS[value]}
                  </span>
                  {value === "accident-only"
                    ? ": covers injuries from accidents only. Cheapest, but it does not cover illness."
                    : ": covers accidents and illness. The most common choice for new pet owners."}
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
            Your estimated premium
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
            per year for {PLAN_LABELS[plan].toLowerCase()} coverage
            {result.breedMatched ? ` for a ${breed}` : ""}.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-600">
            This premium is the adult baseline from reference data.
            Premiums usually rise with age. Puppies, kittens, and seniors
            often cost more, but the exact amount varies by insurer, so
            this estimate does not adjust the premium for age.
          </p>

          <div className="mt-5 border-t border-teal-200 pt-4">
            <p className="text-sm font-bold text-slate-900">
              What this plan does not pay for
            </p>
            <ul className="mt-2 space-y-2 text-sm leading-relaxed text-slate-700">
              <li>
                Routine care, checkups and vaccines, is not covered by
                either plan unless you buy a wellness add-on. Typical
                routine care runs {formatRange(routine.low, routine.high)}{" "}
                a year for a {petType}.
              </li>
              {age === "under-1" && (
                <li>
                  First-year note: {petType === "dog" ? "puppies" : "kittens"}{" "}
                  need a vaccine series and several vet visits in their
                  first months (AVMA), so expect more routine-care visits
                  in year one than the adult range above.
                </li>
              )}
              {age === "7-plus" && (
                <li>
                  Senior note: {petType === "dog" ? "dogs" : "cats"} aged 7
                  and older usually need checkups twice a year and are more
                  likely to need blood work or treatment for age-related
                  conditions, so routine and diagnostic costs often run
                  higher than the adult range above.
                </li>
              )}
              {plan === "accident-only" && (
                <li>
                  Illness is not covered by an accident-only plan. On
                  average, {petType === "dog" ? "dog" : "cat"} owners spend
                  about {formatUsd(avgSpend)} a year on vet care in total
                  (AVMA), so an illness bill can still land on you.
                </li>
              )}
              <li>
                Emergency visits average{" "}
                {formatRange(
                  VET_COSTS.emergencyVisit.low,
                  VET_COSTS.emergencyVisit.high,
                )}{" "}
                each, and emergency surgery runs{" "}
                {formatRange(
                  VET_COSTS.emergencySurgery.low,
                  VET_COSTS.emergencySurgery.high,
                )}
                +. That is the bill insurance is meant to protect you from.
              </li>
            </ul>
          </div>

          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700">
            <li>
              This is an educational estimate from reference data, not a
              quote or an offer of insurance. Your real premium depends on
              your pet&apos;s age, breed, and where you live. Always compare
              real quotes before you buy.
            </li>
          </ul>
          <p className="mt-3 text-xs leading-relaxed text-slate-500">
            Premium source: {result.rate.source}. Vet cost figures:{" "}
            {VET_COSTS.source}. Prices are averages from public sources and
            change over time.
          </p>
          <p className="mt-4 text-sm leading-relaxed text-slate-600">
            Help other pet owners:{" "}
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
              href={
                petType === "dog"
                  ? "/pet/how-much-is-pet-insurance-for-a-dog"
                  : "/pet/how-much-is-pet-insurance-for-a-cat"
              }
              className="text-teal-700 hover:underline"
            >
              See what it costs →{" "}
              {petType === "dog"
                ? "How Much Is Pet Insurance for a Dog"
                : "How Much Is Pet Insurance for a Cat"}
            </Link>
            <Link
              href="/pet/accident-only-vs-accident-and-illness-pet-insurance"
              className="text-teal-700 hover:underline"
            >
              Learn more → Accident-Only vs. Accident and Illness Pet
              Insurance
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
