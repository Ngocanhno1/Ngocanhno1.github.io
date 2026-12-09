/* Bảo vệ hiển thị siêu nhẹ cho Sách Truyện & Game trên iPhone Safari + Smart TV LG (V3 — 09/12/2026)
   - KHÔNG dùng setInterval quét DOM liên tục (tối ưu tuyệt đối tốc độ Smart TV LG webOS).
   - Mở khóa âm thanh iOS Safari ngay từ cú chạm đầu tiên.
   - Riêng Sách Truyện trên điện thoại: ẩn nút ngôi nhà tròn nổi đè chữ và tự khôi phục ảnh gốc nếu <video> lỗi.
*/
(function () {
  if (window.__vaTruyenMobileTvV3) return;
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

  if (!/sach-truyen/i.test(location.href)) return;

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
          var href = (el.getAttribute("href") || "").toLowerCase();
          var al = (el.getAttribute("aria-label") || el.getAttribute("title") || "").toLowerCase();
          var hasHomeImg = !!el.querySelector("img[src*='home'], img[src*='nha'], svg");
          if (href === "/" || href.indexOf("index.html") !== -1 || al.indexOf("trang chủ") !== -1 || al.indexOf("home") !== -1 || hasHomeImg) {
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
