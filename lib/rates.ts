// Reference rate data for the two calculators.
//
// The live source is Supabase (tables state_auto_rates and pet_rates),
// read with the public anon key through lib/supabase.ts. Row-level
// security allows public SELECT on both tables. If Supabase is not
// configured, or a query fails, the calculators fall back to the static
// reference ranges below — the same values currently stored in Supabase —
// and the UI still says clearly that every number is an estimate, never
// a quote.

export interface AutoRate {
  state_code: string;
  state_name: string;
  age: number;
  coverage: string;
  monthly_low: number;
  monthly_high: number;
  source: string;
}

export interface PetRate {
  pet_type: string;
  breed: string | null;
  plan: string;
  monthly_low: number;
  monthly_high: number;
  source: string;
}

export const US_STATES: { code: string; name: string }[] = [
  { code: "AL", name: "Alabama" },
  { code: "AK", name: "Alaska" },
  { code: "AZ", name: "Arizona" },
  { code: "AR", name: "Arkansas" },
  { code: "CA", name: "California" },
  { code: "CO", name: "Colorado" },
  { code: "CT", name: "Connecticut" },
  { code: "DE", name: "Delaware" },
  { code: "DC", name: "District of Columbia" },
  { code: "FL", name: "Florida" },
  { code: "GA", name: "Georgia" },
  { code: "HI", name: "Hawaii" },
  { code: "ID", name: "Idaho" },
  { code: "IL", name: "Illinois" },
  { code: "IN", name: "Indiana" },
  { code: "IA", name: "Iowa" },
  { code: "KS", name: "Kansas" },
  { code: "KY", name: "Kentucky" },
  { code: "LA", name: "Louisiana" },
  { code: "ME", name: "Maine" },
  { code: "MD", name: "Maryland" },
  { code: "MA", name: "Massachusetts" },
  { code: "MI", name: "Michigan" },
  { code: "MN", name: "Minnesota" },
  { code: "MS", name: "Mississippi" },
  { code: "MO", name: "Missouri" },
  { code: "MT", name: "Montana" },
  { code: "NE", name: "Nebraska" },
  { code: "NV", name: "Nevada" },
  { code: "NH", name: "New Hampshire" },
  { code: "NJ", name: "New Jersey" },
  { code: "NM", name: "New Mexico" },
  { code: "NY", name: "New York" },
  { code: "NC", name: "North Carolina" },
  { code: "ND", name: "North Dakota" },
  { code: "OH", name: "Ohio" },
  { code: "OK", name: "Oklahoma" },
  { code: "OR", name: "Oregon" },
  { code: "PA", name: "Pennsylvania" },
  { code: "RI", name: "Rhode Island" },
  { code: "SC", name: "South Carolina" },
  { code: "SD", name: "South Dakota" },
  { code: "TN", name: "Tennessee" },
  { code: "TX", name: "Texas" },
  { code: "UT", name: "Utah" },
  { code: "VT", name: "Vermont" },
  { code: "VA", name: "Virginia" },
  { code: "WA", name: "Washington" },
  { code: "WV", name: "West Virginia" },
  { code: "WI", name: "Wisconsin" },
  { code: "WY", name: "Wyoming" },
];

// Static fallback: the same reference ranges currently stored in
// Supabase. Monthly amounts in US dollars.
export const STATIC_AUTO_RATES: AutoRate[] = [
  {
    state_code: "US",
    state_name: "United States",
    age: 19,
    coverage: "full",
    monthly_low: 359,
    monthly_high: 359,
    source: "NAIC/III via MoneyGeek, 2026",
  },
  {
    state_code: "US",
    state_name: "United States",
    age: 19,
    coverage: "liability",
    monthly_low: 151,
    monthly_high: 151,
    source: "GEICO minimum coverage, 2026",
  },
  {
    state_code: "TX",
    state_name: "Texas",
    age: 19,
    coverage: "full",
    monthly_low: 312,
    monthly_high: 342,
    source: "NAIC/III via MoneyGeek, 2026",
  },
  {
    state_code: "FL",
    state_name: "Florida",
    age: 19,
    coverage: "full",
    monthly_low: 442,
    monthly_high: 457,
    source: "NAIC/III via MoneyGeek, 2026",
  },
  {
    state_code: "OH",
    state_name: "Ohio",
    age: 19,
    coverage: "full",
    monthly_low: 267,
    monthly_high: 267,
    source: "NAIC/III via MoneyGeek, 2026",
  },
  {
    state_code: "CA",
    state_name: "California",
    age: 19,
    coverage: "full",
    monthly_low: 433,
    monthly_high: 524,
    source: "NAIC / Quadrant 2026 rate filings",
  },
  {
    state_code: "NY",
    state_name: "New York",
    age: 19,
    coverage: "full",
    monthly_low: 350,
    monthly_high: 406,
    source: "MoneyGeek / NY DFS 2026 rate filings",
  },
];

