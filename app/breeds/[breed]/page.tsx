import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import AdPlaceholder from "@/components/AdPlaceholder";
import Breadcrumbs from "@/components/Breadcrumbs";
import { getArticleMeta } from "@/lib/articles";

interface BreedHub {
  name: string;
  title: string;
  description: string;
  intro: string;
  articleSlugs: string[];
}

const BREED_HUBS: Record<string, BreedHub> = {
  "golden-retriever": {
    name: "Golden Retrievers",
    title: "Pet Insurance for Golden Retrievers",
    description:
      "What pet insurance costs for a Golden Retriever, which plans cover the health problems Goldens are most likely to develop, and how to compare them.",
    intro:
      "Golden Retrievers are wonderful family dogs, but they are prone to expensive health problems like cancer and hip dysplasia. These guides break down what insurance costs for a Golden and which plans are worth comparing.",
    articleSlugs: [
      "how-much-is-pet-insurance-for-golden-retriever",
      "best-pet-insurance-for-golden-retriever",
    ],
  },
  "labrador-retriever": {
    name: "Labrador Retrievers",
    title: "Pet Insurance for Labrador Retrievers",
    description:
      "What pet insurance costs for a Labrador Retriever, which plans cover the health problems Labradors are most likely to develop, and how to compare them.",
    intro:
      "Labrador Retrievers are wonderful family dogs, but they are prone to expensive health problems like hip dysplasia and cruciate ligament injuries. These guides break down what insurance costs for a Labrador and which plans are worth comparing.",
    articleSlugs: ["best-pet-insurance-for-labrador"],
  },
  beagle: {
    name: "Beagles",
    title: "Pet Insurance for Beagles",
    description:
      "What pet insurance costs for a Beagle, which plans cover the health problems Beagles are most likely to develop, and how to compare them.",
    intro:
      "Beagles are friendly, sturdy, medium-sized dogs, but their long ears invite infections and the breed has a higher risk of epilepsy. These guides break down what insurance costs for a Beagle and which plans are worth comparing.",
    articleSlugs: ["how-much-is-pet-insurance-for-a-beagle"],
  },
  cats: {
    name: "Cats",
    title: "Pet Insurance for Cats",
    description:
      "What pet insurance costs for a cat, what it covers, and how to pick a plan that fits your cat and your budget.",
    intro:
      "Cats are cheaper to insure than most dogs, but one emergency can still cost thousands. These guides break down what cat insurance costs, what it covers, and how to pick the right plan.",
    articleSlugs: [
      "how-much-is-pet-insurance-for-a-cat",
      "best-pet-insurance-for-cats",
    ],
  },
};

const ALSO_USEFUL_SLUGS = [
  "accident-only-vs-accident-and-illness-pet-insurance",
  "is-pet-insurance-worth-it-for-a-puppy",
];

type PageProps = {
  params: Promise<{ breed: string }>;
};

export function generateStaticParams() {
  return Object.keys(BREED_HUBS).map((breed) => ({ breed }));
}

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { breed } = await params;
  const hub = BREED_HUBS[breed];
  if (!hub) {
    return { title: "Breed not found" };
  }
  return {
    title: hub.title,
    description: hub.description,
    alternates: { canonical: `/breeds/${breed}` },
  };
}

export default async function BreedHubPage({ params }: PageProps) {
  const { breed } = await params;
  const hub = BREED_HUBS[breed];
  if (!hub) notFound();

  const articles = hub.articleSlugs
    .map((slug) => getArticleMeta("pet", slug))
    .filter((meta): meta is NonNullable<typeof meta> => meta !== null);

  const alsoUseful = ALSO_USEFUL_SLUGS.map((slug) =>
    getArticleMeta("pet", slug),
  ).filter((meta): meta is NonNullable<typeof meta> => meta !== null);

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-12">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Pet Insurance by Breed", href: "/breeds" },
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
              href={`/pet/${article.slug}`}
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
              href={`/pet/${article.slug}`}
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
        <Link href="/breeds" className="font-semibold text-teal-700 hover:underline">
          Browse all breeds
        </Link>{" "}
        or see all{" "}
        <Link href="/pet" className="font-semibold text-teal-700 hover:underline">
          pet insurance guides
        </Link>
        .
      </p>

      <aside className="mt-10 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
        <strong>Remember:</strong> prices on this site are average estimates
        from public sources, not quotes. Your real premium depends on your
        pet&apos;s breed, age, and health history.
      </aside>
    </div>
  );
}
