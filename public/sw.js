const CACHE_NAME = "acob-offline-v2";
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
    * { box-sizing: border-box; }
    body { margin: 0; min-height: 100dvh; display: flex; flex-direction: column; background: #f3f4f1; color: #0f172a; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, sans-serif; }
    header { height: 64px; display: flex; align-items: center; justify-content: space-between; padding: 0 24px; border-bottom: 1px solid #e2e8f0; background: #f3f4f1; }
    .brand { font-family: Georgia, serif; font-size: 20px; font-weight: 700; letter-spacing: -0.02em; color: #0f172a; }
    .pill { font-family: ui-monospace, monospace; font-size: 11px; text-transform: uppercase; letter-spacing: 0.12em; padding: 6px 12px; border-radius: 9999px; background: #fef3c7; color: #78350f; border: 1px solid #fde68a; }
    main { flex: 1; display: flex; flex-direction: column; align-items: center; justify-content: center; text-align: center; padding: 64px 24px; background: linear-gradient(135deg, #0c241e 0%, #163c34 55%, #0a1d18 100%); color: #ffffff; }
    h1 { margin: 0; font-family: Georgia, serif; font-size: clamp(32px, 5vw, 52px); line-height: 1.08; letter-spacing: -0.03em; }
    .motto { margin: 18px 0 0 0; font-family: Georgia, serif; font-size: 20px; color: #b6e2d5; }
    .copy { margin: 18px auto 0 auto; max-width: 540px; font-size: 16px; line-height: 1.65; color: rgba(226, 232, 240, 0.9); }
    .btn { margin-top: 32px; background: #ffffff; color: #0f172a; border: 0; border-radius: 9999px; padding: 14px 30px; font-size: 15px; font-weight: 600; cursor: pointer; box-shadow: 0 4px 20px rgba(0, 0, 0, 0.35); }
    footer { padding: 18px 24px; background: #163c34; border-top: 1px solid #1e5145; color: rgba(255, 255, 255, 0.8); font-size: 12px; text-align: center; }
  </style>
</head>
<body>
  <header>
    <span class="brand">ACOB</span>
    <span class="pill">Offline</span>
  </header>
  <main>
    <h1>You&rsquo;re Currently Offline</h1>
    <p class="motto">Curiosity Over Memorisation</p>
    <p class="copy">Applied Cognitio Olympiad Bangladesh needs an active internet connection to load live Olympiads, results, and your participant portal.</p>
    <button class="btn" onclick="window.location.reload()">Try again</button>
  </main>
  <footer>&copy; Applied Cognitio Olympiad Bangladesh &middot; Dhaka, Bangladesh</footer>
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
