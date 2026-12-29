"use client";

import Link from "next/link";
import { useState, type FormEvent } from "react";

// Anonymous reader premium survey. The form posts JSON to the API route,
// which validates and stores the answer. No name, email, or other
// personal data is collected anywhere in this form.

const US_STATES: { code: string; name: string }[] = [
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

const AGE_BANDS = ["18-25", "26-35", "36-45", "46+"];

const AUTO_COVERAGE = [
  { value: "liability-only", label: "Liability-only" },
  { value: "full coverage", label: "Full coverage" },
];

const PET_COVERAGE = [
  { value: "accident-only", label: "Accident-only" },
  { value: "accident + illness", label: "Accident + illness" },
];

type Status = "idle" | "sending" | "sent" | "error" | "unconfigured";

const inputClass =
  "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 text-sm text-slate-900 focus:border-teal-700 focus:outline-none";
const labelClass = "block text-sm font-bold text-slate-900";

export default function ShareRateForm() {
  const [insuranceType, setInsuranceType] = useState<"auto" | "pet">("auto");
  const [petType, setPetType] = useState<"dog" | "cat">("dog");
  const [status, setStatus] = useState<Status>("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);

    const premiumRaw = String(formData.get("monthly_premium") ?? "").trim();
    const premium = Number(premiumRaw);
    if (premiumRaw === "" || !Number.isFinite(premium)) {
      setErrorMessage("Please enter your monthly premium in dollars.");
      setStatus("error");
      return;
    }
    if (premium < 5 || premium > 2000) {
      setErrorMessage("Monthly premium must be between $5 and $2,000.");
      setStatus("error");
      return;
    }

    const payload: Record<string, unknown> = {
      insurance_type: insuranceType,
      coverage_type: String(formData.get("coverage_type") ?? ""),
      monthly_premium: premium,
      // Honeypot: always empty for humans; the API route silently
      // drops submissions where a bot filled it in.
      website: String(formData.get("website") ?? ""),
    };

    const state = String(formData.get("state") ?? "");
    if (state) payload.state = state;

    const ageBand = String(formData.get("age_band") ?? "");
    if (ageBand) payload.age_band = ageBand;

    const company = String(formData.get("company") ?? "").trim();
    if (company) payload.company = company;

    if (insuranceType === "pet") {
      payload.pet_type = petType;
    }

    setStatus("sending");
    setErrorMessage("");

    let response: Response;
    try {
      response = await fetch("/api/share-your-rate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
    } catch {
      setErrorMessage(
        "Something went wrong and your answer was not saved. Please try again in a moment.",
      );
      setStatus("error");
      return;
    }

    if (response.status === 503) {
      setStatus("unconfigured");
      return;
    }
    if (!response.ok) {
      let message =
        "Something went wrong and your answer was not saved. Please try again in a moment.";
      try {
        const data = (await response.json()) as { error?: unknown };
        if (typeof data.error === "string" && data.error) {
          message = data.error;
        }
      } catch {
        // Keep the generic message if the error body is unreadable.
      }
      setErrorMessage(message);
      setStatus("error");
      return;
    }

    setStatus("sent");
  }

  if (status === "sent") {
    return (
      <div
        role="status"
        className="rounded-xl border border-teal-200 bg-teal-50 p-5 text-sm leading-relaxed text-teal-900"
      >
        <p className="font-bold">Thank you for sharing your rate.</p>
        <p className="mt-1">
          Your answer was saved anonymously. It will help other readers
          estimate what insurance might cost them.
        </p>
        <div className="mt-4 space-y-1 text-sm font-bold">
          <Link
            href={
              insuranceType === "auto"
                ? "/tools/find-your-cheapest-insurance"
                : "/tools/pet-vet-bill-calculator"
            }
            className="block text-teal-700 hover:underline"
          >
            {insuranceType === "auto"
              ? "Find your cheapest price →"
              : "Estimate your pet's vet bills →"}
          </Link>
          <Link
            href="/start-here"
            className="block text-teal-700 hover:underline"
          >
            Start with our beginner guides →
          </Link>
        </div>
      </div>
    );
  }

  if (status === "unconfigured") {
    return (
      <div
        role="status"
        className="rounded-xl border border-teal-200 bg-teal-50 p-5 text-sm leading-relaxed text-teal-900"
      >
        <p className="font-bold">Thank you for sharing your rate.</p>
        <p className="mt-1">
          Rate sharing is still being connected, so your answer was not saved
          yet. Please check back soon. The survey will be live shortly.
        </p>
        <div className="mt-4 space-y-1 text-sm font-bold">
          <Link
            href="/tools/find-your-cheapest-insurance"
            className="block text-teal-700 hover:underline"
          >
            Find your cheapest price →
          </Link>
          <Link
            href="/start-here"
            className="block text-teal-700 hover:underline"
          >
            Start with our beginner guides →
          </Link>
        </div>
      </div>
    );
  }

  const coverageOptions =
    insuranceType === "auto" ? AUTO_COVERAGE : PET_COVERAGE;

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {/* Honeypot for bots: offscreen, unfocusable, never labelled for
          humans. Real visitors leave it empty. */}
      <div aria-hidden="true" className="absolute left-[-9999px] top-auto">
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          className="h-px w-px"
        />
      </div>
      <fieldset>
        <legend className={labelClass}>Insurance type</legend>
        <div className="mt-2 flex gap-4">
          <label className="flex items-center gap-2 text-sm text-slate-900">
            <input
              type="radio"
              name="insurance_type"
              value="auto"
              checked={insuranceType === "auto"}
              onChange={() => setInsuranceType("auto")}
              className="accent-teal-700"
            />
            Car
          </label>
          <label className="flex items-center gap-2 text-sm text-slate-900">
            <input
              type="radio"
              name="insurance_type"
              value="pet"
              checked={insuranceType === "pet"}
              onChange={() => setInsuranceType("pet")}
              className="accent-teal-700"
            />
            Pet
          </label>
        </div>
      </fieldset>

      {insuranceType === "pet" && (
        <fieldset>
          <legend className={labelClass}>Pet type</legend>
          <div className="mt-2 flex gap-4">
            <label className="flex items-center gap-2 text-sm text-slate-900">
              <input
                type="radio"
                name="pet_type"
                value="dog"
                checked={petType === "dog"}
                onChange={() => setPetType("dog")}
                className="accent-teal-700"
              />
              Dog
            </label>
            <label className="flex items-center gap-2 text-sm text-slate-900">
              <input
                type="radio"
                name="pet_type"
                value="cat"
                checked={petType === "cat"}
                onChange={() => setPetType("cat")}
                className="accent-teal-700"
              />
              Cat
            </label>
          </div>
        </fieldset>
      )}

      <div>
        <label htmlFor="coverage_type" className={labelClass}>
          Coverage
        </label>
        <select
          id="coverage_type"
          name="coverage_type"
          required
          className={`${inputClass} bg-white`}
        >
          {coverageOptions.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="monthly_premium" className={labelClass}>
          Monthly premium (USD)
        </label>
        <input
          id="monthly_premium"
          name="monthly_premium"
          type="number"
          inputMode="decimal"
          required
          min={5}
          max={2000}
          step="0.01"
          placeholder="150"
          className={inputClass}
        />
        <p className="mt-1 text-xs leading-relaxed text-slate-500">
          What you pay each month for this policy, in US dollars.
        </p>
      </div>

      <div>
        <label htmlFor="state" className={labelClass}>
          State (optional)
        </label>
        <select
          id="state"
          name="state"
          className={`${inputClass} bg-white`}
          defaultValue=""
        >
          <option value="">Prefer not to say</option>
          {US_STATES.map((state) => (
            <option key={state.code} value={state.code}>
              {state.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="age_band" className={labelClass}>
          Your age (optional)
        </label>
        <select
          id="age_band"
          name="age_band"
          className={`${inputClass} bg-white`}
          defaultValue=""
        >
          <option value="">Prefer not to say</option>
          {AGE_BANDS.map((band) => (
            <option key={band} value={band}>
              {band}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="company" className={labelClass}>
          Insurance company (optional)
        </label>
        <input
          id="company"
          name="company"
          type="text"
          maxLength={80}
          autoComplete="off"
          placeholder="Example: GEICO"
          className={inputClass}
        />
      </div>

      {status === "error" && (
        <p role="alert" className="text-sm font-bold text-red-700">
          {errorMessage}
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="rounded-lg bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800 disabled:opacity-60"
      >
        {status === "sending" ? "Sharing…" : "Share my rate"}
      </button>
    </form>
  );
}
