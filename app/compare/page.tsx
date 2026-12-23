// DRAFT — Comparison page for Paw & Policy (pawandpolicy.com).
//
// DO NOT build or deploy from here. The coordinator places this file at
// app/compare/page.tsx in the build dir after review, and adds:
//   1. A nav link (see the snippet at the bottom of this file).
//   2. A "/compare" entry in app/sitemap.ts STATIC_PAGES (the sitemap only
//      auto-adds MDX articles, so a static page needs a manual entry).
//
// This is a PAGE, not an article: it is not counted in the 30-article
// target and it must not be added to content/.
//
// Price sources (all 2026, verified 2026-12-05):
//   - Main table: MoneyGeek 2026 analysis of drivers ages 16-25 added to a
//     parent's full-coverage policy, as reported by Automobiles Illustrated
//     ("Cheapest Car Insurance for New Drivers", updated 2026-11-16).
//     GEICO $336/mo, State Farm $404/mo, Progressive $446/mo.
//   - Adult new-driver figures: autoinsurance.com 2026, as already cited in
//     /auto/best-car-insurance-for-new-drivers (GEICO $156/mo,
//     State Farm $169/mo). Progressive has NO published new-driver figure in
//     that comparison; its ~$172/mo is the national average for ALL drivers
//     (autoinsurance.com 2026) and is labelled as such — never presented as
//     a new-driver price.
//   - Cross-check: WSJ Buy Side / Quadrant Information Services 2026 —
//     young drivers, Progressive $406/mo vs $409 national average
//     (different driver mix, so not mixed into the main table).
// All figures are national averages, not quotes. Prices change often.

import type { Metadata } from "next";
import Link from "next/link";
import { SITE_URL } from "@/lib/site";

export const metadata: Metadata = {
  title: "State Farm vs GEICO vs Progressive for New Drivers (2026)",
  description:
    "Compare full coverage for new drivers: GEICO $336, State Farm $404, Progressive $446 a month on a parent's policy (MoneyGeek, 2026). Who each suits best.",
  alternates: { canonical: "/compare" },
};

const ROWS = [
  {
    insurer: "GEICO",
    price: "$336",
    bestFor: "Lowest price of the three, available in every state",
    limits: "Below-average claims satisfaction (J.D. Power); teen standalone rates run high",
  },
  {
    insurer: "State Farm",
    price: "$404",
    bestFor: "Local agents and 19-year-olds buying a standalone policy",
    limits: "Highest published adult new-driver price (State Farm $169 vs GEICO $156)",
  },
  {
    insurer: "Progressive",
    price: "$446",
    bestFor: "Higher-risk drivers and safe drivers who use Snapshot telematics",
    limits: "Priciest of the three for young drivers; below-average customer satisfaction",
  },
];

const COMPARE_JSON_LD = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "Full coverage prices for young drivers by insurer (MoneyGeek, 2026)",
  url: `${SITE_URL}/compare`,
  itemListElement: ROWS.map((row, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: `${row.insurer}: ${row.price} a month, young drivers ages 16-25 on a parent's full-coverage policy (MoneyGeek, 2026)`,
  })),
};

