import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdPlaceholder from "@/components/AdPlaceholder";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getArticleMeta } from "@/lib/articles";

interface StateHub {
  name: string;
  title: string;
  description: string;
  intro: string;
  articleSlugs: string[];
}

const STATE_HUBS: Record<string, StateHub> = {
  texas: {
    name: "Texas",
    title: "Car Insurance in Texas for New Drivers",
    description:
      "What car insurance costs for a 19-year-old in Texas, the cheapest options for new drivers, and how to pay less.",
    intro:
      "Texas has its own minimum coverage rules, and prices for young drivers run higher than the national average. These guides break down what a 19-year-old pays in Texas and how new drivers can lower the bill.",
    articleSlugs: [
      "cheapest-car-insurance-for-new-drivers-in-texas",
      "how-much-is-car-insurance-for-a-19-year-old-in-texas",
    ],
  },
  florida: {
    name: "Florida",
    title: "Car Insurance in Florida for New Drivers",
    description:
      "What car insurance costs for a 19-year-old in Florida, the cheapest options for new drivers, and how to pay less.",
    intro:
      "Florida is one of the most expensive states for new drivers, with its own no-fault rules and PIP requirement. These guides break down what a 19-year-old pays in Florida and how new drivers can lower the bill.",
    articleSlugs: [
      "cheapest-car-insurance-for-new-drivers-in-florida",
      "how-much-is-car-insurance-for-a-19-year-old-in-florida",
    ],
  },
  ohio: {
    name: "Ohio",
    title: "Car Insurance in Ohio for New Drivers",
    description:
      "What car insurance costs for a 19-year-old in Ohio, the cheapest options for new drivers, and the discounts that actually work.",
    intro:
      "Ohio is one of the cheapest states for new drivers, but prices still vary a lot by coverage and company. These guides break down what a 19-year-old pays in Ohio and where the cheapest options are.",
    articleSlugs: [
      "cheapest-car-insurance-for-new-drivers-in-ohio",
      "how-much-is-car-insurance-for-a-19-year-old-in-ohio",
    ],
  },
  california: {
    name: "California",
    title: "Car Insurance in California for New Drivers",
    description:
      "What car insurance costs for a 19-year-old in California, the state minimum, and how new drivers can pay less.",
    intro:
      "California is among the most expensive states for young drivers, and it has its own rules, including a ban on using credit scores to set prices. This guide breaks down what a 19-year-old pays in California and how to pay less.",
    articleSlugs: [
      "how-much-is-car-insurance-for-a-19-year-old-in-california",
    ],
  },
};

const ALSO_USEFUL_SLUGS = [
  "liability-vs-full-coverage-new-driver",
  "how-to-get-car-insurance-for-the-first-time",
];

type PageProps = {
  params: Promise<{ state: string }>;
};

export function generateStaticParams() {
  return Object.keys(STATE_HUBS).map((state) => ({ state }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { state } = await params;
  const hub = STATE_HUBS[state];
  if (!hub) {
    return { title: "State not found" };
  }
  return {
    title: hub.title,
    description: hub.description,
    alternates: { canonical: `/states/${state}` },
  };
}

export default async function StateHubPage({ params }: PageProps) {
  const { state } = await params;
  const hub = STATE_HUBS[state];
  if (!hub) notFound();

  const articles = hub.articleSlugs
    .map((slug) => getArticleMeta("auto", slug))
    .filter((meta): meta is NonNullable<typeof meta> => meta !== null);

  const alsoUseful = ALSO_USEFUL_SLUGS.map((slug) =>
    getArticleMeta("auto", slug),
  ).filter((meta): meta is NonNullable<typeof meta> => meta !== null);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-12">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Car Insurance by State", href: "/states" },
          { label: hub.name },
        ]}
      />
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        {hub.title}
      </h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">
        {hub.intro}
      </p>

      <AdPlaceholder slot="header" className="mt-8" />

      <ul className="mt-8 space-y-4">
        {articles.map((article) => (
          <li
            key={article.slug}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <Link
              href={`/auto/${article.slug}`}
              className="text-lg font-bold text-teal-700 hover:underline"
            >
              {article.title}
            </Link>
            {article.description && (
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {article.description}
              </p>
            )}
            {article.date && (
              <p className="mt-2 text-xs text-slate-500">
                Published {article.date}
              </p>
            )}
          </li>
        ))}
      </ul>

      <h2 className="mt-10 text-xl font-bold tracking-tight text-slate-900">
        Also useful
      </h2>
      <ul className="mt-4 space-y-4">
        {alsoUseful.map((article) => (
          <li
            key={article.slug}
            className="rounded-xl border border-slate-200 bg-white p-5"
          >
            <Link
              href={`/auto/${article.slug}`}
              className="text-lg font-bold text-teal-700 hover:underline"
            >
              {article.title}
            </Link>
            {article.description && (
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                {article.description}
              </p>
            )}
          </li>
        ))}
      </ul>

      <p className="mt-8 text-sm leading-relaxed text-slate-600">
        <Link href="/states" className="font-semibold text-teal-700 hover:underline">
          Browse all states
        </Link>{" "}
        or see all{" "}
        <Link href="/auto" className="font-semibold text-teal-700 hover:underline">
          auto insurance guides
        </Link>
        .
      </p>

      <aside className="mt-10 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
        <strong>Remember:</strong> prices on this site are average estimates
        from public sources, not quotes. Your real premium depends on your
        age, state, car, and driving history.
      </aside>
    </div>
  );
}
