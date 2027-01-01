const CACHE = "ngocanh-v20270101-nhac-tu-dong-v20";
const TINH = "ngocanh-tinh-1";   // hình, thư viện: hiện ngay bản đã lưu, đồng thời tải bản mới cho lần sau (TV mở nhanh hơn)
self.addEventListener("install", (e) => { self.skipWaiting(); });
self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE && k !== TINH).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
// Chốt an toàn: công cụ tự đồng bộ từng đẩy lên tệp còn dấu xung đột git làm mọi game mất nhạc, mất đồng hồ (01/01/2027).
// Gặp tệp như vậy thì bỏ dấu, giữ phần đang có trên trang, để game vẫn chạy.
function vaXungDot(res) {
  if (!res || res.status !== 200 || res.redirected || !/javascript|html/.test(res.headers.get("content-type") || "") || +(res.headers.get("content-length") || 0) > 700000) return res;
  return res.clone().text().then((t) => {
    if (!/^<<<<<<< /m.test(t) || !/^>>>>>>> /m.test(t)) return res;
    const sach = t.replace(/^<<<<<<< .*\r?\n([\s\S]*?)^=======\r?\n[\s\S]*?^>>>>>>> .*(\r?\n|$)/gm, "$1");
    return new Response(sach, { status: 200, headers: { "content-type": res.headers.get("content-type") } });
  }).catch(() => res);
}
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const u = new URL(e.request.url);
  if (u.origin !== location.origin) return;
  // Bỏ qua hoàn toàn các yêu cầu Range và tệp video/âm thanh để trình duyệt Safari iOS & TV LG phát trực tiếp chuẩn HTTP 206
  if (e.request.headers.has("range") || /\.(mp4|webm|m4v|mov|mp3|wav|ogg|m4a)$/i.test(u.pathname)) return;
  if (/\/(anh|img|hinh|hinh3d|thu-vien)\/[^?]*\.(webp|png|jpg|svg|js|css|woff2)$/i.test(u.pathname)) {
    e.respondWith(caches.open(TINH).then((c) => c.match(e.request).then((cu) => {
      const moi = fetch(e.request).then((res) => { if (res && res.status === 200) c.put(e.request, res.clone()).catch(() => {}); return res; });
      if (cu) { moi.catch(() => {}); return cu; }
      return moi;
    })));
    return;
  }
  e.respondWith(
    fetch(e.request).then(vaXungDot).then((res) => {
      if (res && res.status === 200 && /\.(js|css|json|html|webp|png|svg)$/i.test(u.pathname)) {
        const clone = res.clone();
        caches.open(CACHE).then((c) => c.put(e.request, clone)).catch(() => {});
      }
      return res;
    }).catch(() => caches.match(e.request))
  );
});
