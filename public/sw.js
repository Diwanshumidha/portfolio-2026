/*
 * Keeps the project videos on the device so each one is downloaded once.
 *
 * The first play downloads the whole file once: the worker reads it at network
 * speed, hands each piece to the <video> as it arrives and keeps a copy, which
 * goes into the Cache API when the download finishes. After that, every request
 * for the video, including the range requests a <video> makes when it seeks, is
 * answered from that copy.
 *
 * A video's cache entry is keyed by its full URL, so a new upload needs a new URL:
 * bump VIDEO_VERSION in lib/media.ts. Older copies of the same file are deleted
 * when the new one is stored.
 *
 * If the browser already loaded the start of a video before this worker took
 * control (the very first visit), the rest is fetched once in the background.
 *
 * Videos on another host are only cached if the host sends CORS headers
 * (Access-Control-Allow-Origin); otherwise they play from the network as before.
 */
const CACHE = "project-videos-v1";
const pending = new Map(); // url -> promise for a download in progress

self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      for (const name of await caches.keys()) {
        if (name.startsWith("project-videos-") && name !== CACHE) await caches.delete(name);
      }
      await self.clients.claim();
    })(),
  );
});

const isVideo = (request, url) =>
  request.method === "GET" && (request.destination === "video" || url.pathname.endsWith(".mp4"));

self.addEventListener("fetch", (event) => {
  const url = new URL(event.request.url);
  if (!isVideo(event.request, url)) return;
  event.respondWith(handle(event, url));
});

async function handle(event, url) {
  const key = url.href;
  const cache = await caches.open(CACHE);
  const hit = await cache.match(key);
  if (hit) return fromCache(hit, event.request.headers.get("range"));

  const range = parseRange(event.request.headers.get("range"));
  const fromStart = !range || range.start === 0;
  if (fromStart && !pending.has(key)) {
    let res;
    try {
      res = await fetch(key, { mode: "cors", credentials: "omit" });
    } catch {
      return fetch(event.request); // no CORS on the video host, or offline
    }
    if (res.status !== 200 || res.type === "opaque" || !res.body) return res;
    return streamAndKeep(event, cache, key, url, res);
  }
  // A later part of the file (the browser loaded the start before this worker was
  // in control, or is seeking): answer it from the network, and fetch the whole
  // file once in the background so the next request is served from the device.
  if (!pending.has(key)) keepInBackground(event, cache, key, url);
  return fetch(event.request);
}

function keepInBackground(event, cache, key, url) {
  const job = (async () => {
    try {
      const res = await fetch(key, { mode: "cors", credentials: "omit" });
      if (res.status !== 200 || res.type === "opaque") return;
      await save(cache, key, url, await res.blob(), Number(res.headers.get("content-length")) || 0);
    } catch {
      await cache.delete(key); // no CORS, offline or storage full: it streams next time instead
    }
  })();
  pending.set(key, job);
  event.waitUntil(job.finally(() => pending.delete(key)));
}

/** Store a complete download and drop older versions of the same file. */
async function save(cache, key, url, blob, expected) {
  if (expected && blob.size !== expected) return; // cut off: never keep a partial copy
  const type = blob.type || "video/mp4";
  await cache.put(key, new Response(blob, { headers: { "Content-Type": type, "Content-Length": String(blob.size) } }));
  for (const req of await cache.keys()) {
    const old = new URL(req.url);
    if (old.href !== key && old.origin === url.origin && old.pathname === url.pathname) await cache.delete(req);
  }
}

/** Pass the download to the page while keeping every piece, then store the whole file. */
function streamAndKeep(event, cache, key, url, res) {
  const type = res.headers.get("content-type") || "video/mp4";
  const expected = Number(res.headers.get("content-length")) || 0;
  const reader = res.body.getReader();
  const pieces = [];
  let page;
  let pageOpen = true;
  const toPage = new ReadableStream({
    start(controller) {
      page = controller;
    },
    cancel() {
      pageOpen = false; // the video stopped reading; keep downloading for the cache
    },
  });

  const job = (async () => {
    try {
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        pieces.push(value);
        if (pageOpen) {
          try {
            page.enqueue(value);
          } catch {
            pageOpen = false;
          }
        }
      }
      if (pageOpen) page.close();
      await save(cache, key, url, new Blob(pieces, { type }), expected);
    } catch (err) {
      if (pageOpen) {
        try {
          page.error(err);
        } catch {}
      }
      await cache.delete(key); // storage full or download failed: nothing half-written stays
    }
  })();
  pending.set(key, job);
  event.waitUntil(job.finally(() => pending.delete(key)));

  const headers = { "Content-Type": type, "Accept-Ranges": "bytes" };
  if (expected) headers["Content-Length"] = String(expected);
  return new Response(toPage, { status: 200, headers });
}

function parseRange(header) {
  const m = /^bytes=(\d*)-(\d*)$/.exec(header || "");
  if (!m || (m[1] === "" && m[2] === "")) return null;
  return { start: m[1] === "" ? null : Number(m[1]), end: m[2] === "" ? null : Number(m[2]) };
}

async function fromCache(res, header) {
  const blob = await res.blob();
  const type = res.headers.get("content-type") || "video/mp4";
  const size = blob.size;
  const range = parseRange(header);
  const base = { "Content-Type": type, "Accept-Ranges": "bytes", "X-Video-Cache": "hit" };
  if (!range) return new Response(blob, { status: 200, headers: { ...base, "Content-Length": String(size) } });

  let start, end;
  if (range.start === null) {
    start = Math.max(0, size - range.end); // "bytes=-N": the last N bytes
    end = size - 1;
  } else {
    start = range.start;
    end = range.end === null ? size - 1 : Math.min(range.end, size - 1);
  }
  if (start >= size || start > end) {
    return new Response(null, { status: 416, headers: { ...base, "Content-Range": `bytes */${size}` } });
  }
  return new Response(blob.slice(start, end + 1), {
    status: 206,
    headers: { ...base, "Content-Length": String(end - start + 1), "Content-Range": `bytes ${start}-${end}/${size}` },
  });
}
