import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Breadcrumbs from "@/components/Breadcrumbs";

export const metadata: Metadata = {
  title: "Free Insurance Cost Tools",
  description:
    "Free tools to estimate your car insurance premium, your vet bills, how much coverage you actually need, and the cheapest typical price for your profile before you compare quotes.",
  alternates: { canonical: "/tools" },
};

// Tool pages are built by the calculator task. This hub lists the four
// tools; each card links to its tool page once it exists.
// Icons are small inline SVGs (no new assets); each one is decorative
// (aria-hidden) because the card title already names the tool.
const TOOL_ICONS: Record<string, ReactNode> = {
  "car-insurance-cost-estimator": (
    <svg
      className="h-8 w-8 text-teal-700"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
      aria-hidden="true"
    >
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path strokeLinecap="round" d="M8.5 7h7" />
      <path strokeLinecap="round" d="M8.5 12h.01M12 12h.01M15.5 12h.01M8.5 15.5h.01M12 15.5h.01M15.5 15.5h.01" />
    </svg>
  ),
  "pet-vet-bill-calculator": (
    <svg
      className="h-8 w-8 text-teal-700"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
      aria-hidden="true"
    >
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path strokeLinecap="round" d="M8.5 7h7" />
      <circle cx="10" cy="12.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="14" cy="12.5" r="1" fill="currentColor" stroke="none" />
      <circle cx="10" cy="16" r="1" fill="currentColor" stroke="none" />
      <circle cx="14" cy="16" r="1" fill="currentColor" stroke="none" />
    </svg>
  ),
  "coverage-needs-calculator": (
    <svg
      className="h-8 w-8 text-teal-700"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
      aria-hidden="true"
    >
      <rect x="5" y="3" width="14" height="18" rx="2" />
      <path strokeLinecap="round" d="M8.5 7h7" />
      <path strokeLinecap="round" strokeLinejoin="round" d="m8.5 12 1.2 1.2L12 11" />
      <path strokeLinecap="round" strokeLinejoin="round" d="m8.5 16 1.2 1.2L12 15" />
      <path strokeLinecap="round" d="M14 12.5h2M14 16.5h2" />
    </svg>
  ),
  "find-your-cheapest-insurance": (
    <svg
      className="h-8 w-8 text-teal-700"
      fill="none"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth={1.8}
      aria-hidden="true"
    >
      <circle cx="11" cy="11" r="6" />
      <path strokeLinecap="round" d="m15.5 15.5 4 4" />
      <path strokeLinecap="round" d="M8.5 11h5" />
    </svg>
  ),
};

const TOOLS = [
  {
    slug: "car-insurance-cost-estimator",
    title: "Car Insurance Cost Estimator",
    description:
      "Enter your age, state, car, and coverage to estimate your monthly premium from reference data. An estimate, not a quote.",
    status: "live" as const,
  },
  {
    slug: "pet-vet-bill-calculator",
    title: "Pet Vet Bill Calculator",
    description:
      "Estimate common vet bills for your pet's breed and age, and compare them with the cost of insurance.",
    status: "live" as const,
  },
  {
    slug: "coverage-needs-calculator",
    title: "Coverage Needs Calculator",
    description:
      "Answer a few questions about your state, car, and assets to get a recommended coverage level. Educational guidance, not financial advice.",
    status: "live" as const,
  },
  {
    slug: "find-your-cheapest-insurance",
    title: "Find Your Cheapest Insurance",
    description:
      "Answer three questions about your state or pet, age group, and coverage to see the cheapest typical monthly price from reference data. An estimate, not a quote.",
    status: "live" as const,
  },
];

export default function ToolsHubPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-12">
      <Breadcrumbs
        items={[{ label: "Home", href: "/" }, { label: "Tools" }]}
      />
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Free Insurance Cost Tools
      </h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">
        Estimate your costs before you talk to any insurer. Every tool gives
        an educational estimate from reference data, never a quote.
      </p>

      <div className="mt-8 grid gap-4 sm:grid-cols-3">
        {TOOLS.map((tool) => (
          <article
            key={tool.slug}
            className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-0.5 hover:border-teal-700 hover:shadow-md"
          >
            <span aria-hidden="true" className="mb-3 block">
              {TOOL_ICONS[tool.slug]}
            </span>
            <span
              className={
                tool.status === "live"
                  ? "inline-flex w-fit rounded-full bg-teal-50 px-2.5 py-1 text-xs font-bold text-teal-700"
                  : "inline-flex w-fit rounded-full bg-amber-100 px-2.5 py-1 text-xs font-bold text-amber-800"
              }
            >
              {tool.status === "live" ? "Available" : "Coming soon"}
            </span>
            <h2 className="mt-3 text-lg font-bold text-slate-900">
              {tool.title}
            </h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
              {tool.description}
            </p>
            {tool.status === "live" ? (
              <Link
                href={`/tools/${tool.slug}`}
                className="mt-4 text-sm font-bold text-teal-700 hover:underline"
              >
                Open tool →
              </Link>
            ) : (
              <span
                aria-disabled="true"
                className="mt-4 text-sm font-bold text-slate-600"
              >
                Open tool →
              </span>
            )}
          </article>
        ))}
      </div>

      <p className="mt-8 text-sm leading-relaxed text-slate-600">
        Not sure where to start?{" "}
        <Link
          href="/start-here"
          className="font-semibold text-teal-700 hover:underline"
        >
          Start with our beginner guides →
        </Link>
      </p>

      <p className="mt-4 text-sm leading-relaxed text-slate-600">
        Help other readers:{" "}
        <Link
          href="/share-your-rate"
          className="font-semibold text-teal-700 hover:underline"
        >
          share what you pay for insurance →
        </Link>{" "}
        It is anonymous and takes less than a minute.
      </p>

      <aside className="mt-10 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
        <strong>Good to know:</strong> our tools estimate costs from public
        reference data. They cannot predict what any insurer will charge you.
        Always compare real quotes before you buy.
      </aside>
    </div>
  );
}
