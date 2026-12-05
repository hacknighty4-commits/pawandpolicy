// Card showing a pre-filled example from one of the site's own
// calculators, used near the bottom of an article. Styled like the
// estimator result box on the tool pages, with a CTA back to the tool.

import Link from "next/link";

interface CalculatorCardProps {
  tool: "auto" | "pet";
  inputs: string;
  result: string;
  resultNote?: string;
  href: string;
}

const TOOL_LABELS: Record<CalculatorCardProps["tool"], string> = {
  auto: "Car Insurance Cost Estimator",
  pet: "Pet Vet Bill Calculator",
};

export default function CalculatorCard({
  tool,
  inputs,
  result,
  resultNote,
  href,
}: CalculatorCardProps) {
  return (
    <div
      id="calculator-card"
      className="not-prose my-8 rounded-xl border border-slate-200 bg-brand-navy-tint p-5"
    >
      <p className="text-sm font-bold uppercase tracking-wide text-brand-navy">
        Your estimated cost
      </p>
      <p className="mt-1 text-xs font-bold uppercase tracking-wide text-brand-navy">
        {TOOL_LABELS[tool]}
      </p>
      <p className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900">
        {result}
      </p>
      <p className="mt-1 text-sm leading-relaxed text-slate-600">{inputs}</p>
      {resultNote && (
        <p className="mt-2 text-sm leading-relaxed text-slate-700">
          {resultNote}
        </p>
      )}
      <p className="mt-3 text-xs leading-relaxed text-slate-500">
        This is an educational estimate from reference data, not a quote or
        an offer of insurance. Your real price depends on your age, state,
        vehicle or pet, and history.
      </p>
      <Link
        href={href}
        className="mt-4 inline-block rounded-lg bg-brand-navy px-5 py-3 text-sm font-bold text-white hover:bg-brand-navy-dark"
      >
        Try Your Own Estimate →
      </Link>
    </div>
  );
}
