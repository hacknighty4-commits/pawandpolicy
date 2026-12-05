import Script from "next/script";

// Google Analytics 4, gated by environment variable.
//
// No measurement ID exists yet (checked 2026-12-05: no GA4 ID in the repo,
// docs, or Vercel env that the team could find). Until the user creates a
// GA4 property and sets NEXT_PUBLIC_GA_ID (in Vercel: Production env vars,
// then redeploy), this component renders nothing and no analytics script
// loads. Do NOT invent a measurement ID here.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;

export default function GoogleAnalytics() {
  if (!GA_ID) return null;
  return (
    <>
      <Script
        src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`}
        strategy="afterInteractive"
      />
      <Script id="google-analytics" strategy="afterInteractive">
        {`
          window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());
          gtag('config', '${GA_ID}');
        `}
      </Script>
    </>
  );
}
