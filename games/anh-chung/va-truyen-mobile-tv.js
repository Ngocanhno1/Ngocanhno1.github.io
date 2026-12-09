/* Bảo vệ hiển thị & điều khiển cảm ứng toàn hệ thống cho iPhone Safari + Smart TV LG (V5 — 09/12/2026)
   - QUY TẮC CHUNG TRÊN MỌI GAME (/games/...):
     + KHÔNG thả nút ngôi nhà tròn (#nutVeNha) lơ lửng giữa màn hình chơi trên điện thoại.
     + KHÔNG để nút nhạc nền (🎵) đè lên nút Trang chủ / D-pad / nút chức năng ở góc dưới.
     + KHÔNG dùng setInterval quét DOM liên tục (giữ Smart TV LG webOS chạy siêu nhẹ).
   - RIÊNG THỢ MỎ NHÍ trên iPhone:
     + Ẩn hoàn toàn hộp chữ #hint ("Đào tiếp từ chỗ cũ nhé!") đè lên phím ▼ và ► của D-pad.
     + Giải phóng 100% cụm 4 phím D-pad (▲ ◄ ▼ ►) to rõ + bổ sung vuốt trực tiếp trên nền đất (#cv) để đào.
     + Đưa nút Trang chủ & Nhạc lên gọn góc trên phải, tách xa hoàn toàn khỏi vùng chơi.
*/
(function () {
  if (window.__vaTruyenMobileTvV5) return;
  window.__vaTruyenMobileTvV5 = true;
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
  var isInGame = location.pathname.indexOf("/games/") !== -1;

  // 2. Quy tắc CSS chung cho MỌI game (/games/...) trên điện thoại (iPhone)
  if (isInGame) {
    var stAll = document.createElement("style");
    stAll.id = "ll-clean-all-games-mobile";
    stAll.textContent = [
      "@media (max-width: 900px) {",
      "  /* Không bao giờ thả nút ngôi nhà tròn lơ lửng giữa cạnh trái trong game */",
      "  #nutVeNha { top: max(8px, env(safe-area-inset-top, 0px)) !important; left: 8px !important; bottom: auto !important; transform: none !important; width: 38px !important; height: 38px !important; opacity: 0.85 !important; z-index: 88 !important; }",
      "  /* Đẩy nút nhạc nền lên góc trên phải gọn gàng để không bao giờ đè nút góc dưới (D-pad / Trang chủ / Tủ sách) */",
      "  button[aria-label*='nhạc'], button[title*='nhạc'], #nutNhac { top: max(8px, env(safe-area-inset-top, 0px)) !important; right: 8px !important; bottom: auto !important; left: auto !important; width: 38px !important; height: 38px !important; z-index: 89 !important; }",
      "}"
    ].join("\n");
    (document.head || document.documentElement).appendChild(stAll);
  }

  // 3. Vá triệt để THỢ MỎ NHÍ trên iPhone / màn hình cảm ứng
  if (/tho-mo-nhi/i.test(href)) {
    var stTM = document.createElement("style");
    stTM.id = "ll-fix-thomo-iphone-v5";
    stTM.textContent = [
      "@media (max-width: 900px), (pointer: coarse) {",
      "  /* ẨN HẲN hộp chữ #hint ('Đào tiếp từ chỗ cũ nhé!') từng đè kín phím ▼ và ► của D-pad */",
      "  #hint { display: none !important; pointer-events: none !important; }",
      "  /* Ẩn nút ngôi nhà tròn nổi giữa màn hình vì Thợ Mỏ đã có nút Trang chủ riêng */",
      "  #nutVeNha { display: none !important; }",
      "  /* Giải phóng 100% cụm phím D-pad to rõ ở góc dưới trái */",
      "  #pad { position: fixed !important; left: 16px !important; bottom: max(26px, calc(env(safe-area-inset-bottom, 0px) + 14px)) !important; z-index: 95 !important; touch-action: none !important; -webkit-user-select: none !important; user-select: none !important; -webkit-touch-callout: none !important; }",
      "  #pad button, #pad .btn { min-width: 56px !important; min-height: 56px !important; touch-action: none !important; -webkit-user-select: none !important; user-select: none !important; -webkit-touch-callout: none !important; opacity: 0.94 !important; }",
      "  /* Nút Trang chủ đưa lên góc trên phải, tách hẳn nút nhạc nền (right: 8px) */",
      "  #homeBtn { top: max(8px, env(safe-area-inset-top, 0px)) !important; right: 54px !important; bottom: auto !important; left: auto !important; padding: 6px 12px !important; font-size: 13px !important; min-height: 38px !important; z-index: 90 !important; }",
      "  /* Nút nhạc nền gọn ở góc trên phải */",
      "  button[aria-label*='nhạc'], button[title*='nhạc'], #nutNhac { top: max(8px, env(safe-area-inset-top, 0px)) !important; right: 8px !important; bottom: auto !important; left: auto !important; width: 38px !important; height: 38px !important; z-index: 91 !important; }",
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

      // Ẩn nút Trang chủ khi đang đào đất nếu cần gọn tối đa, hoặc giữ gọn góc trên phải (không đè bất kỳ thứ gì)
      // Bổ sung vuốt trực tiếp trên canvas #cv để di chuyển & đào cực nhạy trên iPhone
      var cv = document.getElementById("cv");
      if (cv && !cv.dataset.llSwipeReady) {
        cv.dataset.llSwipeReady = "1";
        var sx = 0, sy = 0;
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
        }, { passive: true });
      }
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", kichHoatDieuKhienThoMo);
    else kichHoatDieuKhienThoMo();
    setTimeout(kichHoatDieuKhienThoMo, 800);
    return;
  }

  // 4. Tách nút âm thanh trên Rung Chuông Vàng (iPhone)
  if (/rung-chuong-vang/i.test(href)) {
    var stRCV = document.createElement("style");
    stRCV.textContent = "@media (max-width: 760px) { #nutAmThanh { top: max(8px, env(safe-area-inset-top, 0px)) !important; right: 54px !important; bottom: auto !important; } }";
    (document.head || document.documentElement).appendChild(stRCV);
    return;
  }

  // 5. Đua Thuyền: dời nút về nhà lên góc trên trái (TV & iPhone)
  if (/dua-thuyen/i.test(href)) {
    var stDT = document.createElement("style");
    stDT.textContent = "#nutVeNha { top: 10px !important; left: 10px !important; bottom: auto !important; z-index: 90 !important; }";
    (document.head || document.documentElement).appendChild(stDT);
    return;
  }

  // 6. Bảo vệ Sách Truyện trên điện thoại (ẩn hẳn nút Home tròn đè chữ + tự fallback ảnh khi video lỗi)
  if (!/sach-truyen/i.test(href)) return;

  var stST = document.createElement("style");
  stST.textContent = "@media (max-width: 900px) { #nutVeNha { display: none !important; } }";
  (document.head || document.documentElement).appendChild(stST);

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
