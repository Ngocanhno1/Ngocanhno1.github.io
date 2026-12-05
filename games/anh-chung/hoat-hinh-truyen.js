/* Trình phát Video Hoạt Hình AI Gemini (V6.1 — 05/12/2026, Claude: clip lấp đầy khung tranh, dừng khi ẩn tab)
   1. Chỉ phát <video> cho các clip hoạt hình AI đẹp từ Gemini có trong video/veo-done.json (bỏ sạch clip SVD-XT/FFmpeg tạm).
   2. Ép đủ thuộc tính autoplay muted loop playsinline webkit-playsinline để phát mượt 100% trên iPhone Safari & Smart TV LG webOS.
   3. Các ảnh .webp chưa có clip Gemini AI dùng chuyển động điện ảnh Ken Burns cực nhẹ (~2.5% trong 22s, không gây chóng mặt).
   4. Vá nút Home trên màn hình điện thoại (không đè vào tiêu đề/chữ truyện).
*/
(function () {
  if (window.__hoatHinhTruyenV6) return;
  window.__hoatHinhTruyenV6 = true;
  window.__hoatHinhTruyenV5 = true;
  window.__hoatHinhTruyenV4 = true;
  window.__hoatHinhTruyenV3 = true;
  window.__hoatHinhTruyenV2 = true;

  var CO_VIDEO_AI = {
    "tuan-01-bia": 1,
    "tuan-16-bia": 1, "tuan-16-1": 1, "tuan-16-2": 1, "tuan-16-3": 1, "tuan-16-4": 1, "tuan-16-5": 1, "tuan-16-6": 1,
    "tuan-17-bia": 1, "tuan-17-1": 1, "tuan-17-2": 1, "tuan-17-3": 1, "tuan-17-4": 1,
    "tuan-30-bia": 1, "tuan-30-1": 1, "tuan-30-2": 1, "tuan-30-3": 1, "tuan-30-4": 1, "tuan-30-5": 1, "tuan-30-6": 1
  };
  var LA_TRUYEN_HOAC_KY_NANG = /(sach-truyen|ky-nang)/i.test(location.href);

  function chenStyleV6() {
    var old4 = document.getElementById("ll-hh-v4-css");
    if (old4 && old4.parentNode) old4.parentNode.removeChild(old4);
    if (document.getElementById("ll-hh-v6-css")) return;
    var st = document.createElement("style");
    st.id = "ll-hh-v6-css";
    st.textContent = [
      "@keyframes llKbSoftA { 0% { transform: scale(1.00) translate3d(0,0,0); } 50% { transform: scale(1.032) translate3d(-0.6%,-0.4%,0); } 100% { transform: scale(1.00) translate3d(0,0,0); } }",
      "@keyframes llKbSoftB { 0% { transform: scale(1.028) translate3d(0.6%,0,0); } 50% { transform: scale(1.00) translate3d(-0.5%,0.3%,0); } 100% { transform: scale(1.028) translate3d(0.6%,0,0); } }",
      ".ll-kb-wrap { overflow: hidden !important; }",
      ".ll-kb-0 { animation: llKbSoftA 22s ease-in-out infinite; will-change: transform; }",
      ".ll-kb-1 { animation: llKbSoftB 24s ease-in-out infinite; will-change: transform; }",
      "@media (max-width: 768px) {",
      "  a[href$='index.html'].home-btn, a[href='/'].home-btn, .nut-trang-chu, #btnHome, a.back-home {",
      "    position: fixed !important; top: auto !important; bottom: 12px !important; left: 12px !important; z-index: 9990 !important;",
      "    padding: 8px 12px !important; font-size: 13px !important; opacity: 0.92 !important;",
      "  }",
      "}"
    ].join("\n");
    (document.head || document.documentElement).appendChild(st);
  }

  function xoaVideoCu(imgEl) {
    if (imgEl && imgEl.previousSibling && imgEl.previousSibling.classList && imgEl.previousSibling.classList.contains("ll-auto-video")) {
      try { imgEl.previousSibling.pause(); } catch (e) {}
      imgEl.previousSibling.parentNode.removeChild(imgEl.previousSibling);
    }
  }

  function apDungVideo() {
    chenStyleV6();
    var imgs = document.querySelectorAll("img");
    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      var src = img.getAttribute("src") || "";
      if (!src || /xu-ciecas|lucie\.webp|lucas\.webp|icon-/i.test(src)) continue;
      if (img.offsetWidth > 0 && img.offsetWidth < 140) continue;

      if (img.className && /ll-motion-\d/.test(img.className)) {
        img.className = img.className.replace(/\bll-motion-\d\b/g, "").trim();
      }

      var laAnhMinhHoa = LA_TRUYEN_HOAC_KY_NANG || /(?:^|\/)anh\//i.test(src);
      if (!laAnhMinhHoa) continue;

      var m = src.match(/([^/]+)\.(?:webp|png|jpe?g)(?:\?.*)?$/i);
      var stem = m ? m[1].toLowerCase() : "";

      if (!stem || !CO_VIDEO_AI[stem]) {
        if (img.dataset.llVideoKey) {
          delete img.dataset.llVideoKey;
          xoaVideoCu(img);
          img.style.display = "";
        }
        if (!img.dataset.llKbSet) {
          img.dataset.llKbSet = "1";
          if (img.parentNode && img.parentNode.classList) img.parentNode.classList.add("ll-kb-wrap");
          img.classList.add("ll-kb-" + (i % 2));
        }
        continue;
      }

      if (img.dataset.llVideoKey === stem) continue;

      img.dataset.llVideoKey = stem;
      var vidUrl = src.replace(/anh\/[^/]+\.(?:webp|png|jpe?g)/i, "video/" + stem + ".mp4");
      if (vidUrl === src) vidUrl = "video/" + stem + ".mp4";

      xoaVideoCu(img);
      img.style.display = "";

      (function (imgEl, imgSrc, url, expectedStem) {
        var vid = document.createElement("video");
        vid.className = (imgEl.className || "").replace(/\bll-(?:motion|kb)-\d\b/g, "") + " ll-auto-video";
        vid.src = url;
        vid.poster = imgSrc;
        vid.autoplay = true;
        vid.loop = true;
        vid.muted = true;
        vid.defaultMuted = true;
        vid.playsInline = true;
        vid.setAttribute("autoplay", "");
        vid.setAttribute("loop", "");
        vid.setAttribute("muted", "");
        vid.setAttribute("playsinline", "");
        vid.setAttribute("webkit-playsinline", "");
        vid.setAttribute("disablepictureinpicture", "");
        vid.preload = "auto";

        vid.addEventListener("canplay", function () {
          if (imgEl.dataset.llVideoKey !== expectedStem) return;
          if (imgEl.parentNode && !vid.parentNode) {
            // Claude 05/12/2026: clip lấp ĐÚNG khung tranh cũ (trước đây height:auto nên clip 16:9 chỉ phủ 60% khung 4:3 trên TV, để lộ mảng trống)
            var par = imgEl.parentNode, cs = window.getComputedStyle(imgEl);
            var lapDay = par.clientHeight > 0 && imgEl.offsetHeight > 0 && Math.abs(imgEl.offsetHeight - par.clientHeight) <= 3;
            var tile = imgEl.naturalWidth && imgEl.naturalHeight ? imgEl.naturalWidth + "/" + imgEl.naturalHeight : "4/3";
            vid.style.cssText = (imgEl.style.cssText || "") + ";display:block;object-fit:cover;border-radius:inherit;width:100%;" +
              (lapDay ? "height:100%;" : "height:auto;aspect-ratio:" + tile + ";") +
              (cs.position === "absolute" ? "position:absolute;top:" + cs.top + ";left:" + cs.left + ";" : "");
            xoaVideoCu(imgEl);
            imgEl.parentNode.insertBefore(vid, imgEl);
            imgEl.style.display = "none";
            try { var p = vid.play(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
          }
        }, { once: true });
        vid.addEventListener("error", function () {
          if (vid.parentNode) vid.parentNode.removeChild(vid);
          if (imgEl.dataset.llVideoKey === expectedStem) imgEl.style.display = "";
        }, { once: true });
        vid.load();
      })(img, src, vidUrl, stem);
    }
  }

  function khoiChay() {
    fetch("video/veo-done.json?t=" + Math.floor(Date.now() / 300000), { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : null; })
      .then(function (arr) {
        if (Array.isArray(arr)) {
          CO_VIDEO_AI = {};
          arr.forEach(function (k) { CO_VIDEO_AI[String(k).toLowerCase()] = 1; });
        }
        apDungVideo();
      })
      .catch(function () { apDungVideo(); });

    // Ẩn tab / tắt màn hình: dừng clip cho TV và điện thoại đỡ nóng máy, mở lại thì phát tiếp
    document.addEventListener("visibilitychange", function () {
      var vs = document.querySelectorAll("video.ll-auto-video");
      for (var k = 0; k < vs.length; k++) {
        try { if (document.hidden) vs[k].pause(); else { var p = vs[k].play(); if (p && p.catch) p.catch(function () {}); } } catch (e) {}
      }
    });
    var mo = new MutationObserver(function () { apDungVideo(); });
    if (document.body) mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["src"] });
    setInterval(apDungVideo, 1800);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", khoiChay);
  else khoiChay();
})();
