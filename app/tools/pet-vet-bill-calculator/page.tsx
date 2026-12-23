import type { Metadata } from "next";
import AdPlaceholder from "@/components/AdPlaceholder";
import Breadcrumbs from "@/components/Breadcrumbs";
import PetVetBillCalculator from "@/components/PetVetBillCalculator";
import { STATIC_PET_RATES } from "@/lib/rates";

function price(low: number, high: number): string {
  return low === high ? `$${low}` : `$${low}–$${high}`;
}

function planLabel(plan: string): string {
  return plan === "accident-only" ? "Accident only" : "Accident + illness";
}

export const metadata: Metadata = {
  title: "Pet Vet Bill Calculator",
  description:
    "Estimate your pet insurance premium by pet type, breed, and plan, and see what vet bills insurance does not cover. An educational estimate, not a quote.",
  alternates: { canonical: "/tools/pet-vet-bill-calculator" },
};

export default function PetVetBillCalculatorPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-12">
      <Breadcrumbs
        items={[
          { label: "Home", href: "/" },
          { label: "Tools", href: "/tools" },
          { label: "Pet Vet Bill Calculator" },
        ]}
      />
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Pet Vet Bill Calculator
      </h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        Pick your pet, breed, and plan to see an estimated monthly premium,
        plus the vet bills your plan will not pay for.
      </p>

      <div className="mt-8">
        <PetVetBillCalculator />
      </div>

      <AdPlaceholder slot="in-article" />

      <section aria-label="Reference prices behind this calculator" className="mt-10">
        <h2 className="text-xl font-bold text-slate-900">
          Reference prices behind this calculator
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Dog accident-and-illness insurance runs about $43–$70 a month
          (Insurify median to NAPHIA average, 2026), and cat
          accident-and-illness cover about $23–$36 a month on the same
          basis. Breed prices below are for young, healthy pets unless
          the source says otherwise. Monthly educational estimates,
          never a quote.
        </p>
        <div className="overflow-x-auto">
          <table className="mt-4 w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 text-slate-900">
                <th className="py-2 pr-4 font-bold">Pet</th>
                <th className="py-2 pr-4 font-bold">Plan</th>
                <th className="py-2 pr-4 font-bold">Per month</th>
                <th className="py-2 font-bold">Source</th>
              </tr>
            </thead>
            <tbody className="text-slate-600">
              {STATIC_PET_RATES.map((r) => (
                <tr
                  key={`${r.pet_type}-${r.breed ?? "all"}-${r.plan}`}
                  className="border-b border-slate-100"
                >
                  <td className="py-2 pr-4">
                    {r.breed ?? (r.pet_type === "dog" ? "Dog, all breeds" : "Cat, all breeds")}
                  </td>
                  <td className="py-2 pr-4">{planLabel(r.plan)}</td>
                  <td className="py-2 pr-4">{price(r.monthly_low, r.monthly_high)}</td>
                  <td className="py-2">{r.source}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section aria-label="How this calculator works" className="mt-10">
        <h2 className="text-xl font-bold text-slate-900">
          How this calculator works
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600">
          <li>
            Premiums come from published reference ranges. Where we have a
            price for your exact breed (Golden Retrievers, French Bulldogs,
            Labrador Retrievers, and Beagles), we show it; otherwise we
            show the average for dogs or cats.
          </li>
          <li>
            Accident-only plans cover injuries from accidents. Accident +
            illness plans also cover sickness. Neither covers routine care
            unless you add a wellness plan.
          </li>
          <li>
            Vet costs in the “not covered” section are national averages
            from the AVMA. Your clinic may charge more or less.
          </li>
        </ul>
        <p className="mt-4 text-sm leading-relaxed text-slate-600">
          We are not an insurance company, agent, or broker. This tool
          gives an educational estimate, never a quote. Always compare real
          quotes from licensed insurers before you buy.
        </p>
      </section>
    </div>
  );
}
