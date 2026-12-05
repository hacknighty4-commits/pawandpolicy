import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Disclaimer",
  description:
    "Paw & Policy is an educational guide, not an insurance company, agent, or broker. Prices are estimates, not quotes.",
  alternates: { canonical: "/disclaimer" },
};

export default function DisclaimerPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-12">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Disclaimer
      </h1>
      <div className="prose prose-slate mt-6 max-w-none prose-headings:font-bold prose-headings:text-slate-900">
        <h2>Not an insurer, agent, or broker</h2>
        <p>
          Paw &amp; Policy is an educational website. We are not an insurance
          company, insurance agent, or insurance broker. We do not sell
          insurance, and nothing on this site is a quote, an offer of
          insurance, or a recommendation to buy a specific policy.
        </p>
        <h2>Prices are estimates, not quotes</h2>
        <p>
          All prices on this site are average estimates based on public
          industry data (such as NAIC, III, and NAPHIA). Your actual premium
          depends on your age, state, vehicle or pet, driving or claims
          history, coverage choices, and the insurer. Prices change over
          time. Always compare real quotes from licensed insurers before you
          buy.
        </p>
        <h2>Not financial advice</h2>
        <p>
          Nothing on this site is financial, legal, or professional advice.
          Coverage needs differ from person to person. If you are unsure how
          much coverage you need, talk to a licensed insurance agent in your
          state.
        </p>
        <h2>Accuracy</h2>
        <p>
          We work hard to keep our guides accurate and up to date, and every
          article shows the date it was last reviewed. But insurance rules
          and prices change, and mistakes happen. If you find an error,
          please tell us through the{" "}
          <a href="/contact">contact page</a> so we can fix it.
        </p>
        <h2>Tools</h2>
        <p>
          Our calculators and estimators give educational estimates based on
          reference data. They are not quotes and cannot predict what any
          insurer will charge you.
        </p>
        <h2>Affiliate disclosure</h2>
        <p>
          In the future, this site may include affiliate links to insurance
          comparison services. If you buy through one of those links, we may
          earn a commission at no extra cost to you. Affiliate relationships
          never change our price ranges or recommendations.
        </p>
      </div>
    </div>
  );
}
