import type { NextConfig } from "next";

/**
 * The staff site (the break tracker, the attendance dashboard and the staff portal) is its own app, xAkeshiro/sccsc-breaks,
 * on its own Vercel project. It serves everything under /staff, and sccsc.org/staff hands every request there to it
 * (Next.js multi-zones). STAFF_APP_URL can point a preview elsewhere.
 */
const STAFF_APP = (process.env.STAFF_APP_URL?.trim() || "https://sccsc-staff.vercel.app").replace(/\/+$/, "");

const nextConfig: NextConfig = {
  // PGlite ships WASM + data files that must be loaded from node_modules at runtime.
  serverExternalPackages: ["@electric-sql/pglite"],
  // Demo mode migrates an in-memory database at runtime, so ship the SQL migrations and PGlite's
  // WASM/data files with every server function.
  outputFileTracingIncludes: {
    "/**": ["./drizzle/**/*", "./node_modules/@electric-sql/pglite/dist/**/*"],
  },
  // The current WordPress site (a Simply Static export in public/) is served at the root; the
  // redesign lives under /demo. Page URLs like /about-us map to their exported index.html files.
  // v4 became the home page and every other page; keep old /v4 links working.
  async redirects() {
    return [
      { source: "/v4", destination: "/", permanent: true },
      // The volunteer page was renamed from /corps-volunter.
      { source: "/corps-volunter", destination: "/volunteer", permanent: true },
      { source: "/original/corps-volunter", destination: "/original/volunteer", permanent: true },
      // The v4 page previews became the live pages; keep their old links working.
      {
        source: "/v4/:page((?!fonts|v4\\.)[^/.]+)/:rest*",
        destination: "/:page/:rest*",
        permanent: true,
      },
    ];
  },
  async rewrites() {
    return {
      // Before the site's own pages and files, so nothing here can shadow the staff site.
      beforeFiles: [
        { source: "/staff", destination: `${STAFF_APP}/staff` },
        { source: "/staff/:path*", destination: `${STAFF_APP}/staff/:path*` },
      ],
      afterFiles: [],
      fallback: [
        { source: "/", destination: "/index.html" },
        { source: "/:path+", destination: "/:path+/index.html" },
      ],
    };
  },
  async headers() {
    // Keep preview deployments (including the copied WordPress pages) out of search results.
    if (process.env.NEXT_PUBLIC_SITE_LIVE === "true") return [];
    return [{ source: "/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] }];
  },
  experimental: {
    // Any address the site doesn't have gets "page not found" in the live pages' look (src/app/global-not-found.tsx).
    globalNotFound: true,
    serverActions: {
      // Résumé uploads are capped at 3 MB in the action itself; leave headroom for the rest of the form.
      bodySizeLimit: "5mb",
    },
  },
};

export default nextConfig;
