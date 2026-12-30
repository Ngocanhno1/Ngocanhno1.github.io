/* Tối ưu tốc độ khung hình ổn định trên Smart TV LG webOS & Điện thoại di động (V2 - 29/12/2026)
   - Đồng bộ phát hiện TV với che-do-tv.js, tuyệt đối KHÔNG bọc chồng requestAnimationFrame 2 lần.
   - Cung cấp window.TV_DPR để mọi game Canvas 2D tự khóa mật độ điểm ảnh <= 1 trên TV LG. */
(function (root) {
  if (root.__toiUuTvMuot) return;
  root.__toiUuTvMuot = true;

  var ua = navigator.userAgent || "";
  var laTV = !!root.CHE_DO_TV ||
             /Web0S|webOS|SmartTV|SMART-TV|Tizen|BRAVIA|AppleTV|NetCast|TV/i.test(ua) ||
             (window.innerWidth >= 1200 && !("ontouchstart" in window) && (navigator.hardwareConcurrency || 4) <= 4);

  root.TV_DPR = laTV ? Math.min(1, 1280 / Math.max(1280, window.innerWidth || 1280)) : Math.min(window.devicePixelRatio || 1, 1.5);

  // Chỉ chặn nhảy bước dt nếu che-do-tv.js CHƯA bọc requestAnimationFrame (tránh bọc 2 tầng gây tụt FPS)
  if (laTV && !root.__cheDoTvRaf && !root.CHE_DO_TV && typeof root.requestAnimationFrame === "function") {
    var origRAF = root.requestAnimationFrame.bind(root);
    var lastT = 0;
    var virtT = 0;
    root.requestAnimationFrame = function (cb) {
      return origRAF(function (now) {
        if (!lastT) {
          lastT = now;
          virtT = now;
        } else {
          var dt = now - lastT;
          lastT = now;
          if (dt > 40) dt = 40;
          if (dt < 0) dt = 16.67;
          virtT += dt;
        }
        cb(virtT);
      });
    };
  }

  function khoiDongEm() {
    if (!document.body) return;
    document.body.classList.add("dang-khoi-dong");
    if (laTV) {
      document.documentElement.classList.add("tv-nhe");
      document.body.classList.add("che-do-tv");
    }

    // Tự gắn decoding="async" & lazy cho ảnh ngoài khung nhìn đầu tiên
    var imgs = document.querySelectorAll("img");
    for (var i = 0; i < imgs.length; i++) {
      if (!imgs[i].hasAttribute("decoding")) imgs[i].setAttribute("decoding", "async");
      if (i > 4 && !imgs[i].hasAttribute("loading")) imgs[i].setAttribute("loading", "lazy");
    }

    if (!document.querySelector('meta[name="viewport"]')) {
      var m = document.createElement("meta");
      m.name = "viewport";
      m.content = "width=device-width, initial-scale=1, maximum-scale=1, viewport-fit=cover";
      document.head.appendChild(m);
    }

    requestAnimationFrame(function () {
      setTimeout(function () {
        if (document.body) document.body.classList.remove("dang-khoi-dong");
      }, laTV ? 320 : 150);
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", khoiDongEm);
  } else {
    khoiDongEm();
  }

  document.addEventListener("visibilitychange", function () {
    if (!document.body) return;
    if (document.hidden) document.body.classList.add("tab-an");
    else document.body.classList.remove("tab-an");
  });
})(window);