export default function ComparePage() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10 sm:py-12">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(COMPARE_JSON_LD) }}
      />
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        State Farm vs GEICO vs Progressive for New Drivers
      </h1>
      <p className="mt-4 max-w-3xl leading-relaxed text-slate-600">
        There is no single cheapest insurer for new drivers, but for young
        drivers on a parent&apos;s policy, the gap between these three is
        real money. GEICO averages about $336 a month for full coverage,
        State Farm about $404, and Progressive about $446 (MoneyGeek, 2026).
        That is a $110-a-month spread between the cheapest and the priciest.
        The right pick depends on your age, whether you join a parent&apos;s
        policy, and whether you will use a telematics program.
      </p>

      <h2 className="mt-10 text-2xl font-bold tracking-tight text-slate-900">
        The prices side by side
      </h2>
      <p className="mt-2 max-w-3xl text-sm leading-relaxed text-slate-600">
        Average full coverage for young drivers ages 16 to 25 added to a
        parent&apos;s policy. These are national averages from one study, so
        all three numbers are directly comparable. Your own quote will vary
        by state, car, and driving record.
      </p>

      <div className="mt-4 overflow-x-auto rounded-xl border border-slate-200">
        <table className="w-full min-w-[640px] border-collapse bg-white text-left text-sm">
          <thead>
            <tr className="border-b border-slate-200 bg-slate-50">
              <th className="px-4 py-3 font-bold text-slate-900">Insurer</th>
              <th className="px-4 py-3 font-bold text-slate-900">
                Full coverage / month
              </th>
              <th className="px-4 py-3 font-bold text-slate-900">
                Best for
              </th>
              <th className="px-4 py-3 font-bold text-slate-900">
                Key limits
              </th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((row) => (
              <tr
                key={row.insurer}
                className="border-b border-slate-100 last:border-b-0"
              >
                <td className="px-4 py-3 font-bold text-slate-900">
                  {row.insurer}
                </td>
                <td className="px-4 py-3 font-bold text-teal-700">
                  {row.price}
                </td>
                <td className="px-4 py-3 leading-relaxed text-slate-600">
                  {row.bestFor}
                </td>
                <td className="px-4 py-3 leading-relaxed text-slate-600">
                  {row.limits}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <p className="mt-3 text-xs leading-relaxed text-slate-500">
        Source: MoneyGeek 2026 analysis of drivers ages 16–25 added to a
        parent&apos;s full-coverage policy, as reported by Automobiles
        Illustrated (updated November 16, 2026). A standalone policy for
        the same driver can cost two to three times more.
      </p>

      <h2 className="mt-10 text-2xl font-bold tracking-tight text-slate-900">
        The verdict for each insurer
      </h2>

      <div className="mt-6 space-y-6">
        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-lg font-bold text-slate-900">
            GEICO: the cheapest of the three
          </h3>
          <p className="mt-2 leading-relaxed text-slate-600">
            At about $336 a month for a young driver on a parent&apos;s
            policy, GEICO is the lowest price here by $68 a month, and it
            sells in every state, so almost any new driver can get a quote.
            For adult new drivers of any age, GEICO averages about $156 a
            month for full coverage (autoinsurance.com, 2026), the cheapest
            widely available price in our{" "}
            <Link
              href="/auto/best-car-insurance-for-new-drivers"
              className="font-bold text-teal-700 hover:underline"
            >
              best car insurance for new drivers
            </Link>{" "}
            comparison. Its DriveEasy telematics program and good student
            discount can push the price lower still.
          </p>
          <p className="mt-2 leading-relaxed text-slate-600">
            <strong className="text-slate-900">Watch out:</strong> GEICO
            scores below average for claims satisfaction in the J.D. Power
            study, and its teen standalone rates run higher than the
            competition. Get the quote, but check the claims record before
            you buy on price alone.
          </p>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-lg font-bold text-slate-900">
            State Farm: the best for a first standalone policy
          </h3>
          <p className="mt-2 leading-relaxed text-slate-600">
            State Farm averages about $404 a month for a young driver on a
            parent&apos;s policy, $68 more than GEICO, and about $169 a
            month for adult new drivers (autoinsurance.com, 2026), the
            highest of the three here. What you pay for is a local agent in
            almost every town, above-average claims satisfaction, and the
            smallest price jump when a 19-year-old buys a standalone policy:
            the gap between its family-policy and standalone prices is the
            narrowest of any major carrier (MoneyGeek, 2026). If you
            cannot join a parent&apos;s policy, that narrow gap can matter
            more than the headline price. Its good student discount runs up
            to 25%, and the Steer Clear program for young drivers can cut
            rates by up to 20%.
          </p>
          <p className="mt-2 leading-relaxed text-slate-600">
            <strong className="text-slate-900">Watch out:</strong> you pay
            a premium for the agent network. If you are happy buying online
            and staying on a parent&apos;s policy, GEICO usually wins on
            price. For the full picture of what 19-year-olds pay, see{" "}
            <Link
              href="/auto/how-much-is-car-insurance-for-a-19-year-old"
              className="font-bold text-teal-700 hover:underline"
            >
              how much car insurance costs for a 19-year-old
            </Link>
            .
          </p>
        </section>

        <section className="rounded-xl border border-slate-200 bg-white p-5">
          <h3 className="text-lg font-bold text-slate-900">
            Progressive: the priciest here, but the best bet for some
            drivers
          </h3>
          <p className="mt-2 leading-relaxed text-slate-600">
            Progressive averages about $446 a month for a young driver on a
            parent&apos;s policy, the highest of the three and $110 a
            month more than GEICO. A separate 2026 analysis (WSJ Buy Side /
            Quadrant) puts Progressive young-driver full coverage at $406 a
            month, also near the top of its list. So why is Progressive on
            this page at all? Because averages hide the drivers it serves
            best: Progressive is often the cheapest option for higher-risk
            drivers, including new drivers who already have a ticket or an
            accident on their record. And its Snapshot telematics program
            can cut up to 30% for safe driving, an average saving of about
            $322 a year for drivers who complete the program
            (autoinsurance.com, 2026). A careful young driver who proves it
            with Snapshot can end up paying less at Progressive than the
            average suggests.
          </p>
          <p className="mt-2 leading-relaxed text-slate-600">
            <strong className="text-slate-900">Watch out:</strong>{" "}
            Progressive scores below average on customer satisfaction, and
            it earned a C- on the CRASH Network&apos;s 2026 Insurer Report
            Card (via WSJ Buy Side). Snapshot can also raise your rate if
            your driving scores are poor. The discount is earned, not
            guaranteed. Note also that Progressive has no published
            new-driver average in the autoinsurance.com 2026 comparison we
            cite elsewhere on this site; its often-quoted ~$172 a month is
            the national average for all drivers, not a new-driver price.
          </p>
        </section>
      </div>

      <h2 className="mt-10 text-2xl font-bold tracking-tight text-slate-900">
        What about adult new drivers?
      </h2>
      <p className="mt-2 max-w-3xl leading-relaxed text-slate-600">
        The table above is for young drivers ages 16 to 25 on a
        parent&apos;s policy. If you are an adult getting insurance for the
        first time, the numbers are much lower: GEICO averages about $156 a
        month and State Farm about $169 a month for full coverage
        (autoinsurance.com, 2026). Progressive did not publish a
        new-driver-specific average in that comparison. Its ~$172 a month
        is the national average across all drivers, so a new
        driver&apos;s actual Progressive price will usually be higher. Our
        full{" "}
        <Link
          href="/auto/best-car-insurance-for-new-drivers"
          className="font-bold text-teal-700 hover:underline"
        >
          best car insurance for new drivers
        </Link>{" "}
        guide compares five companies on that basis, including USAA and
        Erie where you qualify.
      </p>

      <h2 className="mt-10 text-2xl font-bold tracking-tight text-slate-900">
        Prices vary a lot by state
      </h2>
      <p className="mt-2 max-w-3xl leading-relaxed text-slate-600">
        A 19-year-old in Ohio pays about $267 a month for full coverage,
        while one in Florida pays $442 to $457. Same age, same coverage,
        completely different bill. Before you compare companies, check what
        new drivers pay where you live:{" "}
        <Link
          href="/auto/cheapest-car-insurance-for-new-drivers-in-texas"
          className="font-bold text-teal-700 hover:underline"
        >
          cheapest car insurance for new drivers in Texas
        </Link>
        , and our state guides for Ohio and Florida linked from the{" "}
        <Link
          href="/auto/best-car-insurance-for-new-drivers"
          className="font-bold text-teal-700 hover:underline"
        >
          new-driver comparison
        </Link>
        .
      </p>

      <h2 className="mt-10 text-2xl font-bold tracking-tight text-slate-900">
        Run your own numbers first
      </h2>
      <p className="mt-2 max-w-3xl leading-relaxed text-slate-600">
        Averages tell you where to start. They cannot tell you what you
        will pay. Before you request quotes, get an estimate for your own
        age, state, and coverage with our free{" "}
        <Link
          href="/tools/car-insurance-cost-estimator"
          className="font-bold text-teal-700 hover:underline"
        >
          Car Insurance Cost Estimator
        </Link>
        , then check how much coverage you actually need with the{" "}
        <Link
          href="/tools/coverage-needs-calculator"
          className="font-bold text-teal-700 hover:underline"
        >
          Coverage Needs Calculator
        </Link>
        . When you do request quotes, get at least three, use identical
        coverage limits and deductibles on every one, and ask about every
        discount: good student, telematics, defensive driving, and paying
        in full.
      </p>

      <aside className="mt-10 rounded-lg border border-amber-200 bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
        <strong>Good to know:</strong> Paw &amp; Policy is an educational
        guide. We are not an insurance company, agent, or broker, and
        nothing on this page is a quote, an offer of insurance, or a
        recommendation to buy any specific policy. Prices are national
        averages from the sources below and change often, so always compare
        real quotes before you buy.
      </aside>

      <section className="mt-8">
        <h2 className="text-lg font-bold text-slate-900">Sources</h2>
        <ul className="mt-2 list-disc space-y-1 pl-5 text-sm leading-relaxed text-slate-600">
          <li>
            MoneyGeek 2026 analysis of drivers ages 16–25 added to a
            parent&apos;s full-coverage policy, as reported by Automobiles
            Illustrated, &ldquo;Cheapest Car Insurance for New Drivers&rdquo;
            (updated November 16, 2026): GEICO $336, State Farm $404,
            Progressive $446 a month.
          </li>
          <li>
            autoinsurance.com, &ldquo;Best Auto Insurance for New
            Drivers,&rdquo; 2026: adult new-driver full coverage: GEICO
            $156, State Farm $169 a month; Progressive national average for
            all drivers ~$172 a month; J.D. Power claims satisfaction
            ratings; Snapshot savings of up to 30%.
          </li>
          <li>
            WSJ Buy Side / Quadrant Information Services, Progressive Car
            Insurance Review, 2026: young-driver full coverage $406 a
            month; CRASH Network 2026 Insurer Report Card grade C-.
          </li>
          <li>
            MoneyGeek, &ldquo;Cheapest Car Insurance for 19-Year-Olds,&rdquo;
            2026: State Farm&apos;s narrow family-to-standalone price gap.
          </li>
          <li>
            Figures reviewed December 5, 2026. Prices are averages and
            change often, so always get your own quote.
          </li>
        </ul>
      </section>
    </div>
  );
}

// ─── NAV / FOOTER SNIPPET (apply later, do not add here) ────────────────────
// Header (components/Header.tsx) — add one entry to NAV_LINKS, after Tools:
//   { href: "/compare", label: "Compare Insurers" },
// Footer (components/Footer.tsx) — add one <li> to the "Explore" nav, after
// "Insurance Tools":
//   <li>
//     <Link href="/compare" className="hover:text-teal-700">
//       Compare Insurers
//     </Link>
//   </li>
// Sitemap (app/sitemap.ts) — add to STATIC_PAGES:
//   { path: "/compare", priority: 0.8, changeFrequency: "monthly" },