export const STATIC_PET_RATES: PetRate[] = [
  {
    pet_type: "dog",
    breed: null,
    plan: "accident-illness",
    monthly_low: 43,
    monthly_high: 70,
    source: "Insurify median / NAPHIA average, 2026",
  },
  {
    pet_type: "dog",
    breed: null,
    plan: "accident-only",
    monthly_low: 16,
    monthly_high: 16,
    source: "NAPHIA, 2026",
  },
  {
    pet_type: "dog",
    breed: "Golden Retriever",
    plan: "accident-illness",
    monthly_low: 54,
    monthly_high: 63,
    source: "NAPHIA, 2026",
  },
  {
    pet_type: "dog",
    breed: "French Bulldog",
    plan: "accident-illness",
    monthly_low: 65,
    monthly_high: 103,
    source: "NAPHIA, 2026",
  },
  {
    pet_type: "cat",
    breed: null,
    plan: "accident-illness",
    monthly_low: 23,
    monthly_high: 36,
    source: "Insurify median / NAPHIA average, 2026",
  },
  {
    pet_type: "cat",
    breed: null,
    plan: "accident-only",
    monthly_low: 9,
    monthly_high: 9,
    source: "NAPHIA, 2026",
  },
];

// Cheapest-company comparison for young drivers (national, full
// coverage). Source: the /compare page data, MoneyGeek 2026 analysis of
// drivers ages 16-25 added to a parent's full-coverage policy.
// National averages only: we do not publish a per-state company ranking,
// so this table is only shown with that scope stated next to it.
export interface CompanyPrice {
  name: string;
  monthly: number;
}

export const YOUNG_FULL_COMPANY_PRICES: CompanyPrice[] = [
  { name: "GEICO", monthly: 336 },
  { name: "State Farm", monthly: 404 },
  { name: "Progressive", monthly: 446 },
];

export const YOUNG_FULL_COMPANY_SOURCE =
  "MoneyGeek, 2026 (young drivers ages 16-25 on a parent's full-coverage policy, national average)";

// Typical yearly vet costs NOT covered by insurance. Routine care
// (checkups, vaccines) is not covered by accident-only or
// accident-and-illness plans unless a wellness add-on is bought.
export const VET_COSTS = {
  routineYearly: {
    dog: { low: 200, high: 400 },
    cat: { low: 150, high: 300 },
  },
  // Average total yearly vet spending per pet (all care combined).
  averageYearlySpend: { dog: 598, cat: 529 },
  emergencyVisit: { low: 800, high: 1500 },
  emergencySurgery: { low: 3000, high: 8000 },
  source: "AVMA, 2024–2026",
};

function toAutoRate(row: Record<string, unknown>): AutoRate {
  return {
    state_code: String(row.state_code),
    state_name: String(row.state_name ?? row.state_code),
    age: Number(row.age),
    coverage: String(row.coverage),
    monthly_low: Number(row.monthly_low),
    monthly_high: Number(row.monthly_high),
    source: String(row.source ?? "Reference data, 2026"),
  };
}

function toPetRate(row: Record<string, unknown>): PetRate {
  return {
    pet_type: String(row.pet_type),
    breed: row.breed ? String(row.breed) : null,
    plan: String(row.plan),
    monthly_low: Number(row.monthly_low),
    monthly_high: Number(row.monthly_high),
    source: String(row.source ?? "Reference data, 2026"),
  };
}

// Fetch live rates from Supabase; return the static fallback on any
// failure (no env vars, no network, missing table, empty table).
export async function fetchAutoRates(): Promise<{
  rates: AutoRate[];
  live: boolean;
}> {
  try {
    const { getSupabaseClient } = await import("./supabase");
    const client = getSupabaseClient();
    if (!client) return { rates: STATIC_AUTO_RATES, live: false };
    const { data, error } = await client
      .from("state_auto_rates")
      .select("state_code, state_name, age, coverage, monthly_low, monthly_high, source");
    if (error || !data || data.length === 0) {
      return { rates: STATIC_AUTO_RATES, live: false };
    }
    return { rates: data.map(toAutoRate), live: true };
  } catch {
    return { rates: STATIC_AUTO_RATES, live: false };
  }
}

export async function fetchPetRates(): Promise<{
  rates: PetRate[];
  live: boolean;
}> {
  try {
    const { getSupabaseClient } = await import("./supabase");
    const client = getSupabaseClient();
    if (!client) return { rates: STATIC_PET_RATES, live: false };
    const { data, error } = await client
      .from("pet_rates")
      .select("pet_type, breed, plan, monthly_low, monthly_high, source");
    if (error || !data || data.length === 0) {
      return { rates: STATIC_PET_RATES, live: false };
    }
    return { rates: data.map(toPetRate), live: true };
  } catch {
    return { rates: STATIC_PET_RATES, live: false };
  }
}

export function formatUsd(amount: number): string {
  return `$${amount.toLocaleString("en-US")}`;
}

export function formatRange(low: number, high: number): string {
  if (low === high) return formatUsd(low);
  return `${formatUsd(low)}–${formatUsd(high)}`;
}
