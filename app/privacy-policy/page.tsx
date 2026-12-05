import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "How Paw & Policy handles your information, cookies, and third-party advertising.",
  alternates: { canonical: "/privacy-policy" },
};

export default function PrivacyPolicyPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:py-12">
      <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
        Privacy Policy
      </h1>
      <p className="mt-4 text-sm text-slate-500">
        Last Updated: December 5, 2026
      </p>
      <div className="prose prose-slate mt-6 max-w-none prose-headings:font-bold prose-headings:text-slate-900">
        <h2>Information we collect</h2>
        <p>
          This website currently collects almost no personal information. We
          do not require accounts, and we do not track individual visitors.
          If you use the contact form, we receive the name, email address,
          and message you type in — only to answer you.
        </p>
        <h2>Cookies and advertising</h2>
        <p>
          When advertising is enabled on this site, third-party vendors —
          including Google — use cookies to serve ads based on your visits to
          this and other websites. Google&apos;s use of advertising cookies
          enables it and its partners to serve ads to you based on your
          visit to this site and/or other sites on the Internet. You may opt
          out of personalized advertising by visiting{" "}
          <a href="https://adssettings.google.com">
            Google&apos;s Ads Settings page
          </a>
          .
        </p>
        <h2>Analytics</h2>
        <p>
          We may use privacy-friendly analytics to understand which guides
          are read most, in aggregate only. No individual visitor is
          identified.
        </p>
        <h2>Data storage</h2>
        <p>
          Contact form messages and newsletter signups, when enabled, are
          stored in our database (Supabase) and are used only for the purpose
          you submitted them for. We never sell personal information.
        </p>
        <h2>Children</h2>
        <p>
          This site is intended for adults. We do not knowingly collect
          information from children under 13.
        </p>
        <h2>Changes</h2>
        <p>
          We may update this policy when the site changes — for example when
          advertising or the newsletter is enabled. The date above always
          shows the latest version.
        </p>
        <h2>Contact</h2>
        <p>
          Questions about this policy? Email us at{" "}
          <a href="mailto:hello@pawandpolicy.com">
            hello@pawandpolicy.com
          </a>{" "}
          or reach us through the <a href="/contact">contact page</a>.
        </p>
      </div>
    </div>
  );
}
