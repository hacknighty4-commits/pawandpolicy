import type { Metadata } from "next";
import Link from "next/link";
import AdPlaceholder from "@/components/AdPlaceholder";
import FaqAccordion from "@/components/FaqAccordion";
import FaqSchema from "@/components/FaqSchema";
import Reveal from "@/components/Reveal";
import SearchBox from "@/components/SearchBox";
import { getAllArticles } from "@/lib/articles";

export const metadata: Metadata = {
  title: "Car & Pet Insurance Guides for US Beginners",
  description:
    "Plain-English guides to how much car insurance and pet insurance cost in the US, and which option is most worth it for your budget. No jargon, no sales pitch.",
  alternates: { canonical: "/" },
};

const HOME_FAQS = [
  {
    question: "Is Paw & Policy an insurance company?",
    answer:
      "No. Paw & Policy is an educational guide. We are not an insurance company, agent, or broker, and we do not sell insurance. We explain costs in plain English so beginners can compare real quotes with confidence.",
  },
  {
    question: "How much does car insurance cost for a new driver in the US?",
    answer:
      "It depends on your age, state, car, and coverage. As a rough range, full coverage for a 19-year-old averages around $359 per month nationally, while liability-only is much cheaper. State guides in our Auto section break it down by state.",
  },
  {
    question: "Is pet insurance worth it?",
    answer:
      "It depends on your pet and your budget. Accident-and-illness plans for dogs run about $43 a month at the median and $62 to $70 a month on average (Insurify and NAPHIA, 2026), while accident-only plans average about $16 a month. Our pet guides compare costs by breed and explain when insurance pays off.",
  },
];

