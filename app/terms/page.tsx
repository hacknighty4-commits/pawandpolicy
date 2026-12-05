import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service",
  description:
    "The terms for using Paw & Policy, a free educational guide to car and pet insurance costs in the US.",
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-12">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Terms of Service
      </h1>
      <p className="mt-4 text-sm text-slate-500">
        Last updated: December 5, 2026
      </p>
      <div className="prose prose-slate mt-6 max-w-none prose-headings:font-bold prose-headings:text-slate-900">
        <h2>Acceptance</h2>
        <p>
          By using this website, you agree to these terms. If you do not
          agree, please do not use the site.
        </p>
        <h2>Free educational content</h2>
        <p>
          All guides and tools on this site are provided free of charge for
          general education. We may change, update, or remove content at any
          time without notice.
        </p>
        <h2>No professional advice</h2>
        <p>
          Content on this site is general information, not financial, legal,
          or insurance advice. For decisions about your own policy, consult a
          licensed professional.
        </p>
        <h2>Accuracy and liability</h2>
        <p>
          We aim for accuracy, but we do not guarantee that any information
          on this site is complete, current, or error-free. Prices are
          estimates, not quotes. To the fullest extent allowed by law, we are
          not liable for decisions you make based on this site, or for any
          loss arising from its use.
        </p>
        <h2>Acceptable use</h2>
        <p>
          You agree not to misuse the site, attempt to disrupt it, scrape
          its content in bulk, or use it for any unlawful purpose.
        </p>
        <h2>Intellectual property</h2>
        <p>
          All text and design on this site belong to Paw &amp; Policy unless
          stated otherwise. You may share links to our guides and quote
          short excerpts with attribution. Republishing full articles without
          permission is not allowed.
        </p>
        <h2>Links to other sites</h2>
        <p>
          We link to insurers, regulators, and public data sources for
          reference. We do not control those sites and are not responsible
          for their content or their privacy practices.
        </p>
        <h2>Changes to these terms</h2>
        <p>
          We may update these terms from time to time. Continued use of the
          site after an update means you accept the new terms.
        </p>
      </div>
    </div>
  );
}
