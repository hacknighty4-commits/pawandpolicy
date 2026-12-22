import type { Metadata } from "next";
import Link from "next/link";
import AdPlaceholder from "@/components/AdPlaceholder";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getArticleSlugs, getArticleMeta } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Pet Insurance by Breed",
  description:
    "Pet insurance guides grouped by breed: Golden Retrievers, Labradors, Beagles, Maine Coons, and cats. See what coverage costs and which plan fits your pet.",
  alternates: { canonical: "/breeds" },
};

const BREEDS = [
  {
    slug: "golden-retriever",
    name: "Golden Retrievers",
    blurb:
      "What pet insurance costs for a Golden Retriever, and which plans cover the health problems Goldens are most likely to develop.",
  },
  {
    slug: "labrador-retriever",
    name: "Labrador Retrievers",
    blurb:
      "What pet insurance costs for a Labrador Retriever, and which plans cover the health problems Labradors are most likely to develop.",
  },
  {
    slug: "beagle",
    name: "Beagles",
    blurb:
      "What pet insurance costs for a Beagle, and which plans cover the ear infections and other health problems Beagles are most likely to develop.",
  },
  {
    slug: "maine-coon",
    name: "Maine Coons",
    blurb:
      "What pet insurance costs for a Maine Coon cat, why the annual limit moves the price so much, and which breed health risks to check first.",
  },
  {
    slug: "cats",
    name: "Cats",
    blurb:
      "What pet insurance costs for a cat, and how to pick a plan that covers the illnesses and emergencies cats actually face.",
  },
];

export default function BreedsIndexPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-12">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Pet Insurance by Breed" },
        ]}
      />
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Pet Insurance by Breed
      </h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">
        Pet insurance prices depend a lot on breed, because some breeds are
        more likely to develop expensive health problems than others. Pick
        your pet below to see guides written for owners like you.
      </p>

      <div className="mt-6 max-w-3xl space-y-4 leading-relaxed text-slate-600">
        <p>
          The breed pages below use verified 2026 price data with named
          sources, not a single national average pasted onto every pet. A
          young Beagle runs about $40 to $55 a month in Lemonade policy
          data analyzed in October 2025, a Golden Retriever about $54 to
          $63 in 2026 figures from Pet Insurance Review and Money.com, and
          a typical cat near $23 a month at the median in Insurify quote
          data from 2026. Those gaps are the point of grouping by breed.
        </p>
        <p>
          Each breed hub explains the health problems that drive the
          price, what to check in the policy wording, and which guide to
          read first. If you are still deciding whether insurance is worth
          it at all, start with the pet insurance guides, then come back
          here for your breed. The pet vet bill calculator linked from
          each hub lets you compare a year of premiums with one emergency
          bill for your own pet age.
        </p>
      </div>

      <AdPlaceholder slot="header" className="mt-8" />

      <ul className="mt-8 space-y-4">
        {BREEDS.map((breed) => (
          <li
            key={breed.slug}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <Link
              href={`/breeds/${breed.slug}`}
              className="text-lg font-bold text-teal-700 hover:underline"
            >
              Pet Insurance for {breed.name}
            </Link>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              {breed.blurb}
            </p>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-sm leading-relaxed text-slate-600">
        Looking for the basics first? Start with our{" "}
        <Link href="/pet" className="font-semibold text-teal-700 hover:underline">
          pet insurance guides
        </Link>
        .
      </p>
    </div>
  );
}
