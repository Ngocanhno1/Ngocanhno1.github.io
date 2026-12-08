/* Vá hiển thị Sách Truyện trên iPhone Safari & Smart TV LG (V1 — 08/12/2026)
   1. Gỡ/dời nút ngôi nhà (Home) nổi đang đè lên chữ truyện trên điện thoại (vì đã có nút '< Trang chủ' góc trên).
   2. Bảo vệ khung tranh/video: nếu <video> lỗi hoặc không nạp được hình sau 4 giây trên iPhone, tự khôi phục <img> gốc.
   3. Mở khóa âm thanh iOS Safari ngay từ cú chạm đầu tiên.
*/
(function () {
  if (window.__vaTruyenMobileTvV1) return;
  window.__vaTruyenMobileTvV1 = true;

  var laSachTruyen = /sach-truyen/i.test(location.href);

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

  if (!laSachTruyen) return;

  // 2. Xử lý nút ngôi nhà tròn nổi bị đè lên chữ trên màn hình dọc điện thoại
  function xuLyNutHomeDeChu() {
    try {
      if (window.innerWidth > 900) return;
      var els = document.querySelectorAll("a, button");
      for (var i = 0; i < els.length; i++) {
        var el = els[i];
        if (!el.offsetParent) continue;
        var rect = el.getBoundingClientRect();
        // Nút tròn nhỏ (<65px) nằm sát mép trái ở khoảng giữa màn hình (y từ 150px đến 75% chiều cao)
        if (rect.width > 24 && rect.width <= 68 && rect.height > 24 && rect.height <= 68 &&
            rect.left <= 32 && rect.top >= 140 && rect.top <= window.innerHeight * 0.78) {
          var href = (el.getAttribute("href") || "").toLowerCase();
          var txt = (el.innerText || "").trim();
          var al = (el.getAttribute("aria-label") || el.getAttribute("title") || "").toLowerCase();
          var hasHomeImg = !!el.querySelector("img[src*='home'], img[src*='nha'], svg");
          if (href === "/" || href.indexOf("index.html") !== -1 || al.indexOf("trang chủ") !== -1 || al.indexOf("home") !== -1 || txt === "🏠" || hasHomeImg) {
            el.style.setProperty("display", "none", "important");
          }
        }
      }
    } catch (e) {}
  }

  // 3. Bảo vệ khung tranh/video: nếu <video> bị lỗi hoặc không lên hình -> khôi phục ngay <img> gốc
  function baoVeKhungTranh() {
    try {
      var vids = document.querySelectorAll("video.ll-auto-video, video");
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
            if (vid.parentNode && vid.readyState < 2 && vid.videoWidth === 0) {
              khoiPhucAnh();
            }
          }, 5000);
        })(v);
      }
    } catch (e) {}
  }

  function chayBaoVe() {
    xuLyNutHomeDeChu();
    baoVeKhungTranh();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", chayBaoVe);
  else chayBaoVe();

  var mo = new MutationObserver(chayBaoVe);
  if (document.body) mo.observe(document.body, { childList: true, subtree: true });
  setInterval(chayBaoVe, 1500);
})();
