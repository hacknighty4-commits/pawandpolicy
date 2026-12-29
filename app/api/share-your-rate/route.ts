import { NextResponse } from "next/server";
import { getSupabaseClient } from "@/lib/supabase";

// Anonymous reader premium survey. No name, email, address, or any
// personal data is collected, so there is nothing here to store or leak.
// The Supabase table has an insert-only policy for the anon role, so
// answers cannot be read back through the anon key.

const US_STATES = new Set([
  "AL",
  "AK",
  "AZ",
  "AR",
  "CA",
  "CO",
  "CT",
  "DE",
  "FL",
  "GA",
  "HI",
  "ID",
  "IL",
  "IN",
  "IA",
  "KS",
  "KY",
  "LA",
  "ME",
  "MD",
  "MA",
  "MI",
  "MN",
  "MS",
  "MO",
  "MT",
  "NE",
  "NV",
  "NH",
  "NJ",
  "NM",
  "NY",
  "NC",
  "ND",
  "OH",
  "OK",
  "OR",
  "PA",
  "RI",
  "SC",
  "SD",
  "TN",
  "TX",
  "UT",
  "VT",
  "VA",
  "WA",
  "WV",
  "WI",
  "WY",
  "DC",
]);

const AGE_BANDS = new Set(["18-25", "26-35", "36-45", "46+"]);

const AUTO_COVERAGE = new Set(["liability-only", "full coverage"]);
const PET_COVERAGE = new Set(["accident-only", "accident + illness"]);
const PET_TYPES = new Set(["dog", "cat"]);

function badRequest(message: string) {
  return NextResponse.json({ ok: false, error: message }, { status: 400 });
}

export async function POST(request: Request) {
  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return badRequest("Request body must be valid JSON.");
  }

  if (typeof body !== "object" || body === null || Array.isArray(body)) {
    return badRequest("Request body must be a JSON object.");
  }

  const data = body as Record<string, unknown>;

  // Honeypot: the real form sends this field empty. A filled value
  // means a bot; answer as if the answer was saved and store nothing.
  if (typeof data.website === "string" && data.website.trim() !== "") {
    return NextResponse.json({ ok: true }, { status: 201 });
  }

  const insuranceType = data.insurance_type;
  if (insuranceType !== "auto" && insuranceType !== "pet") {
    return badRequest("insurance_type must be 'auto' or 'pet'.");
  }

  const coverageType = data.coverage_type;
  if (typeof coverageType !== "string") {
    return badRequest("coverage_type is required.");
  }
  if (insuranceType === "auto" && !AUTO_COVERAGE.has(coverageType)) {
    return badRequest(
      "For car insurance, coverage_type must be 'liability-only' or 'full coverage'.",
    );
  }
  if (insuranceType === "pet" && !PET_COVERAGE.has(coverageType)) {
    return badRequest(
      "For pet insurance, coverage_type must be 'accident-only' or 'accident + illness'.",
    );
  }

  const rawPremium = data.monthly_premium;
  if (typeof rawPremium !== "number" || !Number.isFinite(rawPremium)) {
    return badRequest("monthly_premium must be a number.");
  }
  const monthlyPremium = Math.round(rawPremium * 100) / 100;
  if (monthlyPremium < 5 || monthlyPremium > 2000) {
    return badRequest("monthly_premium must be between 5 and 2000.");
  }

  let state: string | null = null;
  if (data.state !== undefined && data.state !== null && data.state !== "") {
    if (typeof data.state !== "string") {
      return badRequest("state must be a two-letter state code.");
    }
    const upper = data.state.trim().toUpperCase();
    if (!US_STATES.has(upper)) {
      return badRequest("state must be a valid US state code.");
    }
    state = upper;
  }

  let ageBand: string | null = null;
  if (
    data.age_band !== undefined &&
    data.age_band !== null &&
    data.age_band !== ""
  ) {
    if (typeof data.age_band !== "string" || !AGE_BANDS.has(data.age_band)) {
      return badRequest(
        "age_band must be one of '18-25', '26-35', '36-45', or '46+'.",
      );
    }
    ageBand = data.age_band;
  }

  let company: string | null = null;
  if (
    data.company !== undefined &&
    data.company !== null &&
    data.company !== ""
  ) {
    if (typeof data.company !== "string") {
      return badRequest("company must be text.");
    }
    const trimmed = data.company.trim();
    if (trimmed.length > 80) {
      return badRequest("company must be 80 characters or fewer.");
    }
    company = trimmed.length > 0 ? trimmed : null;
  }

  let petType: string | null = null;
  if (data.pet_type !== undefined && data.pet_type !== null && data.pet_type !== "") {
    if (insuranceType === "auto") {
      return badRequest("pet_type does not apply to car insurance.");
    }
    if (typeof data.pet_type !== "string" || !PET_TYPES.has(data.pet_type)) {
      return badRequest("pet_type must be 'dog' or 'cat'.");
    }
    petType = data.pet_type;
  }

  const client = getSupabaseClient();
  if (!client) {
    return NextResponse.json(
      {
        ok: false,
        error:
          "Rate sharing is not configured yet. Your answer was not saved. Please try again later.",
      },
      { status: 503 },
    );
  }

  const { error } = await client.from("reader_premiums").insert({
    insurance_type: insuranceType,
    state,
    age_band: ageBand,
    company,
    coverage_type: coverageType,
    monthly_premium: monthlyPremium,
    pet_type: petType,
  });

  if (error) {
    return NextResponse.json(
      { ok: false, error: "Something went wrong. Your answer was not saved." },
      { status: 500 },
    );
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
