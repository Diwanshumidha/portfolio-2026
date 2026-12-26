# Deploying

The same code builds for two hosts:

| Host | Build command | Output | Images |
|---|---|---|---|
| Cloudflare Pages (now) | `npm run build:cloudflare` | `out/` | pre-made WebP sizes in `out/_img` |
| Vercel (later) | `npm run build` (Vercel's default) | handled by Vercel | Next's optimizer, AVIF and WebP |

## Use your own domain on both

Set `SITE_URL` to the address people should land on. It becomes the canonical URL, the sitemap, robots.txt and
the social preview links. Use your own domain (for example `https://diwanshu.dev`), not `*.pages.dev` or
`*.vercel.app`: when you move from Cloudflare to Vercel you only repoint the domain, the canonical URL stays the
same, and search engines see no change. Switching between two host addresses would make Google re-index the site.

## Cloudflare Pages

From Git (recommended): Workers & Pages → Create → Pages → connect the GitHub repo, then
- Build command: `npm run build:cloudflare`
- Build output directory: `out`
- Environment variables: `SITE_URL` (required, the build stops without it), `NEXT_PUBLIC_VIDEO_BASE_URL`
  (your video folder) and `NODE_VERSION` = `22`

Or upload from this machine: `npx wrangler login` once, then
`SITE_URL=https://your-domain NEXT_PUBLIC_VIDEO_BASE_URL=https://videos.your-domain npm run build:cloudflare`
and `npx wrangler pages deploy out --project-name portfolio`.

Then add your domain under the project's Custom domains. Cache and security headers come from `cloudflare/_headers`
(copied into `out/` by the build); keep it in step with `headers()` in `next.config.ts`.
To try the Cloudflare build locally with those headers: `npx wrangler pages dev out --port 3200`.

## Vercel (later)

Import the same repo, set `SITE_URL` and `NEXT_PUBLIC_VIDEO_BASE_URL`, keep the default build command, and move the
custom domain from Cloudflare Pages to Vercel. Nothing in the code changes.

## After the first deploy

- Google Search Console: add the domain, verify it (a DNS record, easy if the domain is on Cloudflare), and submit
  `https://your-domain/sitemap.xml`.
- Check the social preview with LinkedIn's Post Inspector, and the structured data with Google's Rich Results Test.
- Run PageSpeed Insights on the live address.

## Videos

Everything the site shows is in this project (fonts in `app/fonts`, logos in `public/img/logos`, thumbnails and
video posters in `public/img`), except the four project videos, which are served from a video host.

1. Upload `public/video/nexora.mp4`, `chatbuild.mp4`, `restock.mp4` and `zenapt.mp4` to one folder on the host,
   keeping those names. The host must serve the files directly (a link that ends in `.mp4` and supports seeking),
   not a YouTube or Vimeo player page.
2. Set `NEXT_PUBLIC_VIDEO_BASE_URL` to that folder's URL in the deployment's environment (see `.env.example`), then build.
3. The mp4 files are git-ignored. If you deploy by uploading the folder instead of from git, delete
   `public/video/*.mp4` first so they don't ship twice.

## Videos are downloaded once per device

`public/sw.js` (a service worker, registered by `components/VideoCache.tsx`) keeps each video in the browser's
storage after its first play and serves it from there afterwards, including when someone seeks. For this to work
with a separate video host, the host must:

- send CORS headers on the video files: `Access-Control-Allow-Origin: https://your-portfolio-domain` (or `*`).
  Without them the videos still play, they just aren't kept on the device.
- ideally also send `Cache-Control: public, max-age=31536000, immutable`, so browsers without the service worker
  (private windows, older browsers) cache them too.

When you replace a video, upload it and bump `VIDEO_VERSION` in `lib/media.ts`; devices then fetch the new file
once and drop the old copy.

If the host gives each video its own unrelated link instead of one folder, put the links in `lib/media.ts`.
