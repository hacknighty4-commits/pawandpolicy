// Site-wide constants.
//
// The public site URL comes from the environment so the final domain is
// never hardcoded in the repo. Until the domain is bought and
// NEXT_PUBLIC_SITE_URL is set (for example in the Vercel dashboard), the
// example.com placeholder is used.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://example.com";

export const SITE_NAME = "Paw & Policy";

export const SITE_TAGLINE =
  "Beginner-friendly guides to car and pet insurance costs in the US.";