export default function HomePage() {
  const articles = getAllArticles();
  const latest = articles.slice(0, 25);
  // Counted from the article files at build time, so this number can
  // never go stale when a new guide is published.
  const guideCount = articles.length;

  return (
    <div>
      {/* Hero */}
      <section className="border-b border-slate-200 bg-slate-50">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:py-16">
          <h1 className="max-w-3xl text-4xl font-extrabold leading-tight tracking-tight text-slate-900 sm:text-5xl">
            How much does insurance really cost? We explain it in plain
            English.
          </h1>
          <p className="mt-4 max-w-2xl text-lg leading-relaxed text-slate-600">
            Beginner-friendly guides to car insurance and pet insurance in
            the US, with real price ranges, state-by-state breakdowns, and honest
            comparisons, so you can pick what is most worth it for your
            budget.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/auto"
              className="rounded-lg bg-teal-700 px-6 py-3 text-base font-bold text-white transition-colors duration-150 hover:bg-teal-800"
            >
              Car insurance guides
            </Link>
            <Link
              href="/pet"
              className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition-colors duration-150 hover:border-teal-700 hover:text-teal-700"
            >
              Pet insurance guides
            </Link>
            <Link
              href="/tools"
              className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition-colors duration-150 hover:border-teal-700 hover:text-teal-700"
            >
              Free cost tools
            </Link>
            <Link
              href="/start-here"
              className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 transition-colors duration-150 hover:border-teal-700 hover:text-teal-700"
            >
              New here? Start here →
            </Link>
          </div>
          <div className="mt-6 max-w-md">
            <SearchBox />
          </div>
          <p className="mt-5 text-sm font-medium text-slate-600">
            ✓ Not an agent · ✓ Prices from public sources · ✓ Free tools, no
            sign-up
          </p>
          <dl className="mt-8 grid gap-6 border-t border-slate-200 pt-6 sm:grid-cols-3">
            <div>
              <dt className="text-sm text-slate-600">Full coverage at 19</dt>
              <dd className="mt-1 text-2xl font-extrabold text-teal-700">
                $359/mo
              </dd>
            </div>
            <div>
              <dt className="text-sm text-slate-600">
                Dog insurance, accident + illness
              </dt>
              <dd className="mt-1 text-2xl font-extrabold text-teal-700">
                $43–$70/mo
              </dd>
            </div>
            <div>
              <dt className="text-sm text-slate-600">Beginner guides</dt>
              <dd className="mt-1 text-2xl font-extrabold text-teal-700">
                {guideCount} guides
              </dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-8">
        <AdPlaceholder slot="header" />

        {/* Pillars */}
        <Reveal className="mt-10">
          <section aria-label="What we cover">
            <h2 className="text-2xl font-bold text-slate-900">
              What we help you figure out
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-700 hover:shadow-md">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-8 w-8 text-teal-700"
                >
                  <path d="M4 16v-3.5L6.5 8h11L20 12.5V16" />
                  <path d="M4 16h2.3" />
                  <path d="M17.7 16H20" />
                  <path d="M9.7 16.5h4.6" />
                  <circle cx="8" cy="16.5" r="1.7" />
                  <circle cx="16" cy="16.5" r="1.7" />
                </svg>
                <p className="mt-3 text-xs font-bold uppercase tracking-wide text-teal-700">
                  Auto insurance · Know the real cost
                </p>
                <h3 className="mt-2 text-lg font-bold text-slate-900">
                  Car insurance for new drivers
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Full coverage vs liability, state minimums, and what a
                  19-year-old actually pays in Texas, Florida, Ohio, and
                  California.
                </p>
                <Link
                  href="/auto"
                  className="mt-3 inline-block text-sm font-bold text-teal-700 transition-colors duration-150 hover:underline"
                >
                  Browse auto guides →
                </Link>
              </article>
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-700 hover:shadow-md">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="h-8 w-8 text-teal-700"
                >
                  <ellipse cx="12" cy="15.2" rx="4.5" ry="3.8" />
                  <ellipse
                    cx="5.8"
                    cy="10.5"
                    rx="1.7"
                    ry="2.3"
                    transform="rotate(-15 5.8 10.5)"
                  />
                  <ellipse
                    cx="9.5"
                    cy="7.5"
                    rx="1.7"
                    ry="2.3"
                    transform="rotate(-5 9.5 7.5)"
                  />
                  <ellipse
                    cx="14.5"
                    cy="7.5"
                    rx="1.7"
                    ry="2.3"
                    transform="rotate(5 14.5 7.5)"
                  />
                  <ellipse
                    cx="18.2"
                    cy="10.5"
                    rx="1.7"
                    ry="2.3"
                    transform="rotate(15 18.2 10.5)"
                  />
                </svg>
                <p className="mt-3 text-xs font-bold uppercase tracking-wide text-teal-700">
                  Pet insurance · Costs by breed and age
                </p>
                <h3 className="mt-2 text-lg font-bold text-slate-900">
                  Pet insurance for new owners
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Monthly costs by breed, accident-only vs full coverage, and
                  whether insurance is worth it for a new puppy.
                </p>
                <Link
                  href="/pet"
                  className="mt-3 inline-block text-sm font-bold text-teal-700 transition-colors duration-150 hover:underline"
                >
                  Browse pet guides →
                </Link>
              </article>
              <article className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-700 hover:shadow-md">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-8 w-8 text-teal-700"
                >
                  <rect x="5" y="3" width="14" height="18" rx="2" />
                  <path d="M8.5 7.5h7" />
                  <path d="M8.5 12h.01" />
                  <path d="M12 12h.01" />
                  <path d="M15.5 12h.01" />
                  <path d="M8.5 15.5h.01" />
                  <path d="M12 15.5h.01" />
                  <path d="M15.5 15.5h.01" />
                </svg>
                <p className="mt-3 text-xs font-bold uppercase tracking-wide text-teal-700">
                  Free tools · No sign-up
                </p>
                <h3 className="mt-2 text-lg font-bold text-slate-900">
                  Free cost estimators
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Estimate your car insurance premium, your vet bills, and how
                  much coverage you actually need before you talk to any
                  insurer.
                </p>
                <div className="mt-3 space-y-1 text-sm">
                  <Link
                    href="/tools/car-insurance-cost-estimator"
                    className="block font-bold text-teal-700 transition-colors duration-150 hover:underline"
                  >
                    Car Insurance Cost Estimator →
                  </Link>
                  <Link
                    href="/tools/pet-vet-bill-calculator"
                    className="block font-bold text-teal-700 transition-colors duration-150 hover:underline"
                  >
                    Pet Vet Bill Calculator →
                  </Link>
                  <Link
                    href="/tools/coverage-needs-calculator"
                    className="block font-bold text-teal-700 transition-colors duration-150 hover:underline"
                  >
                    Coverage Needs Calculator →
                  </Link>
                </div>
                <Link
                  href="/tools"
                  className="mt-3 inline-block text-sm font-bold text-teal-700 transition-colors duration-150 hover:underline"
                >
                  See all tools →
                </Link>
              </article>
            </div>
          </section>
        </Reveal>

        {/* Who we help */}
        <Reveal className="mt-12">
          <section aria-label="Who this site is for">
            <h2 className="text-2xl font-bold text-slate-900">
              Built for three kinds of beginners
            </h2>
            <div className="mt-5 grid gap-4 sm:grid-cols-3">
              <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-700 hover:shadow-md">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-8 w-8 text-teal-700"
                >
                  <circle cx="12" cy="12" r="8.5" />
                  <circle cx="12" cy="12" r="2.5" />
                  <path d="M12 14.5V20.5" />
                  <path d="M10.3 13.3 4.6 16.3" />
                  <path d="M13.7 13.3 19.4 16.3" />
                </svg>
                <h3 className="mt-3 font-bold text-slate-900">
                  New drivers (18–25)
                </h3>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-slate-600">
                  You just got your license and your first used car, and the
                  insurance quote shocked you. We explain why it costs that
                  much and how to bring it down.
                </p>
                <Link
                  href="/start-here#new-drivers"
                  className="mt-4 inline-block self-start rounded-lg border border-teal-700 px-4 py-2 text-sm font-bold text-teal-700 transition-colors duration-150 hover:bg-teal-700 hover:text-white"
                >
                  Start →
                </Link>
              </article>
              <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-700 hover:shadow-md">
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  aria-hidden="true"
                  className="h-8 w-8 text-teal-700"
                >
                  <ellipse cx="12" cy="15.2" rx="4.5" ry="3.8" />
                  <ellipse
                    cx="5.8"
                    cy="10.5"
                    rx="1.7"
                    ry="2.3"
                    transform="rotate(-15 5.8 10.5)"
                  />
                  <ellipse
                    cx="9.5"
                    cy="7.5"
                    rx="1.7"
                    ry="2.3"
                    transform="rotate(-5 9.5 7.5)"
                  />
                  <ellipse
                    cx="14.5"
                    cy="7.5"
                    rx="1.7"
                    ry="2.3"
                    transform="rotate(5 14.5 7.5)"
                  />
                  <ellipse
                    cx="18.2"
                    cy="10.5"
                    rx="1.7"
                    ry="2.3"
                    transform="rotate(15 18.2 10.5)"
                  />
                </svg>
                <h3 className="mt-3 font-bold text-slate-900">New pet owners</h3>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-slate-600">
                  You just adopted a dog or a cat and discovered how expensive
                  US vet care is. We show what pet insurance covers, what it
                  costs by breed, and when it is worth it.
                </p>
                <Link
                  href="/start-here#new-pet-owners"
                  className="mt-4 inline-block self-start rounded-lg border border-teal-700 px-4 py-2 text-sm font-bold text-teal-700 transition-colors duration-150 hover:bg-teal-700 hover:text-white"
                >
                  Start →
                </Link>
              </article>
              <article className="flex flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-700 hover:shadow-md">
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                  className="h-8 w-8 text-teal-700"
                >
                  <circle cx="12" cy="12" r="8.5" />
                  <path d="M3.5 12h17" />
                  <path d="M12 3.5c2.6 2.3 3.9 5.2 3.9 8.5s-1.3 6.2-3.9 8.5c-2.6-2.3-3.9-5.2-3.9-8.5s1.3-6.2 3.9-8.5Z" />
                </svg>
                <h3 className="mt-3 font-bold text-slate-900">
                  New residents in the US
                </h3>
                <p className="mt-1 flex-1 text-sm leading-relaxed text-slate-600">
                  Liability, collision, full coverage, deductible, premium:
                  US insurance terms are confusing. Every term is explained the
                  first time it appears.
                </p>
                <Link
                  href="/start-here#new-residents"
                  className="mt-4 inline-block self-start rounded-lg border border-teal-700 px-4 py-2 text-sm font-bold text-teal-700 transition-colors duration-150 hover:bg-teal-700 hover:text-white"
                >
                  Start →
                </Link>
              </article>
            </div>
          </section>
        </Reveal>

        {/* Latest guides */}
        <Reveal className="mt-12">
          <section aria-label="Latest guides">
            <h2 className="text-2xl font-bold text-slate-900">
              Latest guides
            </h2>
            {latest.length === 0 ? (
              <p className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm leading-relaxed text-slate-600">
                Our first guides are being written right now. Check back soon.
                We publish beginner-friendly, source-backed guides every week.
              </p>
            ) : (
              <ul className="mt-5 grid gap-4 sm:grid-cols-2">
                {latest.map((article) => (
                  <li
                    key={`${article.category}-${article.slug}`}
                    className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-teal-700 hover:shadow-md"
                  >
                    <Link
                      href={`/${article.category}/${article.slug}`}
                      className="group block h-full"
                    >
                      {article.image && (
                        <img
                          src={article.image}
                          alt={article.imageAlt ?? article.title}
                          loading="lazy"
                          decoding="async"
                          className="aspect-[3/2] w-full object-cover"
                        />
                      )}
                      <div className="p-5">
                        <span
                          className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-bold text-teal-700 ${
                            article.category === "auto"
                              ? "bg-teal-50"
                              : "bg-teal-50"
                          }`}
                        >
                          {article.category === "auto" ? "Auto" : "Pet"}
                        </span>
                        <h3 className="mt-2 text-lg font-bold leading-snug text-slate-900 transition-colors duration-150 group-hover:text-teal-700">
                          {article.title}
                        </h3>
                        {article.description && (
                          <p className="mt-1 line-clamp-1 text-sm leading-relaxed text-slate-600">
                            {article.description}
                          </p>
                        )}
                      </div>
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </Reveal>

        {/* FAQ */}
        <Reveal className="mt-12">
          <section aria-label="Frequently asked questions">
            <h2 className="text-2xl font-bold text-slate-900">
              Frequently asked questions
            </h2>
            <FaqAccordion faqs={HOME_FAQS} />
            <FaqSchema faqs={HOME_FAQS} />
          </section>
        </Reveal>

        {/* Trust note */}
        <aside className="mt-12 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
          <strong>Good to know:</strong> We are not an insurance company,
          agent, or broker. Prices on this site are average estimates from
          public sources, not quotes. Your real price depends on your age,
          state, vehicle or pet, and history. Always compare real quotes
          before you buy.
        </aside>
      </div>
    </div>
  );
}
