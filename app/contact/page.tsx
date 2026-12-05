import type { Metadata } from "next";
import ContactForm from "./ContactForm";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Paw & Policy with a question about car or pet insurance, or report a correction to one of our guides.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-12">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Contact Us
      </h1>
      <p className="mt-4 leading-relaxed text-slate-600">
        Have a question about a guide, a price we quoted, or something we got
        wrong? Send us a message — we read everything, and corrections to our
        articles are always welcome.
      </p>
      <p className="mt-4 leading-relaxed text-slate-600">
        You can also email us directly at{" "}
        <a
          href="mailto:hello@pawandpolicy.com"
          className="font-bold text-brand-navy hover:underline"
        >
          hello@pawandpolicy.com
        </a>
        .
      </p>
      <div className="mt-8">
        <ContactForm />
      </div>
      <p className="mt-6 text-sm leading-relaxed text-slate-500">
        Please note: we are not an insurance agent or broker, so we cannot
        give you a quote or advice about your specific policy. For quotes,
        compare offers from licensed insurers in your state.
      </p>
    </div>
  );
}
