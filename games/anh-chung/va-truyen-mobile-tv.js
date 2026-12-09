/* Bảo vệ hiển thị & điều khiển cảm ứng cho Sách Truyện & Game trên iPhone Safari + Smart TV LG (V4 — 09/12/2026)
   - KHÔNG dùng setInterval quét DOM liên tục (tối ưu tuyệt đối tốc độ Smart TV LG webOS).
   - Mở khóa âm thanh iOS Safari ngay từ cú chạm đầu tiên.
   - Vá triệt để Thợ Mỏ Nhí trên iPhone: nâng D-pad lên trên thanh safe-area, chống chặn chạm bởi #hint,
     bổ sung vuốt trực tiếp trên màn hình để di chuyển/đào, tách nút Trang chủ khỏi nút Nhạc.
   - Tách nút chồng chéo trên Rung Chuông Vàng & Đua Thuyền.
   - Riêng Sách Truyện trên điện thoại: ẩn nút ngôi nhà tròn nổi đè chữ và tự khôi phục ảnh gốc nếu <video> lỗi.
*/
(function () {
  if (window.__vaTruyenMobileTvV4) return;
  window.__vaTruyenMobileTvV4 = true;
  window.__vaTruyenMobileTvV3 = true;

  // 1. Mở khóa âm thanh iOS Safari trên lần chạm đầu tiên
  function moKhoaAmThanhIOS() {
    try {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (AC) {
        var ctx = new AC();
        if (ctx.state === "suspended") ctx.resume();
      }
      if (!window.__llSharedAudio) {
        var a = new Audio();
        a.setAttribute("playsinline", "");
        a.muted = true;
        var p = a.play();
        if (p && p.catch) p.catch(function () {});
        a.pause();
        a.muted = false;
        window.__llSharedAudio = a;
      }
    } catch (e) {}
    document.removeEventListener("touchstart", moKhoaAmThanhIOS, true);
    document.removeEventListener("click", moKhoaAmThanhIOS, true);
  }
  document.addEventListener("touchstart", moKhoaAmThanhIOS, true);
  document.addEventListener("click", moKhoaAmThanhIOS, true);

  var href = location.href || "";

  // 2. Vá triệt để THỢ MỎ NHÍ trên iPhone / màn hình cảm ứng
  if (/tho-mo-nhi/i.test(href)) {
    var stTM = document.createElement("style");
    stTM.id = "ll-fix-thomo-iphone";
    stTM.textContent = [
      "@media (max-width: 900px), (pointer: coarse) {",
      "  #pad { position: fixed !important; left: 14px !important; bottom: max(74px, calc(env(safe-area-inset-bottom, 0px) + 60px)) !important; z-index: 95 !important; touch-action: none !important; -webkit-user-select: none !important; user-select: none !important; -webkit-touch-callout: none !important; }",
      "  #pad button, #pad .btn { min-width: 54px !important; min-height: 54px !important; touch-action: none !important; -webkit-user-select: none !important; user-select: none !important; -webkit-touch-callout: none !important; opacity: 0.92 !important; }",
      "  #hint { pointer-events: none !important; bottom: max(10px, env(safe-area-inset-bottom, 0px)) !important; z-index: 10 !important; max-width: 92vw !important; font-size: 13px !important; }",
      "  #homeBtn { top: 10px !important; right: 10px !important; bottom: auto !important; left: auto !important; z-index: 90 !important; }",
      "  canvas#cv { touch-action: none !important; }",
      "}"
    ].join("\n");
    (document.head || document.documentElement).appendChild(stTM);

    function kichHoatDieuKhienThoMo() {
      var isTouch = ("ontouchstart" in window) || (navigator.maxTouchPoints > 0) || (window.innerWidth <= 900);
      var pad = document.getElementById("pad");
      if (pad && isTouch) {
        pad.classList.remove("hide");
      }

      // Bổ sung vuốt trực tiếp trên canvas #cv để di chuyển & đào cực nhạy trên iPhone
      var cv = document.getElementById("cv");
      if (cv && !cv.dataset.llSwipeReady) {
        cv.dataset.llSwipeReady = "1";
        var sx = 0, sy = 0, swiped = false;
        function banPhim(k) {
          try {
            window.dispatchEvent(new KeyboardEvent("keydown", { key: k, code: k, bubbles: true }));
            document.dispatchEvent(new KeyboardEvent("keydown", { key: k, code: k, bubbles: true }));
            setTimeout(function () {
              window.dispatchEvent(new KeyboardEvent("keyup", { key: k, code: k, bubbles: true }));
              document.dispatchEvent(new KeyboardEvent("keyup", { key: k, code: k, bubbles: true }));
            }, 90);
          } catch (e) {}
        }
        cv.addEventListener("touchstart", function (e) {
          if (!e.touches || !e.touches.length) return;
          sx = e.touches[0].clientX;
          sy = e.touches[0].clientY;
          swiped = false;
        }, { passive: true });
        cv.addEventListener("touchmove", function (e) {
          if (!e.touches || !e.touches.length) return;
          var dx = e.touches[0].clientX - sx;
          var dy = e.touches[0].clientY - sy;
          if (Math.abs(dx) < 28 && Math.abs(dy) < 28) return;
          var k = Math.abs(dx) > Math.abs(dy)
            ? (dx > 0 ? "ArrowRight" : "ArrowLeft")
            : (dy > 0 ? "ArrowDown" : "ArrowUp");
          banPhim(k);
          sx = e.touches[0].clientX;
          sy = e.touches[0].clientY;
          swiped = true;
        }, { passive: true });
      }
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", kichHoatDieuKhienThoMo);
    else kichHoatDieuKhienThoMo();
    setTimeout(kichHoatDieuKhienThoMo, 800);
    return;
  }

  // 3. Tách nút chồng chéo trên Rung Chuông Vàng (iPhone)
  if (/rung-chuong-vang/i.test(href)) {
    var stRCV = document.createElement("style");
    stRCV.textContent = "@media (max-width: 760px) { #nutAmThanh { right: 64px !important; } }";
    (document.head || document.documentElement).appendChild(stRCV);
    return;
  }

  // 4. Tách nút về nhà khỏi khung trên Đua Thuyền (TV & iPhone)
  if (/dua-thuyen/i.test(href)) {
    var stDT = document.createElement("style");
    stDT.textContent = "#nutVeNha { top: 10px !important; left: 10px !important; bottom: auto !important; z-index: 90 !important; }";
    (document.head || document.documentElement).appendChild(stDT);
    return;
  }

  // 5. Bảo vệ Sách Truyện trên điện thoại (ẩn nút Home đè chữ + tự fallback ảnh khi video lỗi)
  if (!/sach-truyen/i.test(href)) return;

  function xuLyNutHomeDeChu() {
    try {
      if (window.innerWidth > 900) return;
      var els = document.querySelectorAll("a, button");
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (!el.offsetParent) continue;
        var rect = el.getBoundingClientRect();
        if (rect.width > 24 && rect.width <= 68 && rect.height > 24 && rect.height <= 68 &&
            rect.left <= 32 && rect.top >= 140 && rect.top <= window.innerHeight * 0.78) {
          var hrefAttr = (el.getAttribute("href") || "").toLowerCase();
          var al = (el.getAttribute("aria-label") || el.getAttribute("title") || "").toLowerCase();
          var hasHomeImg = !!el.querySelector("img[src*='home'], img[src*='nha'], svg");
          if (hrefAttr === "/" || hrefAttr.indexOf("index.html") !== -1 || al.indexOf("trang chủ") !== -1 || al.indexOf("home") !== -1 || hasHomeImg) {
            el.style.setProperty("display", "none", "important");
          }
        }
      }
    } catch (e) {}
  }

  function baoVeKhungTranh() {
    try {
      var vids = document.querySelectorAll("video");
      for (var i = 0; i < vids.length; i++) {
        var v = vids[i];
        if (v.dataset.llGuard) continue;
        v.dataset.llGuard = "1";
        (function (vid) {
          function khoiPhucAnh() {
            var next = vid.nextSibling;
            if (next && next.tagName === "IMG") {
              next.style.display = "";
              next.style.visibility = "visible";
              next.style.opacity = "1";
            }
            if (vid.parentNode) vid.parentNode.removeChild(vid);
          }
          vid.addEventListener("error", khoiPhucAnh);
          setTimeout(function () {
            if (vid.parentNode && vid.readyState < 2 && vid.videoWidth === 0) khoiPhucAnh();
          }, 5000);
        })(v);
      }
    } catch (e) {}
  }

  var timer = null;
  function chayDebounced() {
    if (timer) return;
    timer = setTimeout(function () {
      timer = null;
      xuLyNutHomeDeChu();
      baoVeKhungTranh();
    }, 250);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", chayDebounced);
  else chayDebounced();

  if (document.body) {
    new MutationObserver(chayDebounced).observe(document.body, { childList: true, subtree: true });
  }
})();
