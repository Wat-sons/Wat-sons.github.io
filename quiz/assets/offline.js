// Both installable scopes belong to the same static site, including on GitHub Pages.
function serveArchive(relativeRoot) {
  const root = new URL(relativeRoot, self.registration.scope);
  const prefix = "quiz-hub:" + root.pathname + ":";
  const version = prefix + "paper-11";
  const assets = [
    "index.html", "banks.json", "manifest.webmanifest", "icon-192.png", "icon-512.png",
    "assets/site.css", "assets/site.js", "assets/home.css", "assets/home.js",
    "assets/mark.svg", "assets/ascent.webp", "assets/noto-display.woff2",
    "assets/cloud-core.js", "assets/cloud-api.js", "assets/cloud.js", "assets/cloud.css",
    "blockchain/index.html", "blockchain/manifest.webmanifest",
    "blockchain/icon-192.png", "blockchain/icon-512.png",
    "blockchain/quiz.css", "blockchain/quiz.js", "blockchain/import.js", "blockchain/questions.js",
    "blockchain/vendor/mammoth.browser.min.js", "blockchain/vendor/xlsx.full.min.js",
    "blockchain/templates/题目导入模板.xlsx", "blockchain/templates/题目导入模板.docx",
    "xisi/index.html", "xisi/questions.js", "xisi/manifest.webmanifest", "xisi/sw.js",
    "network/index.html", "network/questions.js", "network/manifest.webmanifest", "network/sw.js",
    "network/network-images/q287.png", "network/network-images/q518.png",
    "network/network-images/q938.png", "network/network-images/q951.png",
    "network/network-images/q959.png", "network/network-images/q967.png",
    "network/network-images/q1562.png", "network/network-images/q1575.png",
    "javaweb/index.html", "javaweb/questions.js", "javaweb/manifest.webmanifest", "javaweb/sw.js",
    "javaweb/import-report.json",
    "javaweb-homework/index.html", "javaweb-homework/questions.js",
    "javaweb-homework/manifest.webmanifest", "javaweb-homework/sw.js",
    "javaweb-homework/images/comprehensive-practice.jpg"
  ].map(path => new URL(path, root).href);

  self.addEventListener("install", event => {
    event.waitUntil((async () => {
      const cache = await caches.open(version);
      const existing = new Set((await cache.keys()).map(req => req.url));
      const missing = assets.filter(url => !existing.has(url));
      await cache.addAll(missing.map(url => new Request(url, {cache: "reload"})));
      await self.skipWaiting();
    })());
  });

  self.addEventListener("activate", event => {
    event.waitUntil((async () => {
      for (const key of await caches.keys()) {
        if (key === "quiz-home-v1" || key === "blockchain-quiz-v3") {
          await caches.delete(key);
          continue;
        }
        if (key.startsWith(prefix) && key !== version) await caches.delete(key);
      }
      await self.clients.claim();
    })());
  });

  self.addEventListener("fetch", event => {
    const req = event.request;
    const url = new URL(req.url);
    if (req.method !== "GET" || !url.href.startsWith(root.href)) return;
    const navigate = req.mode === "navigate";
    if (navigate && url.pathname.endsWith("/")) url.pathname += "index.html";
    if (navigate) url.search = "";
    const key = url.href;
    const live = navigate || key === new URL("banks.json", root).href;
    // Network-first for registry and pages. Static files use the local copy and
    // refresh in the background, including assets of newly visited banks.
    const cached = caches.open(version).then(cache => cache.match(key));
    const update = (async () => {
      if (!self.navigator.onLine && await cached) return;
      const response = await fetch(req);
      if (response.ok && response.type === "basic") {
        const copy = response.clone();
        const cache = await caches.open(version);
        await cache.put(key, copy).catch(() => {});
      }
      return response;
    })().catch(() => undefined);
    event.waitUntil(update);
    event.respondWith((async () => {
      if (live) return (await update) || (await cached) || Response.error();
      return (await cached) || (await update) || Response.error();
    })());
  });
}
