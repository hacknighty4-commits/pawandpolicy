import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Start Here",
  description:
    "New to car insurance, pet insurance, or the US? Pick your path and follow the guides in order. Plain English, no jargon, no quotes.",
  alternates: { canonical: "/start-here" },
};

type PathLink = { href: string; label: string; download?: boolean };

type Path = {
  id: string;
  title: string;
  intro: string;
  links: PathLink[];
};

const PATHS: Path[] = [
  {
    id: "new-drivers",
    title: "New driver, just got a car",
    intro:
      "You just got your license and your first car, and now everyone is telling you that you need insurance. Start with the basics, then check what it will cost.",
    links: [
      {
        href: "/new-driver-insurance-checklist.pdf",
        label: "New Driver Insurance Checklist (free PDF)",
        download: true,
      },
      {
        href: "/auto/how-to-get-car-insurance-for-the-first-time",
        label: "How to get car insurance for the first time",
      },
      {
        href: "/auto/liability-vs-full-coverage-new-driver",
        label: "Liability vs. full coverage for a new driver",
      },
      {
        href: "/tools/car-insurance-cost-estimator",
        label: "Car insurance cost estimator",
      },
      {
        href: "/auto/how-much-is-car-insurance-for-a-19-year-old",
        label: "How much is car insurance for a 19-year-old?",
      },
    ],
  },
  {
    id: "new-pet-owners",
    title: "New pet owner",
    intro:
      "You just adopted a dog or a cat, and the vet bills are already adding up. Learn what pet insurance covers, whether it is worth it, and what it usually costs.",
    links: [
      {
        href: "/pet/is-pet-insurance-worth-it-for-a-puppy",
        label: "Is pet insurance worth it for a puppy?",
      },
      {
        href: "/pet/how-much-is-pet-insurance-for-a-dog",
        label: "How much is pet insurance for a dog?",
      },
      {
        href: "/tools/pet-vet-bill-calculator",
        label: "Pet vet bill calculator",
      },
      {
        href: "/pet/how-much-is-pet-insurance-for-a-cat",
        label: "How much is pet insurance for a cat?",
      },
    ],
  },
  {
    id: "new-residents",
    title: "New to the US",
    intro:
      "Insurance in the United States works differently from most other countries. These guides explain the system from zero, including what to do if you do not have a US license yet.",
    links: [
      {
        href: "/auto/can-i-get-car-insurance-without-us-drivers-license",
        label: "Can I get car insurance without a US driver's license?",
      },
      {
        href: "/auto/car-insurance-no-credit-history",
        label: "Car insurance with no credit history",
      },
      {
        href: "/auto/what-is-liability-car-insurance",
        label: "What is liability car insurance?",
      },
      {
        href: "/glossary",
        label: "Insurance glossary: every term in plain English",
      },
    ],
  },
];

export default function StartHerePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-12">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Start Here
      </h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">
        Insurance in the United States is confusing, and most guides assume
        you already know the words. This page does not. Pick the path that
        sounds like you and follow the guides in order.
      </p>

      <div className="mt-8 grid gap-6 md:grid-cols-3">
        {PATHS.map((path) => (
          <article
            key={path.title}
            id={path.id}
            className="flex flex-col rounded-xl border border-slate-200 bg-white p-5"
          >
            <h2 className="text-lg font-bold text-slate-900">{path.title}</h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">
              {path.intro}
            </p>
            <ul className="mt-4 space-y-2">
              {path.links.map((link) => (
                <li key={link.href}>
                  {link.download ? (
                    <a
                      href={link.href}
                      download
                      className="text-sm font-medium text-teal-700 hover:underline"
                    >
                      {link.label} ↓
                    </a>
                  ) : (
                    <Link
                      href={link.href}
                      className="text-sm font-medium text-teal-700 hover:underline"
                    >
                      {link.label} →
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <div className="prose prose-slate mt-10 max-w-none prose-headings:font-bold prose-headings:text-slate-900">
        <h2>Not sure which path fits?</h2>
        <p>
          Browse all car insurance guides on the{" "}
          <Link
            href="/auto"
            className="font-medium text-teal-700 hover:underline"
          >
            auto insurance hub
          </Link>{" "}
          or all pet insurance guides on the{" "}
          <Link
            href="/pet"
            className="font-medium text-teal-700 hover:underline"
          >
            pet insurance hub
          </Link>
          . Looking for one state or one breed? Try the{" "}
          <Link
            href="/states"
            className="font-medium text-teal-700 hover:underline"
          >
            state guides
          </Link>{" "}
          or the{" "}
          <Link
            href="/breeds"
            className="font-medium text-teal-700 hover:underline"
          >
            breed guides
          </Link>
          . And if a word does not make sense, the{" "}
          <Link
            href="/glossary"
            className="font-medium text-teal-700 hover:underline"
          >
            glossary
          </Link>{" "}
          explains it in plain English. To see how we research prices, read{" "}
          <Link
            href="/how-we-research"
            className="font-medium text-teal-700 hover:underline"
          >
            How We Research
          </Link>
          .
        </p>
        <p>
          Help other readers:{" "}
          <Link
            href="/share-your-rate"
            className="font-medium text-teal-700 hover:underline"
          >
            share what you pay for insurance
          </Link>
          . It takes less than a minute, and it is completely anonymous.
        </p>
        <p>
          Remember: everything here is an educational estimate, never a
          quote. Always compare real quotes before you buy.
        </p>
      </div>
    </div>
  );
}
