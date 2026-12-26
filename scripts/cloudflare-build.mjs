#!/usr/bin/env node
/**
 * Builds the static export for Cloudflare Pages into out/:
 *   SITE_URL=https://example.com npm run build:cloudflare
 *
 * 1. Refuses to build without SITE_URL, so the canonical URL, sitemap and social
 *    previews never point at localhost.
 * 2. Runs `next build` as a static export.
 * 3. Writes every image size the page's srcsets ask for to out/_img (WebP).
 * 4. Copies cloudflare/_headers into out/.
 * 5. Drops out/video/*.mp4 when NEXT_PUBLIC_VIDEO_BASE_URL points at a video host.
 */
import { execSync } from "node:child_process";
import { copyFileSync, existsSync, mkdirSync, readdirSync, rmSync } from "node:fs";
import { join, parse } from "node:path";
import sharp from "sharp";

const root = new URL("..", import.meta.url).pathname;
const out = join(root, "out");

if (!process.env.SITE_URL) {
  console.error("SITE_URL is not set. Set it to the site's public address, e.g. SITE_URL=https://example.com");
  process.exit(1);
}

execSync("next build", { cwd: root, stdio: "inherit", env: { ...process.env, STATIC_EXPORT: "1" } });

// Next's default deviceSizes and imageSizes: every width a srcset can ask for.
const widths = [32, 48, 64, 96, 128, 256, 384, 640, 750, 828, 1080, 1200, 1920, 2048, 3840];
const sources = ["public/img", "public/img/work"].flatMap((dir) =>
  readdirSync(join(root, dir))
    .filter((f) => /\.(jpe?g|png|webp)$/i.test(f))
    .map((f) => join(root, dir, f)),
);
mkdirSync(join(out, "_img"), { recursive: true });
let made = 0;
for (const file of sources) {
  const { name } = parse(file);
  for (const w of widths) {
    await sharp(file).resize({ width: w, withoutEnlargement: true }).webp({ quality: 75 }).toFile(join(out, "_img", `${name}-${w}.webp`));
    made++;
  }
}
console.log(`images: ${made} files for ${sources.length} pictures in out/_img`);

copyFileSync(join(root, "cloudflare/_headers"), join(out, "_headers"));
console.log("headers: copied cloudflare/_headers");

if (process.env.NEXT_PUBLIC_VIDEO_BASE_URL && existsSync(join(out, "video"))) {
  for (const f of readdirSync(join(out, "video"))) if (f.endsWith(".mp4")) rmSync(join(out, "video", f));
  console.log("videos: served from", process.env.NEXT_PUBLIC_VIDEO_BASE_URL, "(removed from out/video)");
}
