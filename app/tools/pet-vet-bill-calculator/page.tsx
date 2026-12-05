import type { Metadata } from "next";
import AdPlaceholder from "@/components/AdPlaceholder";
import Breadcrumbs from "@/components/Breadcrumbs";
import PetVetBillCalculator from "@/components/PetVetBillCalculator";

export const metadata: Metadata = {
  title: "Pet Vet Bill Calculator",
  description:
    "Estimate your pet insurance premium by pet type, breed, and plan — and see what vet bills insurance does not cover. An educational estimate, not a quote.",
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
        Pick your pet, breed, and plan to see an estimated monthly premium —
        plus the vet bills your plan will not pay for.
      </p>

      <div className="mt-8">
        <PetVetBillCalculator />
      </div>

      <AdPlaceholder slot="in-article" />

      <section aria-label="How this calculator works" className="mt-10">
        <h2 className="text-xl font-bold text-slate-900">
          How this calculator works
        </h2>
        <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-slate-600">
          <li>
            Premiums come from published reference ranges. Where we have a
            price for your exact breed — Golden Retrievers and French
            Bulldogs — we show it; otherwise we show the average for dogs
            or cats.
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
