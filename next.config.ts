import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // One canonical host: www redirects permanently to the apex domain.
  // This only fires if www.pawandpolicy.com is attached to this Vercel
  // project; if it is not, add the domain in Vercel (or a Cloudflare
  // redirect rule) so the request reaches the app at all.
  async redirects() {
    return [
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.pawandpolicy.com" }],
        destination: "https://pawandpolicy.com/:path*",
        permanent: true,
      },
    ];
  },
  // NOTE: cacheComponents is intentionally OFF. With it enabled, Next.js
  // requires every generateStaticParams to return at least one result —
  // but our article routes start empty (content/ has no articles yet) and
  // grow over time as Divisi Konten publishes MDX files. Classic static
  // generation fits this site: pages are prerendered at build time, and
  // article routes render on demand for slugs that exist.
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
