import type { Metadata } from "next";
import ShareRateForm from "./ShareRateForm";

export const metadata: Metadata = {
  title: "Share Your Rate",
  description:
    "Tell us what you pay for car or pet insurance in our anonymous survey. We only publish averages, never individual answers.",
  alternates: { canonical: "/share-your-rate" },
};

export default function ShareYourRatePage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-12">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Share Your Rate
      </h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        What you pay for insurance helps new readers estimate what their own
        coverage might cost. Real numbers from real readers are more useful
        than any national average, so thank you for adding yours.
      </p>
      <p className="mt-4 rounded-xl border border-teal-200 bg-teal-50 p-4 text-sm leading-relaxed text-teal-900">
        <span className="font-bold">Anonymous.</span> We do not ask for your
        name or email. We only publish averages, never individual answers.
      </p>
      <div className="mt-8">
        <ShareRateForm />
      </div>
    </div>
  );
}
