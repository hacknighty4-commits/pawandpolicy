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
  guide: string[];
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
    guide: [
      "Start with the cost guide if you are budgeting for a puppy or a young adult Golden. It puts a typical accident and illness plan at about $54 to $63 a month, based on 2026 figures from Pet Insurance Review and Money.com that we reviewed on December 5, 2026. That is above the $43 to $70 range we use for dogs overall, which is exactly why breed matters: a Golden is not priced like a small mixed breed, and a quote that looks cheap at first may use a low annual limit or a high deductible.",
      "Cancer and hip dysplasia are the two risks to check before you compare prices. Ask whether hereditary conditions are covered, how long the waiting period is, and whether exam fees are included or sold as an add-on. The Morris Animal Foundation Golden Retriever Lifetime Study is one reason owners take the cancer risk seriously, so a plan that excludes hereditary illness can leave out the very bills you bought it for.",
      "A practical order is: read the cost guide, compare the plan shortlist, then run your own numbers in the pet vet bill calculator. If your Golden is already older or has a diagnosis on record, read the pre-existing condition rules in each guide before you apply, because a new policy will not pay for a problem your vet has already documented.",
    ],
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
    guide: [
      "Labradors sit in the middle of the dog price range, but the spread between sources is wide, so this hub explains which number fits which dog. For a young Labrador, our verified range is about $45 to $65 a month for accident and illness cover. Pawlicy Advisor put the median quoted premium at $63.52 a month on October 15, 2026, while Lemonade published lower averages for younger dogs in data analyzed in October 2025 and updated on October 5, 2026. Age explains much of the gap.",
      "The health checks that matter most for Labs are hips, elbows, and cruciate ligament injuries, plus the weight gain that makes joint problems worse. When you compare plans, look for hereditary condition cover, a waiting period you can live with, and clear rules on bilateral conditions, where a problem in one leg can affect cover for the other.",
      "Use the best plans guide as your shortlist, then test the maths with the pet vet bill calculator using your Lab age and weight. If you are choosing between accident-only and full accident and illness cover, read that comparison next, because a ligament injury is an accident while hip dysplasia is an illness, and the cheaper plan may only pay for one of them.",
    ],
    articleSlugs: ["best-pet-insurance-for-labrador"],
  },
  beagle: {
    name: "Beagles",
    title: "Pet Insurance for Beagles",
    description:
      "What pet insurance costs for a Beagle, which plans cover the health problems Beagles are most likely to develop, and how to compare them.",
    intro:
      "Beagles are friendly, sturdy, medium-sized dogs, but their long ears invite infections and the breed has a higher risk of epilepsy. These guides break down what insurance costs for a Beagle and which plans are worth comparing.",
    guide: [
      "Beagles are usually cheaper to insure than the big retriever breeds, especially while they are young. Lemonade average premiums from its own accident and illness policy data, analyzed in October 2025, put a young Beagle at about $40 to $55 a month. Compare.com, updated June 1, 2026, put the all-age average nearer $65 a month, because premiums climb as the dog gets older. Both numbers can be right; they describe different ages.",
      "The breed details worth checking are ear infections, epilepsy medication, and weight. Long ears trap moisture, so repeated ear treatment is a common claim, and some plans treat a recurring ear problem as one condition or as a pre-existing condition after the first episode. Read those definitions before you buy, not after the second vet visit.",
      "Start with the Beagle cost guide for the age curve and company averages, then use the pet vet bill calculator to see how a year of ear treatment compares with a year of premiums. If your Beagle is a rescue with an unknown history, the accident-only versus accident and illness guide will help you decide how much cover is sensible while you learn their health.",
    ],
    articleSlugs: ["how-much-is-pet-insurance-for-a-beagle"],
  },
  "maine-coon": {
    name: "Maine Coons",
    title: "Pet Insurance for Maine Coon Cats",
    description:
      "What pet insurance costs for a Maine Coon cat, why the annual limit changes the price so much, and which breed health risks to check before you buy.",
    intro:
      "Maine Coons are gentle giants with a few well-known genetic risks, and insurers price them a step above the average cat. These guides break down what cover costs and which policy details matter most for the breed.",
    guide: [
      "The first thing to understand about Maine Coon prices is the annual limit, because it moves the premium more than almost any other setting. Insurify cost data for 2026, updated May 31, 2026, puts an adult Maine Coon at $30 a month with a $5,000 annual limit and $58 a month with unlimited coverage, against $23 a month for the average cat in the same data. Our cost guide explains why removing the cap nearly doubles the price, and when that extra cover earns its keep.",
      "Company averages also spread widely. MoneyGeek 2026 figures for the breed run from $29 a month at ASPCA to $48 at Spot, while Spot own policyholder data for 2025 shows an average premium of $36.75 a month across mixed accident-only and accident and illness plans. Those numbers describe different plan mixes, so compare quotes with identical limits, deductibles, and reimbursement rates before you judge any company cheap or expensive.",
      "For health, check hereditary condition wording first, especially hypertrophic cardiomyopathy, a heart condition the breed is predisposed to, plus hip dysplasia and spinal muscular atrophy. Enroll while your Maine Coon is young and healthy so nothing is on record as pre-existing, then use the pet vet bill calculator to test a year of premiums against one large emergency bill.",
    ],
    articleSlugs: ["how-much-is-pet-insurance-for-a-maine-coon"],
  },
  cats: {
    name: "Cats",
    title: "Pet Insurance for Cats",
    description:
      "What pet insurance costs for a cat, what it covers, and how to pick a plan that fits your cat and your budget.",
    intro:
      "Cats are cheaper to insure than most dogs, but one emergency can still cost thousands. These guides break down what cat insurance costs, what it covers, and how to pick the right plan.",
    guide: [
      "Cats are the cheapest pets to insure on this site, but the headline number needs care. Insurify median premiums from more than 250,000 quotes in 2026 put a typical cat plan near $23 a month, while average premiums reported by the North American Pet Health Insurance Association in 2026 are higher, around $32 to $36 a month. A median and an average describe different groups of cats, so our guides show both instead of picking the smaller one.",
      "Indoor cats still face kidney disease, diabetes, dental problems, and the occasional swallowed object that needs surgery. When you compare plans, check whether dental illness is included, whether exam fees are covered, and how the plan treats conditions that appear in the first weeks after signup.",
      "Read the cost guide first if you want the price by age, or the best plans guide if you already know you want cover and need a shortlist. Then use the pet vet bill calculator with your cat age to sanity check the premium against one emergency visit. If money is tight, the accident-only comparison shows what you give up for the lower price.",
    ],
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

      <div className="mt-6 max-w-3xl space-y-4 leading-relaxed text-slate-600">
        {hub.guide.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
              <p>
          Ready to run your own numbers? Try the{" "}
          <Link href="/tools/pet-vet-bill-calculator" className="font-semibold text-teal-700 hover:underline">
            pet vet bill calculator
          </Link>
          .
        </p>
      </div>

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
