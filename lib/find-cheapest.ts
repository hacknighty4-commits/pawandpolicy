// Pure lookup logic for the Find Your Cheapest tool.
//
// No React, no I/O: the component fetches rates (Supabase-first, static
// fallback, same as the other calculators) and calls these functions.
// Keeping the lookups pure makes them unit-testable without a browser.
//
// Honesty rules enforced here, so the UI cannot show a number we do not
// have:
// - Auto reference data only covers 19-year-old drivers, so only the
//   18-25 age group can return a price. Older age groups return
//   "no-data" and the UI says so instead of guessing.
// - Liability only has a national row, so every state shows the national
//   figure with stateFallback set and the UI says so.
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
  | { kind: "rate"; rate: AutoRate; stateFallback: boolean }
  | { kind: "no-data"; reason: "age-group" };

export function findCheapestAuto(
  rates: AutoRate[],
  stateCode: string,
  ageGroup: AgeGroup,
  coverage: AutoCoverage,
): AutoLookup {
  if (ageGroup !== "18-25") {
    return { kind: "no-data", reason: "age-group" };
  }
  const exact = rates.find(
    (r) =>
      r.state_code === stateCode && r.age === 19 && r.coverage === coverage,
  );
  if (exact) {
    return { kind: "rate", rate: exact, stateFallback: false };
  }
  const national = rates.find(
    (r) => r.state_code === "US" && r.age === 19 && r.coverage === coverage,
  );
  if (!national) {
    // Unreachable with the static data, which always contains the
    // national 19-year-old rows. Defensive only.
    return { kind: "no-data", reason: "age-group" };
  }
  return {
    kind: "rate",
    rate: national,
    stateFallback: stateCode !== "US",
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
