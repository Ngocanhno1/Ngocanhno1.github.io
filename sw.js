const CACHE = "ngocanh-v20261216-tv-video-giongdoc-webaudio-v58";
self.addEventListener("install", (e) => { self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  // Bỏ qua hoàn toàn các yêu cầu Range và tệp video/âm thanh để trình duyệt Safari iOS & TV LG phát trực tiếp chuẩn HTTP 206
  if (e.request.headers.has("range") || /\.(mp4|webm|m4v|mov|mp3|wav|ogg|m4a)$/i.test(u.pathname)) return;
  e.respondWith(
    fetch(e.request).then((res) => {
      if (res && res.status === 200 && /\.(js|css|json|html|webp|png|svg)$/i.test(u.pathname)) {
        const clone = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, clone)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(e.request))
  );
});
