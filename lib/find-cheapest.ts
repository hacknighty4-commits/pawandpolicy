// Pure lookup logic for the Find Your Cheapest tool.
//
// No React, no I/O: the component fetches rates (Supabase-first, static
// fallback, same as the other calculators) and calls these functions.
// Keeping the lookups pure makes them unit-testable without a browser.
//
// Honesty rules enforced here, so the UI cannot show a number we do not
// have:
// - Each age group is represented by one published age: 18-25 by 19,
//   26-35 by 30, 36-45 by 40, 46+ by 50. The published age is NOT the
//   average of the group, and the lookup result carries it
//   (representedAge) so the UI can say so honestly. The one exception
//   is Texas liability, where the source publishes ages 29/39/49.
// - If a state has no published row for that age and coverage, we fall
//   back to the national row for the same age and coverage and set
//   stateFallback, so the UI says the figure is the national average.
// - Only if even the national row is missing do we return "no-data".
//   That cannot happen with the current data; it is a defensive guard.
// - Pet reference data has no age dimension, so pet lookups use breed
//   and plan only. A breed-specific row may be missing (for example,
//   Golden Retriever accident-only); then we fall back to the generic
//   row for that pet type and plan, and the UI says the price is for
//   dogs or cats in general, not for that breed.

import type { AutoRate, PetRate } from "./rates";

export type AgeGroup = "18-25" | "26-35" | "36-45" | "46+";
export type AutoCoverage = "full" | "liability";
export type PetType = "dog" | "cat";
export type PetPlan = "accident-only" | "accident-illness";

export type AutoLookup =
  | {
      kind: "rate";
      rate: AutoRate;
      stateFallback: boolean;
      representedAge: number;
    }
  | { kind: "no-data"; reason: "unavailable" };

// The published age that represents an age group for a given coverage
// and state. Texas liability is the exception: its source publishes
// ages 29/39/49 instead of 30/40/50.
export function representedAgeFor(
  ageGroup: AgeGroup,
  stateCode: string,
  coverage: AutoCoverage,
): number {
  const texasLiability =
    stateCode === "TX" && coverage === "liability";
  switch (ageGroup) {
    case "18-25":
      return 19;
    case "26-35":
      return texasLiability ? 29 : 30;
    case "36-45":
      return texasLiability ? 39 : 40;
    case "46+":
      return texasLiability ? 49 : 50;
  }
}

export function findCheapestAuto(
  rates: AutoRate[],
  stateCode: string,
  ageGroup: AgeGroup,
  coverage: AutoCoverage,
): AutoLookup {
  const representedAge = representedAgeFor(ageGroup, stateCode, coverage);
  const exact = rates.find(
    (r) =>
      r.state_code === stateCode &&
      r.age === representedAge &&
      r.coverage === coverage,
  );
  if (exact) {
    return {
      kind: "rate",
      rate: exact,
      stateFallback: false,
      representedAge,
    };
  }
  // State fallback: the national row for the same represented age and
  // coverage. For Texas liability the national row uses the standard
  // age (30/40/50), not the Texas 29/39/49, so look it up by the
  // standard age and report that age.
  const nationalAge = representedAgeFor(ageGroup, "US", coverage);
  const national = rates.find(
    (r) =>
      r.state_code === "US" && r.age === nationalAge && r.coverage === coverage,
  );
  if (!national) {
    // Defensive only: the static data always contains the national rows.
    return { kind: "no-data", reason: "unavailable" };
  }
  return {
    kind: "rate",
    rate: national,
    stateFallback: stateCode !== "US",
    representedAge: nationalAge,
  };
}

export type PetLookup =
  | { kind: "rate"; rate: PetRate; breedFallback: boolean }
  | { kind: "no-data" };

export function findCheapestPet(
  rates: PetRate[],
  petType: PetType,
  breed: string | null,
  plan: PetPlan,
): PetLookup {
  const exact = rates.find(
    (r) => r.pet_type === petType && r.breed === breed && r.plan === plan,
  );
  if (exact) {
    return { kind: "rate", rate: exact, breedFallback: false };
  }
  const generic = rates.find(
    (r) => r.pet_type === petType && r.breed === null && r.plan === plan,
  );
  if (generic) {
    return { kind: "rate", rate: generic, breedFallback: true };
  }
  return { kind: "no-data" };
}
