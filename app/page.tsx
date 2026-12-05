import type { Metadata } from "next";
import Link from "next/link";
import AdPlaceholder from "@/components/AdPlaceholder";
import FaqSchema from "@/components/FaqSchema";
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
      "It depends on your pet and your budget. Accident-and-illness plans for dogs average around $62 per month, while accident-only plans start near $16 per month. Our pet guides compare costs by breed and explain when insurance pays off.",
  },
];

export default function HomePage() {
  const latest = getAllArticles().slice(0, 25);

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
            the US — real price ranges, state-by-state breakdowns, and honest
            comparisons, so you can pick what is most worth it for your
            budget.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link
              href="/auto"
              className="rounded-lg bg-teal-700 px-5 py-3 text-sm font-bold text-white hover:bg-teal-800"
            >
              Car insurance guides
            </Link>
            <Link
              href="/pet"
              className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:border-teal-700 hover:text-teal-700"
            >
              Pet insurance guides
            </Link>
            <Link
              href="/tools"
              className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:border-teal-700 hover:text-teal-700"
            >
              Free cost tools
            </Link>
            <Link
              href="/start-here"
              className="rounded-lg border border-slate-300 bg-white px-5 py-3 text-sm font-bold text-slate-800 hover:border-teal-700 hover:text-teal-700"
            >
              New here? Start here →
            </Link>
          </div>
          <div className="mt-6 max-w-md">
            <SearchBox />
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl px-4 py-8">
        <AdPlaceholder slot="header" />

        {/* Pillars */}
        <section aria-label="What we cover" className="mt-10">
          <h2 className="text-2xl font-bold text-slate-900">
            What we help you figure out
          </h2>
          <div className="mt-5 grid gap-4 sm:grid-cols-3">
            <article className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-wide text-teal-700">
                Auto insurance · 60%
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
                className="mt-3 inline-block text-sm font-bold text-teal-700 hover:underline"
              >
                Browse auto guides →
              </Link>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-wide text-teal-700">
                Pet insurance · 30%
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
                className="mt-3 inline-block text-sm font-bold text-teal-700 hover:underline"
              >
                Browse pet guides →
              </Link>
            </article>
            <article className="rounded-xl border border-slate-200 bg-white p-5">
              <p className="text-xs font-bold uppercase tracking-wide text-teal-700">
                Tools · 10%
              </p>
              <h3 className="mt-2 text-lg font-bold text-slate-900">
                Free cost estimators
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Estimate your car insurance premium, your vet bills, and how
                much coverage you actually need — before you talk to any
                insurer.
              </p>
              <div className="mt-3 space-y-1 text-sm">
                <Link
                  href="/tools/car-insurance-cost-estimator"
                  className="block font-bold text-teal-700 hover:underline"
                >
                  Car Insurance Cost Estimator →
                </Link>
                <Link
                  href="/tools/pet-vet-bill-calculator"
                  className="block font-bold text-teal-700 hover:underline"
                >
                  Pet Vet Bill Calculator →
                </Link>
                <Link
                  href="/tools/coverage-needs-calculator"
                  className="block font-bold text-teal-700 hover:underline"
                >
                  Coverage Needs Calculator →
                </Link>
              </div>
              <Link
                href="/tools"
                className="mt-3 inline-block text-sm font-bold text-teal-700 hover:underline"
              >
                See all tools →
              </Link>
            </article>
          </div>
        </section>

        {/* Who we help */}
        <section aria-label="Who this site is for" className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900">
            Built for three kinds of beginners
          </h2>
          <ul className="mt-5 space-y-4">
            <li className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="font-bold text-slate-900">
                New drivers (18–25)
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                You just got your license and your first used car — and the
                insurance quote shocked you. We explain why it costs that
                much and how to bring it down.
              </p>
            </li>
            <li className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="font-bold text-slate-900">New pet owners</h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                You just adopted a dog or a cat and discovered how expensive
                US vet care is. We show what pet insurance covers, what it
                costs by breed, and when it is worth it.
              </p>
            </li>
            <li className="rounded-xl border border-slate-200 bg-white p-5">
              <h3 className="font-bold text-slate-900">
                New residents in the US
              </h3>
              <p className="mt-1 text-sm leading-relaxed text-slate-600">
                Liability, collision, full coverage, deductible, premium —
                US insurance terms are confusing. Every term is explained the
                first time it appears.
              </p>
            </li>
          </ul>
        </section>

        {/* Latest guides */}
        <section aria-label="Latest guides" className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900">
            Latest guides
          </h2>
          {latest.length === 0 ? (
            <p className="mt-4 rounded-xl border border-dashed border-slate-300 bg-slate-50 p-6 text-sm leading-relaxed text-slate-600">
              Our first guides are being written right now. Check back soon —
              we publish beginner-friendly, source-backed guides every week.
            </p>
          ) : (
            <ul className="mt-5 space-y-4">
              {latest.map((article) => (
                <li
                  key={`${article.category}-${article.slug}`}
                  className="rounded-xl border border-slate-200 bg-white p-5"
                >
                  <Link
                    href={`/${article.category}/${article.slug}`}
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
          )}
        </section>

        {/* FAQ */}
        <section aria-label="Frequently asked questions" className="mt-12">
          <h2 className="text-2xl font-bold text-slate-900">
            Frequently asked questions
          </h2>
          <div className="mt-5 space-y-4">
            {HOME_FAQS.map((faq) => (
              <div
                key={faq.question}
                className="rounded-lg border border-slate-200 bg-white p-4"
              >
                <h3 className="font-bold text-slate-900">{faq.question}</h3>
                <p className="mt-1 text-sm leading-relaxed text-slate-600">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>
          <FaqSchema faqs={HOME_FAQS} />
        </section>

        {/* Trust note */}
        <aside className="mt-12 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
          <strong>Good to know:</strong> We are not an insurance company,
          agent, or broker. Prices on this site are average estimates from
          public sources — not quotes. Your real price depends on your age,
          state, vehicle or pet, and history. Always compare real quotes
          before you buy.
        </aside>
      </div>
    </div>
  );
}
