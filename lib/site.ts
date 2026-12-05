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
