import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
