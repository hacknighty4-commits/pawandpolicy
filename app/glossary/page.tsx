import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "Insurance Glossary",
  description:
    "Plain-English definitions of the insurance words beginners meet first: deductible, premium, liability, full coverage, waiting period, and more.",
  alternates: { canonical: "/glossary" },
};

type Term = {
  term: string;
  definition: ReactNode;
  /** Plain-text definition for DefinedTerm schema, when the visible
   * definition contains a link. Must match the visible wording. */
  schemaText?: string;
};

const TERMS: Term[] = [
  {
    term: "Deductible",
    definition:
      "The amount you pay out of your own pocket before your insurance starts paying on a claim. A higher deductible usually means a lower monthly premium, but it also means you pay more when something goes wrong.",
  },
  {
    term: "Premium",
    definition:
      "The amount you pay for insurance, usually every month. You pay the premium whether or not you ever file a claim. It is the price of having the coverage.",
  },
  {
    term: "Liability coverage",
    definition: (
      <>
        Coverage that pays for damage or injuries you cause to other people
        or their property. It does not pay to fix your own car. Every US
        state requires at least some liability coverage.{" "}
        <Link
          href="/auto/what-is-liability-car-insurance"
          className="font-medium text-teal-700 hover:underline"
        >
          See: what is liability car insurance →
        </Link>
      </>
    ),
    schemaText:
      "Coverage that pays for damage or injuries you cause to other people or their property. It does not pay to fix your own car. Every US state requires at least some liability coverage.",
  },
  {
    term: "Full coverage",
    definition: (
      <>
        A common name for a car insurance package that combines liability
        coverage with collision and comprehensive coverage. It is not one
        single policy type, and it does not cover literally everything.{" "}
        <Link
          href="/auto/what-is-full-coverage-car-insurance"
          className="font-medium text-teal-700 hover:underline"
        >
          See: what is full coverage car insurance →
        </Link>
      </>
    ),
    schemaText:
      "A common name for a car insurance package that combines liability coverage with collision and comprehensive coverage. It is not one single policy type, and it does not cover literally everything.",
  },
  {
    term: "Collision coverage",
    definition:
      "Coverage that pays to repair or replace your own car after a crash with another vehicle or an object, such as a fence or a pole. It applies no matter who caused the crash.",
  },
  {
    term: "Comprehensive coverage",
    definition:
      "Coverage that pays to repair or replace your car after damage that is not a crash, for example theft, fire, hail, a fallen tree, or hitting an animal.",
  },
  {
    term: "Claim",
    definition:
      "A formal request you make to your insurer asking it to pay for a covered loss, such as a car accident or a vet visit. You file a claim, the insurer reviews it, and then it pays what the policy covers.",
  },
  {
    term: "Quote",
    definition:
      "A price estimate an insurer gives you for a policy, based on your information. A quote is not a final price. The insurer can change it after underwriting, and it is not the same as buying the policy.",
  },
  {
    term: "Policy",
    definition:
      "The contract between you and the insurer. It states what is covered, what is not covered, your coverage limits, your deductible, and your premium.",
  },
  {
    term: "Underwriting",
    definition:
      "The process an insurer uses to decide whether to insure you and what price to charge. For car insurance this includes your driving record, age, location, and car; for pet insurance it includes your pet's age, breed, and health history.",
  },
  {
    term: "Coverage limit",
    definition:
      "The maximum amount your insurer will pay for a covered claim. If a bill is higher than the limit, you pay the rest yourself. Limits can be per claim, per year, or per lifetime, depending on the policy.",
  },
  {
    term: "Out-of-pocket",
    definition:
      "Money you pay yourself, beyond what insurance covers. Your deductible, copays, and any amount above your coverage limit are all out-of-pocket costs.",
  },
  {
    term: "Copay / coinsurance (pet)",
    definition:
      "Your share of a vet bill after the deductible. A copay is a fixed amount, while coinsurance is a percentage. For example, with 20% coinsurance on a $1,000 bill, you pay $200 and the insurer pays $800. Pet insurance almost always uses coinsurance, shown as a reimbursement rate.",
  },
  {
    term: "Waiting period",
    definition:
      "The time after a policy starts during which the insurer will not pay claims. For pet insurance this is often a few days for accidents and about two weeks for illnesses. Anything that happens during the waiting period is not covered.",
  },
  {
    term: "Pre-existing condition",
    definition:
      "A health problem your pet had, or showed signs of, before the policy started. Pet insurers generally do not cover pre-existing conditions, which is why enrolling a young, healthy pet usually costs less.",
  },
  {
    term: "Reimbursement rate",
    definition:
      "The percentage of a covered vet bill the insurer pays back to you, after your deductible. Common rates are 70%, 80%, or 90%. A higher reimbursement rate means a higher premium.",
  },
  {
    term: "Annual limit",
    definition:
      "The most a pet insurer will pay in one policy year. Once claims reach the annual limit, you pay the rest of that year's bills yourself until the policy renews.",
  },
  {
    term: "Accident-only",
    definition: (
      <>
        A pet insurance plan that covers only injuries from accidents, such
        as broken bones or swallowed objects. It does not cover illnesses.
        It is the cheapest type of pet insurance.{" "}
        <Link
          href="/pet/accident-only-vs-accident-and-illness-pet-insurance"
          className="font-medium text-teal-700 hover:underline"
        >
          See: accident-only vs. accident-and-illness →
        </Link>
      </>
    ),
    schemaText:
      "A pet insurance plan that covers only injuries from accidents, such as broken bones or swallowed objects. It does not cover illnesses. It is the cheapest type of pet insurance.",
  },
  {
    term: "Accident-and-illness",
    definition: (
      <>
        A pet insurance plan that covers both accidents and illnesses, such
        as infections, cancer, and chronic disease. It costs more than
        accident-only coverage, but it covers far more of what actually
        sends pets to the vet.{" "}
        <Link
          href="/pet/accident-only-vs-accident-and-illness-pet-insurance"
          className="font-medium text-teal-700 hover:underline"
        >
          See: accident-only vs. accident-and-illness →
        </Link>
      </>
    ),
    schemaText:
      "A pet insurance plan that covers both accidents and illnesses, such as infections, cancer, and chronic disease. It costs more than accident-only coverage, but it covers far more of what actually sends pets to the vet.",
  },
  {
    term: "Telematics",
    definition:
      "A program where the insurer tracks how you drive, through a phone app or a small device in the car, and sets your price based on your actual driving. Safe drivers can save money; hard braking and speeding can raise the price.",
  },
  {
    term: "Bundling",
    definition:
      "Buying two or more policies from the same insurer, such as car insurance and renters insurance. Insurers often give a discount for bundling, but the bundled price is not always the cheapest option, so compare it with separate policies.",
  },
  {
    term: "SR-22",
    definition:
      "A form your insurer files with the state to prove you carry the required liability coverage. It is not a type of insurance. It is usually required after a DUI, driving without insurance, or a serious violation, and it makes car insurance much more expensive.",
  },
];

