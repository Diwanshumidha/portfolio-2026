/**
 * Where the project videos are served from.
 *
 * Set NEXT_PUBLIC_VIDEO_BASE_URL to your video host's folder URL (for example
 * https://videos.example.com/portfolio) and upload the files from public/video
 * there under the same names. Unset, the site uses its own /video folder, which
 * is what local development uses. Posters stay with the site in public/img/posters.
 *
 * Visitors keep each video on their device after the first play (public/sw.js).
 * When you replace a video file, bump VIDEO_VERSION so devices fetch the new one.
 */
const VIDEO_VERSION = "2";
const base = (process.env.NEXT_PUBLIC_VIDEO_BASE_URL ?? "").replace(/\/+$/, "") || "/video";

export function projectVideo(name: string) {
  return { src: `${base}/${name}.mp4?v=${VIDEO_VERSION}`, poster: `/img/posters/${name}-poster.webp` };
}
