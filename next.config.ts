import type { NextConfig } from "next";

/**
 * Two builds from the same code:
 * - `npm run build` (Vercel, or `next start`): Next's server features, the image
 *   optimizer (AVIF/WebP) and the cache headers below.
 * - `npm run build:cloudflare`: a static export in out/ for Cloudflare Pages. Static
 *   export can't run the optimizer or headers(), so images are pre-generated
 *   (lib/image-loader.ts) and the headers live in cloudflare/_headers. Keep the two
 *   header lists in step.
 *
 * cacheComponents and partialPrefetching are off: the page is fully static with no
 * cached data or other routes, so they did nothing here, and they forbid the
 * `dynamic = "force-static"` that the static export needs on sitemap/robots/manifest.
 */
const staticExport = process.env.STATIC_EXPORT === "1";

const nextConfig: NextConfig = staticExport
  ? {
      output: "export",
      images: { loader: "custom", loaderFile: "./lib/image-loader.ts" },
    }
  : {
      images: {
        formats: ["image/avif", "image/webp"],
        qualities: [75],
      },
      async headers() {
        return [
          // The video service worker must never be cached itself, or a fix to it would not reach visitors.
          { source: "/sw.js", headers: [{ key: "Cache-Control", value: "no-cache, no-store, must-revalidate" }] },
          // Videos are versioned by URL (?v= in lib/media.ts), so a copy never goes stale.
          { source: "/video/:file*", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] },
          // Images keep their names when replaced: cache a week, then refresh in the background.
          { source: "/img/:path*", headers: [{ key: "Cache-Control", value: "public, max-age=604800, stale-while-revalidate=86400" }] },
        ];
      },
    };

export default nextConfig;