const GLOSSARY_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "DefinedTermSet",
  name: "Paw & Policy Insurance Glossary",
  url: `${SITE_URL}/glossary`,
  hasDefinedTerm: TERMS.map((item) => ({
    "@type": "DefinedTerm",
    name: item.term,
    description:
      item.schemaText ??
      (typeof item.definition === "string" ? item.definition : item.term),
    inDefinedTermSet: `${SITE_URL}/glossary`,
  })),
};

export default function GlossaryPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(GLOSSARY_JSON_LD) }}
      />
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Insurance Glossary
      </h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">
        Insurance has its own language, and most guides use it without
        explaining it. Here are the words beginners meet first, in plain
        English: no jargon, no fine print.
      </p>

      <dl className="mt-8 space-y-4">
        {TERMS.map((item) => (
          <div
            key={item.term}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <dt className="text-lg font-bold text-slate-900">{item.term}</dt>
            <dd className="mt-1 text-sm leading-relaxed text-slate-600">
              {item.definition}
            </dd>
          </div>
        ))}
      </dl>

      <p className="mt-8 text-sm leading-relaxed text-slate-600">
        Still confused by a word in one of our guides? Email us at{" "}
        <a
          href="mailto:hello@pawandpolicy.com"
          className="font-medium text-teal-700 hover:underline"
        >
          hello@pawandpolicy.com
        </a>{" "}
        and we will add it here.
      </p>
    </div>
  );
}
