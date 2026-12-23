// Site-wide constants.
//
// The public site URL comes from the environment so the final domain is
// never hardcoded in the repo. The domain is bought and
// NEXT_PUBLIC_SITE_URL is set to https://pawandpolicy.com (for example in
// the Vercel dashboard); the same address is the fallback so canonical
// URLs never point at a placeholder or a vercel.app subdomain.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://pawandpolicy.com";

export const SITE_NAME = "Paw & Policy";

export const SITE_TAGLINE =
  "Beginner-friendly guides to car and pet insurance costs in the US.";

// Public profiles that represent this site and its author. Used in
// Organization/Person sameAs schema and footer links so search engines
// and AI crawlers can tie the site to one consistent entity.
// URLs verified from project records (Dec 2026).
export const SITE_SOCIAL_URLS = [
  "https://www.facebook.com/profile.php?id=61596990942417",
  "https://www.pinterest.com/hacknighty4/",
  "https://www.quora.com/profile/Alex-Pratama-19/",
  "https://www.linkedin.com/in/alex-pratama-a8890720b/",
];

export const ORGANIZATION_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

// Sitewide entity schema, rendered once in the root layout.
export const SITE_JSON_LD = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": ORGANIZATION_ID,
      name: SITE_NAME,
      url: SITE_URL,
      logo: `${SITE_URL}/icon.svg`,
      description: SITE_TAGLINE,
      email: "hello@pawandpolicy.com",
      sameAs: SITE_SOCIAL_URLS,
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      name: SITE_NAME,
      url: SITE_URL,
      description: SITE_TAGLINE,
      publisher: { "@id": ORGANIZATION_ID },
      inLanguage: "en-US",
    },
  ],
};
