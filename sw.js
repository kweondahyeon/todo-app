// 오프라인·빠른 시작용 캐시. 앱을 고치면 VERSION만 올리면 됩니다.
const VERSION = "todo-v50";
const FILES = ["./", "index.html", "app.css", "app.js", "config.js", "manifest.webmanifest", "icons/modu-180.png", "icons/modu-192.png", "icons/modu-512.png", "icons/modu-32.png", "icons/modu-64.png"];
const LIB = "https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.45.4/dist/umd/supabase.min.js";
self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" }))).then(() => c.add(LIB).catch(() => {}))));
  self.skipWaiting();
});
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k.indexOf("todo-") === 0 && k !== VERSION).map((k) => caches.delete(k))))); self.clients.claim(); });
// 앱 파일과 로그인 라이브러리는 폰에 저장된 것을 바로 씀 (인터넷을 기다리지 않음)
// 새 버전은 sw.js가 바뀌면 받아 두고, 앱이 알아서 한 번 새로 고침
self.addEventListener("fetch", (e) => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET") return;
  if (u.origin !== location.origin && u.host !== "cdn.jsdelivr.net") return;
  const isPage = e.request.mode === "navigate";
  e.respondWith(
    caches.open(VERSION).then((c) =>
      c.match(isPage ? "index.html" : e.request, { ignoreSearch: true }).then((hit) =>
        hit || fetch(e.request).then((r) => { if (r.ok) c.put(e.request, r.clone()); return r; }).catch(() => c.match("index.html"))
      )
    )
  );
});
