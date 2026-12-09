"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  fetchAutoRates,
  fetchPetRates,
  formatRange,
  formatUsd,
  STATIC_AUTO_RATES,
  STATIC_PET_RATES,
  US_STATES,
  YOUNG_FULL_COMPANY_PRICES,
  YOUNG_FULL_COMPANY_SOURCE,
  type AutoRate,
  type PetRate,
} from "@/lib/rates";
import {
  findCheapestAuto,
  findCheapestPet,
  type AgeGroup,
  type AutoCoverage,
  type AutoLookup,
  type PetLookup,
  type PetPlan,
  type PetType,
} from "@/lib/find-cheapest";

type Mode = "car" | "pet";

const AGE_GROUPS: { value: AgeGroup; label: string }[] = [
  { value: "18-25", label: "18 to 25" },
  { value: "26-35", label: "26 to 35" },
  { value: "36-45", label: "36 to 45" },
  { value: "46+", label: "46 or older" },
];

const AUTO_COVERAGE_LABELS: Record<AutoCoverage, string> = {
  full: "Full coverage",
  liability: "Liability only",
};

const PET_PLAN_LABELS: Record<PetPlan, string> = {
  "accident-only": "Accident only",
  "accident-illness": "Accident and illness",
};

const DOG_BREEDS: { value: string | null; label: string }[] = [
  { value: null, label: "Any dog" },
  { value: "Golden Retriever", label: "Golden Retriever" },
  { value: "French Bulldog", label: "French Bulldog" },
];

const COMPANY_PRICES_SORTED = [...YOUNG_FULL_COMPANY_PRICES].sort(
  (a, b) => a.monthly - b.monthly,
);
const CHEAPEST_COMPANY = COMPANY_PRICES_SORTED[0];
const SECOND_COMPANY = COMPANY_PRICES_SORTED[1];
const THIRD_COMPANY = COMPANY_PRICES_SORTED[2];

// Official quote pages, verified live 2026-12-06 (GEICO via search index,
// State Farm and Progressive via direct HTTP check). Plain links, not affiliate.
const QUOTE_LINKS: { name: string; url: string }[] = [
  { name: "GEICO", url: "https://www.geico.com/auto-insurance/" },
  { name: "State Farm", url: "https://www.statefarm.com/insurance/quotes" },
  { name: "Progressive", url: "https://www.progressive.com/auto/" },
];

// Cheapest-article guides that are already live (verified in the live sitemap;
// Texas verified live with HTTP 200 on 2026-12-06). States without a live
// article fall back to /compare plus the full coverage guide.
const STATE_GUIDE_LINKS: Record<string, { href: string; label: string }> = {
  FL: {
    href: "/auto/cheapest-car-insurance-for-new-drivers-in-florida",
    label: "Cheapest car insurance in Florida for new drivers",
  },
  OH: {
    href: "/auto/cheapest-car-insurance-for-new-drivers-in-ohio",
    label: "Cheapest car insurance in Ohio for new drivers",
  },
  TX: {
    href: "/auto/cheapest-car-insurance-for-new-drivers-in-texas",
    label: "Cheapest car insurance in Texas for new drivers",
  },
};

function PriceResult({
  low,
  high,
  profile,
  source,
  children,
}: {
  low: number;
  high: number;
  profile: string;
  source: string;
  children: React.ReactNode;
}) {
  return (
    <div
      role="status"
      className="mt-8 rounded-xl border border-teal-200 bg-teal-50 p-5"
    >
      <p className="text-sm font-bold uppercase tracking-wide text-teal-800">
        Lowest typical price for your profile
      </p>
      <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
        {formatRange(low, high)}
        <span className="text-base font-bold text-slate-600"> / month</span>
      </p>
      <p className="mt-1 text-sm leading-relaxed text-slate-600">
        About {formatRange(low * 12, high * 12)} per year for {profile}.
      </p>
      {children}
      <p className="mt-3 text-xs leading-relaxed text-slate-500">
        Source: {source}. Prices are averages from public sources and
        change over time.
      </p>
      <p className="mt-4 text-sm leading-relaxed text-slate-600">
        Help us keep these numbers honest:{" "}
        <Link
          href="/share-your-rate"
          className="font-bold text-teal-700 hover:underline"
        >
          share what you actually pay
        </Link>
        . It is anonymous and takes less than a minute.
      </p>
    </div>
  );
}

