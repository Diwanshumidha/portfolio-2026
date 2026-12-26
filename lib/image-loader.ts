/**
 * Image loader for the Cloudflare (static export) build only, where Next's image
 * optimizer can't run. scripts/cloudflare-build.mjs writes every size Next asks for
 * to out/_img/<name>-<width>.webp, and this points each srcset entry at its file.
 * The Vercel build doesn't use this: it keeps Next's optimizer (AVIF and WebP).
 */
export default function imageLoader({ src, width }: { src: string; width: number; quality?: number }) {
  const file = src.split("?")[0].split("/").pop() ?? "";
  const name = file.split(".")[0]; // hero-wide.3vhdt3rk5oh58.jpg -> hero-wide
  return `/_img/${name}-${width}.webp`;
}
