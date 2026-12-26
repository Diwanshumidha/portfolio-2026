/**
 * The site's public address, used for the canonical URL, the sitemap, robots.txt,
 * social previews and structured data.
 *
 * Set SITE_URL to the address people should land on, ideally your own domain
 * (https://example.com) so it stays the same when the site moves between hosts.
 * On Vercel it falls back to the project's production address; locally to localhost.
 * The Cloudflare build refuses to run without it (see scripts/cloudflare-build.mjs).
 */
const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = (process.env.SITE_URL || (vercel ? `https://${vercel}` : "") || "http://localhost:3100").replace(/\/+$/, "");

export const siteName = "Diwanshu";
export const siteTitle = "Diwanshu · Full-stack engineer";
export const siteDescription =
  "Diwanshu is a full-stack engineer who builds products end to end: React and Next.js on top, Node.js, Go and PostgreSQL underneath, plus AI tools and MCP servers.";
