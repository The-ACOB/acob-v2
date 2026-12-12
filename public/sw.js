const CACHE_NAME = "acob-offline-v1";
const OFFLINE_URL = "/offline";
const PRECACHE_URLS = [
  OFFLINE_URL,
  "/assets/logo(black).png",
  "/assets/logo.png",
  "/favicon_io/favicon-32x32.png",
];

const INLINE_FALLBACK_HTML = `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="utf-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>You are offline — ACOB</title>
  <style>
    body { margin: 0; min-height: 100dvh; display: flex; flex-direction: column; align-items: center; justify-content: center; background: #f3f4f1; color: #0f172a; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; padding: 24px; }
    .card { max-width: 520px; width: 100%; background: #ffffff; border: 1px solid #e2e8f0; border-radius: 24px; overflow: hidden; box-shadow: 0 24px 60px -16px rgba(15, 23, 42, 0.12); }
    .top { background: linear-gradient(135deg, #0c241e 0%, #163c34 55%, #1e5145 100%); color: #ffffff; padding: 28px 32px; border-bottom: 3px solid #7dc6b2; }
    .motto { font-family: ui-monospace, monospace; font-size: 10px; letter-spacing: 0.16em; text-transform: uppercase; color: #b6e2d5; margin: 0 0 10px 0; }
    .top h2 { margin: 0; font-family: Georgia, serif; font-size: 24px; line-height: 1.2; }
    .body { padding: 30px 32px; }
    .body p { margin: 0 0 22px 0; color: #475569; font-size: 15px; line-height: 1.6; }
    .btn { display: inline-block; background: #163c34; color: #ffffff; border: 0; border-radius: 9999px; padding: 12px 24px; font-size: 14px; font-weight: 600; cursor: pointer; text-decoration: none; }
  </style>
</head>
<body>
  <div class="card">
    <div class="top">
      <p class="motto">Curiosity Over Memorisation</p>
      <h2>You&rsquo;re currently offline</h2>
    </div>
    <div class="body">
      <p>Applied Cognitio Olympiad Bangladesh requires an internet connection to load this page. Check your Wi-Fi or mobile data and try again.</p>
      <button class="btn" onclick="window.location.reload()">Try again</button>
    </div>
  </div>
</body>
</html>`;

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(async (cache) => {
      await Promise.allSettled(
        PRECACHE_URLS.map((url) =>
          cache.add(new Request(url, { cache: "reload" })),
        ),
      );
    }),
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(
        keys
          .filter((key) => key.startsWith("acob-offline-") && key !== CACHE_NAME)
          .map((key) => caches.delete(key)),
      ),
    ),
  );
  self.clients.claim();
});

function isCacheableStaticPath(pathname) {
  return (
    pathname.startsWith("/_next/static/") ||
    pathname.startsWith("/assets/") ||
    pathname.startsWith("/favicon_io/")
  );
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  if (url.pathname.startsWith("/api/") || url.pathname.startsWith("/_next/webpack-hmr")) return;

  const accept = request.headers.get("accept") || "";
  if (accept.includes("text/event-stream")) return;

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (url.pathname === OFFLINE_URL && response && response.ok) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(OFFLINE_URL, copy));
          }
          return response;
        })
        .catch(async () => {
          const cached = await caches.match(OFFLINE_URL);
          if (cached) return cached;
          return new Response(INLINE_FALLBACK_HTML, {
            status: 200,
            headers: { "Content-Type": "text/html; charset=utf-8" },
          });
        }),
    );
    return;
  }

  if (isCacheableStaticPath(url.pathname)) {
    event.respondWith(
      fetch(request)
        .then((response) => {
          if (response && response.ok && response.type === "basic") {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => caches.match(request)),
    );
  }
});
