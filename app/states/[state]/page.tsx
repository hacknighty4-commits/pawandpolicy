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
  guide: string[];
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
    guide: [
      "Texas prices for a 19-year-old sit near the national middle, but the range is wide enough that the company matters more than the state average. Our verified figures put full coverage at about $312 to $342 a month for a 19-year-old, with liability-only cover around $196, based on 2026 rate data from NAIC and the Insurance Information Institute via MoneyGeek. The national full coverage average for the same age is about $359, so Texas is not the bargain many new drivers expect.",
      "The cheapest route is usually a family policy if you live at home, then good student and telematics discounts where you qualify. Compare.com data updated November 30, 2026 and LendingTree 2026 figures in our cheapest guide show state minimum cover starting far below the full coverage average, but minimum limits can leave you paying the rest after a serious crash.",
      "Read the 19-year-old cost guide for the average picture, then the cheapest guide for company by company numbers. After that, run the car insurance cost estimator with your own car and coverage level, and use the coverage needs calculator before you settle for state minimum limits just because they are cheapest.",
    ],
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
    guide: [
      "Florida is one of the hardest states for a new driver budget. Our verified figures put full coverage for a 19-year-old at about $442 to $457 a month, with liability-only cover around $259, based on 2026 data from NAIC and the Insurance Information Institute via MoneyGeek. The national average for the same age is about $359, so a Florida family should expect to pay well above the countrywide figure.",
      "The state no-fault system is the other thing to understand. Florida requires personal injury protection, and the 14-day rule for seeking treatment after a crash can affect whether benefits are paid. Our Florida guide explains the minimums in plain English, because buying the cheapest legal policy without knowing what it excludes is how new drivers end up with a bill they cannot pay.",
      "Start with the 19-year-old cost guide, then compare the cheapest options guide for companies that price young Florida drivers lower. Use the car insurance cost estimator to test full coverage against minimum cover on your own car, and read the liability versus full coverage guide before you drop collision cover on a car you still owe money on.",
    ],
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
    guide: [
      "Ohio is one of the cheaper states for a young driver, which makes it a useful reality check against national headlines. Our verified figure for a 19-year-old is about $267 a month for full coverage and around $156 for liability-only cover, based on 2026 data from NAIC and the Insurance Information Institute via MoneyGeek. The national full coverage average at the same age is about $359, so Ohio drivers start with a real advantage.",
      "Cheaper does not mean every quote is fair. The gap between companies for the same young driver can still be large, and the cheapest Ohio options in our guide depend on whether you are on a family policy, your grades, and whether you accept a telematics app that scores your driving.",
      "Read the 19-year-old cost guide for the state picture, then the cheapest guide for the companies worth quoting first. Run the car insurance cost estimator with your car and coverage level, and if you are deciding between liability-only and full coverage on an older car, the liability versus full coverage guide walks through that trade-off with Ohio level prices in mind.",
    ],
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
    guide: [
      "California combines high prices with rules that work differently from most states. Our verified range for a 19-year-old is about $433 to $524 a month for full coverage, based on 2026 data from NAIC and the Insurance Information Institute via MoneyGeek, against a national average near $359. Where you live in California matters a lot, so treat any single average as a starting point rather than a promise.",
      "One rule helps some new drivers: California does not allow insurers to use credit scores to set car insurance prices. If you have no credit history, that removes a penalty you would face in many other states. The state also has its own minimum limits and a low-cost program for income eligible drivers, both explained in the guide linked below.",
      "Start with the 19-year-old cost guide for prices by company and city level context. If credit is your worry, read the no credit history guide next. Then use the car insurance cost estimator for your own profile and the coverage needs calculator before choosing minimum limits, because California repair and medical costs can pass those limits quickly.",
    ],
    articleSlugs: [
      "how-much-is-car-insurance-for-a-19-year-old-in-california",
    ],
  },
  pennsylvania: {
    name: "Pennsylvania",
    title: "Car Insurance in Pennsylvania for New Drivers",
    description:
      "What car insurance costs for a 19-year-old in Pennsylvania on a family policy versus their own, plus limited tort, full tort, and the state minimum.",
    intro:
      "Pennsylvania gives a 19-year-old driver two very different prices depending on whose policy they are on. This guide breaks down both, plus the tort choice every Pennsylvania driver has to make.",
    guide: [
      "Pennsylvania gives a 19-year-old driver two very different prices. Full coverage averages about $264 a month on a family policy and about $441 a month on their own policy, according to MoneyGeek's 2026 analysis of Quadrant rate data. That $177 gap is the biggest lever a young Pennsylvania driver has, bigger than any single discount. Travelers was the cheapest company MoneyGeek found for a 19-year-old on a family policy, at about $190 a month, and minimum coverage on an own policy averaged about $183 a month.",
      "Two Pennsylvania rules shape every quote. Insurers cannot use gender to set rates, so young men and women with the same record, car, and address pay the same price. And every driver chooses a tort option when buying: limited tort lowers the premium but restricts the right to sue for pain and suffering, while full tort keeps that right and costs more. The state minimum is 15/30/5 liability plus $5,000 in medical benefits.",
      "Where you park matters too. In MoneyGeek's adult profile, Philadelphia averaged $237 a month against $106 in York. Start with our Pennsylvania guide for 19-year-olds below, then run your own numbers in the car insurance cost estimator before you request quotes with identical settings.",
    ],
    articleSlugs: [
      "how-much-is-car-insurance-for-a-19-year-old-in-pennsylvania",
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

      <div className="mt-6 max-w-3xl space-y-4 leading-relaxed text-slate-600">
        {hub.guide.map((paragraph) => (
          <p key={paragraph.slice(0, 40)}>{paragraph}</p>
        ))}
              <p>
          Ready to run your own numbers? Try the{" "}
          <Link href="/tools/car-insurance-cost-estimator" className="font-semibold text-teal-700 hover:underline">
            car insurance cost estimator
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
