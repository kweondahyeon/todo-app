// 오프라인용 캐시. 앱을 고치면 VERSION만 올리면 됩니다.
const VERSION = "todo-v6";
const FILES = ["./", "index.html", "app.css", "app.js", "config.js", "manifest.webmanifest", "icons/icon-180.png", "icons/icon-192.png", "icons/icon-512.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.indexOf("todo-") === 0 && k !== VERSION).map((k) => caches.delete(k))))); self.clients.claim(); });
// 앱 파일 · supabase 라이브러리 · 제목 글꼴만 캐시 (동기화 요청은 건드리지 않음)
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (u.origin !== location.origin && u.host !== "cdn.jsdelivr.net" && u.host !== "fonts.googleapis.com" && u.host !== "fonts.gstatic.com") return;
  e.respondWith(
    fetch(e.request).then((r) => { const copy = r.clone(); caches.open(VERSION).then((c) => c.put(e.request, copy)); return r; })
      .catch(() => caches.match(e.request, { ignoreSearch: true }).then((r) => r || caches.match("index.html")))
  );
});