export default function FindYourCheapest() {
  // Start with the static reference data so the tool always works, then
  // replace it with live Supabase rows when they arrive. If Supabase is
  // unreachable, the static data stays and every number is still sourced.
  const [autoRates, setAutoRates] =
    useState<AutoRate[]>(STATIC_AUTO_RATES);
  const [petRates, setPetRates] = useState<PetRate[]>(STATIC_PET_RATES);
  const [mode, setMode] = useState<Mode>("car");

  const [stateCode, setStateCode] = useState("US");
  const [ageGroup, setAgeGroup] = useState<AgeGroup>("18-25");
  const [autoCoverage, setAutoCoverage] = useState<AutoCoverage>("full");
  const [autoResult, setAutoResult] = useState<AutoLookup | null>(null);

  const [petType, setPetType] = useState<PetType>("dog");
  const [breed, setBreed] = useState<string | null>(null);
  const [petPlan, setPetPlan] = useState<PetPlan>("accident-illness");
  const [petResult, setPetResult] = useState<PetLookup | null>(null);

  useEffect(() => {
    let cancelled = false;
    fetchAutoRates().then(({ rates }) => {
      if (!cancelled) setAutoRates(rates);
    });
    fetchPetRates().then(({ rates }) => {
      if (!cancelled) setPetRates(rates);
    });
    return () => {
      cancelled = true;
    };
  }, []);

  function handleModeChange(next: Mode) {
    setMode(next);
    setAutoResult(null);
    setPetResult(null);
  }

  function handleAutoSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setAutoResult(findCheapestAuto(autoRates, stateCode, ageGroup, autoCoverage));
  }

  function handlePetSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setPetResult(findCheapestPet(petRates, petType, breed, petPlan));
  }

  const stateName =
    stateCode === "US"
      ? "the United States (national average)"
      : (US_STATES.find((s) => s.code === stateCode)?.name ?? stateCode);

  const breedLabel =
    petType === "dog"
      ? (DOG_BREEDS.find((b) => b.value === breed)?.label ?? "Any dog")
      : "Any cat";

  // "Any dog" / "Any cat" take no article; a named breed does ("a golden retriever").
  const breedPhrase = breedLabel.toLowerCase().startsWith("any")
    ? breedLabel.toLowerCase()
    : `a ${breedLabel.toLowerCase()}`;

  // One guide link per pet choice, only to articles that are already live.
  const petGuideLink =
    petType === "cat"
      ? {
          href: "/pet/how-much-is-pet-insurance-for-a-cat",
          label: "How much is pet insurance for a cat",
        }
      : breed === "Golden Retriever"
        ? {
            href: "/pet/how-much-is-pet-insurance-for-golden-retriever",
            label: "How much is pet insurance for a Golden Retriever",
          }
        : {
            href: "/pet/how-much-is-pet-insurance-for-a-dog",
            label: "How much is pet insurance for a dog",
          };

  return (
    <div>
      <fieldset>
        <legend className="text-sm font-bold text-slate-900">
          What do you want to insure?
        </legend>
        <div className="mt-2 flex gap-2">
          {(["car", "pet"] as Mode[]).map((value) => (
            <button
              key={value}
              type="button"
              onClick={() => handleModeChange(value)}
              aria-pressed={mode === value}
              className={
                mode === value
                  ? "rounded-lg bg-teal-700 px-4 py-2 text-sm font-bold text-white"
                  : "rounded-lg border border-slate-300 bg-white px-4 py-2 text-sm font-bold text-slate-700 hover:border-teal-700"
              }
            >
              {value === "car" ? "Car" : "Pet"}
            </button>
          ))}
        </div>
      </fieldset>

      {mode === "car" ? (
        <form onSubmit={handleAutoSubmit} className="mt-6 space-y-5">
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
              Your age group
            </legend>
            <div className="mt-2 space-y-2">
              {AGE_GROUPS.map((group) => (
                <label
                  key={group.value}
                  className="flex items-start gap-2 text-sm text-slate-700"
                >
                  <input
                    type="radio"
                    name="age-group"
                    value={group.value}
                    checked={ageGroup === group.value}
                    onChange={() => setAgeGroup(group.value)}
                    className="mt-0.5 accent-teal-700"
                  />
                  <span className="font-bold text-slate-900">
                    {group.label}
                  </span>
                </label>
              ))}
            </div>
            <p className="mt-1 text-xs leading-relaxed text-slate-500">
              Our reference data covers drivers ages 19, 30, 40, and 50.
              Each age group shows the price for one of those ages.
            </p>
          </fieldset>

          <fieldset>
            <legend className="text-sm font-bold text-slate-900">
              Coverage
            </legend>
            <div className="mt-2 space-y-2">
              {(Object.keys(AUTO_COVERAGE_LABELS) as AutoCoverage[]).map(
                (value) => (
                  <label
                    key={value}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <input
                      type="radio"
                      name="coverage"
                      value={value}
                      checked={autoCoverage === value}
                      onChange={() => setAutoCoverage(value)}
                      className="mt-0.5 accent-teal-700"
                    />
                    <span>
                      <span className="font-bold text-slate-900">
                        {AUTO_COVERAGE_LABELS[value]}
                      </span>
                      {value === "full"
                        ? ": liability + collision + comprehensive. Usually required if you have a car loan."
                        : ": covers damage you cause to others only. Cheaper, but it does not repair your own car."}
                    </span>
                  </label>
                ),
              )}
            </div>
          </fieldset>

          <button
            type="submit"
            className="rounded-lg bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800"
          >
            Find my cheapest price
          </button>
        </form>
      ) : (
        <form onSubmit={handlePetSubmit} className="mt-6 space-y-5">
          <fieldset>
            <legend className="text-sm font-bold text-slate-900">
              Pet type
            </legend>
            <div className="mt-2 space-y-2">
              {(["dog", "cat"] as PetType[]).map((value) => (
                <label
                  key={value}
                  className="flex items-start gap-2 text-sm text-slate-700"
                >
                  <input
                    type="radio"
                    name="pet-type"
                    value={value}
                    checked={petType === value}
                    onChange={() => {
                      setPetType(value);
                      setBreed(null);
                    }}
                    className="mt-0.5 accent-teal-700"
                  />
                  <span className="font-bold text-slate-900">
                    {value === "dog" ? "Dog" : "Cat"}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          {petType === "dog" && (
            <div>
              <label
                htmlFor="breed"
                className="block text-sm font-bold text-slate-900"
              >
                Breed
              </label>
              <select
                id="breed"
                name="breed"
                value={breed ?? ""}
                onChange={(event) =>
                  setBreed(event.target.value === "" ? null : event.target.value)
                }
                className="mt-1 w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none"
              >
                {DOG_BREEDS.map((option) => (
                  <option key={option.label} value={option.value ?? ""}>
                    {option.label}
                  </option>
                ))}
              </select>
            </div>
          )}

          <fieldset>
            <legend className="text-sm font-bold text-slate-900">
              Plan
            </legend>
            <div className="mt-2 space-y-2">
              {(Object.keys(PET_PLAN_LABELS) as PetPlan[]).map((value) => (
                <label
                  key={value}
                  className="flex items-start gap-2 text-sm text-slate-700"
                >
                  <input
                    type="radio"
                    name="plan"
                    value={value}
                    checked={petPlan === value}
                    onChange={() => setPetPlan(value)}
                    className="mt-0.5 accent-teal-700"
                  />
                  <span>
                    <span className="font-bold text-slate-900">
                      {PET_PLAN_LABELS[value]}
                    </span>
                    {value === "accident-only"
                      ? ": covers injuries from accidents only. Cheaper, but it does not cover illness."
                      : ": covers accidents and illness. The plan most owners choose."}
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <button
            type="submit"
            className="rounded-lg bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800"
          >
            Find my cheapest price
          </button>
        </form>
      )}

      {mode === "car" && autoResult?.kind === "no-data" && (
        <div
          role="status"
          className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5"
        >
          <p className="text-sm font-bold text-amber-900">
            We don&apos;t have data for this combination yet.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            Our reference data does not cover this combination yet, so we
            can&apos;t show a price for it. We would rather show nothing
            than guess a number.
          </p>
          <p className="mt-3 text-sm leading-relaxed text-slate-700">
            Try the{" "}
            <Link
              href="/tools/car-insurance-cost-estimator"
              className="font-bold text-teal-700 hover:underline"
            >
              Car Insurance Cost Estimator
            </Link>{" "}
            for a national estimate instead, or compare real quotes from
            licensed insurers.
          </p>
        </div>
      )}

      {mode === "car" && autoResult?.kind === "rate" && (
        <PriceResult
          low={autoResult.rate.monthly_low}
          high={autoResult.rate.monthly_high}
          profile={`${AUTO_COVERAGE_LABELS[autoCoverage].toLowerCase()} in ${stateName}, based on a ${autoResult.representedAge}-year-old driver`}
          source={autoResult.rate.source}
        >
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700">
            {autoResult.stateFallback && (
              <li>
                We do not have a published range for this state yet, so we
                show the national average instead.
              </li>
            )}
            <li>
              Our reference data is for a{" "}
              {autoResult.representedAge}-year-old driver. Your price will
              differ by your exact age.
              {autoResult.representedAge === 19 &&
                " Drivers 25 and older usually pay less."}
            </li>
            {stateCode === "NY" && (
              <li>
                Averages vary widely across New York. New York City drives
                the state average up.
              </li>
            )}
            {stateCode === "CA" && (
              <li>
                California law does not use age as a rating factor. These
                age figures are experience-based estimates, not filed rates
                by age.
              </li>
            )}
            {autoCoverage === "liability" && (
              <li>
                We don&apos;t rank insurers by company for liability-only
                yet. The figure above is the average price for
                state-minimum liability coverage.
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

          {autoCoverage === "full" && ageGroup === "18-25" && (
            <div className="mt-5 rounded-lg border border-slate-200 bg-white p-4">
              <p className="text-sm font-bold text-slate-900">
                Cheapest company we compare: {CHEAPEST_COMPANY.name},{" "}
                {formatRange(CHEAPEST_COMPANY.monthly, CHEAPEST_COMPANY.monthly)}{" "}
                / month
              </p>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {CHEAPEST_COMPANY.name} is the cheapest of the three
                companies in the national comparison we track. Its average
                premium for young drivers is{" "}
                {formatUsd(SECOND_COMPANY.monthly - CHEAPEST_COMPANY.monthly)}{" "}
                a month lower than {SECOND_COMPANY.name} and{" "}
                {formatUsd(THIRD_COMPANY.monthly - CHEAPEST_COMPANY.monthly)}{" "}
                a month lower than {THIRD_COMPANY.name}.
              </p>
              <ul className="mt-3 space-y-1 text-sm text-slate-700">
                {COMPANY_PRICES_SORTED.map((company) => (
                  <li key={company.name} className="flex justify-between gap-4">
                    <span>
                      {company.name}
                      {company.name === CHEAPEST_COMPANY.name && (
                        <span className="ml-2 rounded-full bg-teal-50 px-2 py-0.5 text-xs font-bold text-teal-700">
                          Cheapest
                        </span>
                      )}
                    </span>
                    <span className="font-bold text-slate-900">
                      {formatRange(company.monthly, company.monthly)} / month
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-xs leading-relaxed text-slate-500">
                {YOUNG_FULL_COMPANY_SOURCE}. This is a national comparison
                for young drivers. The cheapest company in your state may
                differ, so compare quotes for your own profile.
              </p>
            </div>
          )}

          {autoCoverage === "full" && (
            <div className="mt-5">
              <p className="text-sm font-bold text-slate-900">Next step</p>
              <div className="mt-2 flex flex-wrap gap-2">
                {QUOTE_LINKS.map((company) => (
                  <a
                    key={company.name}
                    href={company.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="rounded-lg bg-teal-700 px-4 py-2 text-sm font-bold text-white hover:bg-teal-800"
                  >
                    Get a quote from {company.name}
                  </a>
                ))}
              </div>
              <p className="mt-2 text-xs leading-relaxed text-slate-500">
                These links open the insurer&apos;s own website. They are
                not affiliate links. We do not earn money if you click them
                or buy a policy.
              </p>
              <ul className="mt-3 space-y-1 text-sm">
                <li>
                  <Link
                    href="/compare"
                    className="font-bold text-teal-700 hover:underline"
                  >
                    Compare the three companies
                  </Link>
                </li>
                {STATE_GUIDE_LINKS[stateCode] ? (
                  <li>
                    <Link
                      href={STATE_GUIDE_LINKS[stateCode].href}
                      className="font-bold text-teal-700 hover:underline"
                    >
                      {STATE_GUIDE_LINKS[stateCode].label}
                    </Link>
                  </li>
                ) : (
                  <li>
                    <Link
                      href="/auto/what-is-full-coverage-car-insurance"
                      className="font-bold text-teal-700 hover:underline"
                    >
                      What full coverage actually covers
                    </Link>
                  </li>
                )}
              </ul>
            </div>
          )}
        </PriceResult>
      )}

      {mode === "pet" && petResult?.kind === "no-data" && (
        <div
          role="status"
          className="mt-8 rounded-xl border border-amber-200 bg-amber-50 p-5"
        >
          <p className="text-sm font-bold text-amber-900">
            We don&apos;t have data for this combination yet.
          </p>
          <p className="mt-2 text-sm leading-relaxed text-slate-700">
            We would rather show nothing than guess a number. Try the{" "}
            <Link
              href="/tools/pet-vet-bill-calculator"
              className="font-bold text-teal-700 hover:underline"
            >
              Pet Vet Bill Calculator
            </Link>{" "}
            for a vet bill estimate instead.
          </p>
        </div>
      )}

      {mode === "pet" && petResult?.kind === "rate" && (
        <PriceResult
          low={petResult.rate.monthly_low}
          high={petResult.rate.monthly_high}
          profile={`${PET_PLAN_LABELS[petPlan].toLowerCase()} for ${breedPhrase}`}
          source={petResult.rate.source}
        >
          <ul className="mt-4 space-y-2 text-sm leading-relaxed text-slate-700">
            {petResult.breedFallback && (
              <li>
                We don&apos;t have a price for this breed on this plan yet,
                so we show the price for {petType}s in general.
              </li>
            )}
            <li>
              We don&apos;t rank pet insurers by company yet. Compare
              plans by coverage, exclusions, and price.
            </li>
            <li>
              This is an educational estimate from reference data, not a
              quote or an offer of insurance. Your real price depends on
              your pet&apos;s age, breed, and where you live. Always
              compare real quotes before you buy.
            </li>
          </ul>

          <div className="mt-5">
            <p className="text-sm font-bold text-slate-900">Next step</p>
            <p className="mt-2 text-sm leading-relaxed text-slate-700">
              <Link
                href={petGuideLink.href}
                className="font-bold text-teal-700 hover:underline"
              >
                {petGuideLink.label}
              </Link>
            </p>
          </div>
        </PriceResult>
      )}
    </div>
  );
}
