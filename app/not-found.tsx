import type { Metadata } from "next";
import Link from "next/link";
import SearchBox from "@/components/SearchBox";

export const metadata: Metadata = {
  title: "Page Not Found",
  description:
    "That page does not exist on Paw & Policy. Search our guides or pick one of the pages below.",
};

// Next.js renders this page for any URL that does not match a route.
// It reuses the site search so a lost visitor can find a guide, and
// links to the main hubs instead of leaving them at a dead end.
export default function NotFoundPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-12">
      <p className="text-sm font-bold uppercase tracking-wide text-brand-navy">
        404 — Page not found
      </p>
      <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        We could not find that page
      </h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">
        The link may be mistyped, or the guide may have moved. Try searching
        for what you need — for example &ldquo;Texas&rdquo;, &ldquo;Golden
        Retriever&rdquo;, or &ldquo;full coverage&rdquo;.
      </p>

      <div className="mt-6 max-w-xl">
        <SearchBox />
      </div>

      <h2 className="mt-10 text-xl font-bold tracking-tight text-slate-900">
        Or start from here
      </h2>
      <ul className="mt-4 grid gap-4 sm:grid-cols-2">
        {[
          { href: "/", label: "Homepage", blurb: "All guides, tools, and hubs." },
          {
            href: "/auto",
            label: "Auto Insurance Guides",
            blurb: "Costs, coverage, and discounts for new drivers.",
          },
          {
            href: "/pet",
            label: "Pet Insurance Guides",
            blurb: "Costs and plans for dogs, cats, and puppies.",
          },
          {
            href: "/tools",
            label: "Free Insurance Cost Tools",
            blurb: "Estimate your premium, vet bills, and coverage needs.",
          },
          {
            href: "/states",
            label: "Car Insurance by State",
            blurb: "Texas, Florida, Ohio, and California guides.",
          },
          {
            href: "/breeds",
            label: "Pet Insurance by Breed",
            blurb: "Golden Retrievers and cats.",
          },
        ].map((item) => (
          <li
            key={item.href}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <Link
              href={item.href}
              className="text-lg font-bold text-brand-navy hover:underline"
            >
              {item.label}
            </Link>
            <p className="mt-1 text-sm leading-relaxed text-slate-600">
              {item.blurb}
            </p>
          </li>
        ))}
      </ul>

      <p className="mt-8 text-sm leading-relaxed text-slate-600">
        Still stuck?{" "}
        <Link
          href="/contact"
          className="font-semibold text-brand-navy hover:underline"
        >
          Contact us
        </Link>{" "}
        and tell us what you were looking for.
      </p>
    </div>
  );
}
