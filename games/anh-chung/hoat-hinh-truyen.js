/* Trình phát Video Hoạt Hình AI Gemini (V7 — 13/12/2026: sửa dứt điểm lỗi không chạy video trên TV LG & iPhone Safari)
   1. Tuyệt đối KHÔNG tạo <video> cho 30+ ảnh bìa ngoài kệ sách (#gia/.bia/.lesson-card-bg) để không làm tràn bộ giải mã H.264 phần cứng trên Smart TV LG & iPhone.
   2. Tại mọi thời điểm chỉ giữ TỐI ĐA 1 thẻ <video> đang hoạt động trong khung tranh chính, giải phóng hoàn toàn decoder cũ (pause + removeAttribute src + load) trước khi sang trang mới hoặc quay lại kệ sách.
   3. Gắn thẻ <video> trực tiếp vào DOM ngay lập tức (có poster là ảnh minh họa nên không nháy trắng), tránh lỗi Safari iOS & LG webOS không kích hoạt sự kiện canplay cho <video> rời DOM.
   4. Bảo lưu biến lapDay (Claude 05/12/2026: clip lấp đầy khung tranh 4:3/16:9 không hở viền) và dừng clip khi ẩn tab.
*/
(function () {
  if (window.__hoatHinhTruyenV7) return;
  window.__hoatHinhTruyenV7 = true;
  window.__hoatHinhTruyenV6 = true;
  window.__hoatHinhTruyenV5 = true;
  window.__hoatHinhTruyenV4 = true;
  window.__hoatHinhTruyenV3 = true;
  window.__hoatHinhTruyenV2 = true;

  var CO_VIDEO_AI = {};
  var DA_TAI_DS = false;
  var LA_TRUYEN_HOAC_KY_NANG = /(sach-truyen|ky-nang)/i.test(location.href);

  function chenStyleV7() {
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
      "video.ll-auto-video { opacity: 1 !important; visibility: visible !important; }"
    ].join("\n");
    (document.head || document.documentElement).appendChild(st);
  }

  function giaiPhongVideo(v) {
    if (!v) return;
    try {
      v.pause();
      v.removeAttribute("src");
      v.load();
    } catch (e) {}
    if (v.parentNode) v.parentNode.removeChild(v);
  }

  function xoaVideoCu(imgEl) {
    if (imgEl && imgEl.previousSibling && imgEl.previousSibling.classList && imgEl.previousSibling.classList.contains("ll-auto-video")) {
      giaiPhongVideo(imgEl.previousSibling);
    }
  }

  function donVideoThua(giuLaiVid) {
    var vs = document.querySelectorAll("video.ll-auto-video");
    for (var i = 0; i < vs.length; i++) {
      var v = vs[i];
      if (v === giuLaiVid) continue;
      var next = v.nextSibling;
      giaiPhongVideo(v);
      if (next && next.tagName === "IMG") {
        delete next.dataset.llVideoKey;
        next.style.display = "";
      }
    }
  }

  function laAnhKeHoacAn(img) {
    if (!img) return true;
    // Không bao giờ gắn video cho ảnh bìa ngoài kệ sách hoặc danh sách bài học
    if (img.classList && (img.classList.contains("bia") || img.classList.contains("lesson-card-bg"))) return true;
    if (img.closest && (img.closest("#gia") || img.closest("#ke") || img.closest(".lesson-grid") || img.closest(".man:not(.hien)"))) return true;
    // Kiểm tra phần tử có đang thực sự hiển thị không
    var p = img.parentElement;
    while (p && p !== document.body) {
      var cs = window.getComputedStyle(p);
      if (cs.display === "none" || cs.visibility === "hidden") return true;
      p = p.parentElement;
    }
    return false;
  }

  function thuPhat(vid) {
    if (!vid || !vid.parentNode || document.hidden) return;
    try {
      vid.muted = true;
      vid.defaultMuted = true;
      var p = vid.play();
      if (p && p.catch) p.catch(function () {});
    } catch (e) {}
  }

  function apDungVideo() {
    chenStyleV7();
    // Nếu đang ở màn hình kệ sách (#gia.hien) hoặc khung tranh đang ẩn -> giải phóng sạch mọi video cũ
    var imgs = document.querySelectorAll("img");
    var vidHopLe = null;

    for (var i = 0; i < imgs.length; i++) {
      var img = imgs[i];
      var src = img.getAttribute("src") || "";
      if (!src || /xu-ciecas|lucie\.webp|lucas\.webp|icon-/i.test(src)) continue;

      if (laAnhKeHoacAn(img)) {
        if (img.dataset.llVideoKey) {
          delete img.dataset.llVideoKey;
          xoaVideoCu(img);
          img.style.display = "";
        }
        continue;
      }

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

      // Đã gắn đúng video cho ảnh này rồi -> đảm bảo vẫn đang phát
      if (img.dataset.llVideoKey === stem && img.previousSibling && img.previousSibling.classList && img.previousSibling.classList.contains("ll-auto-video")) {
        vidHopLe = img.previousSibling;
        if (vidHopLe.paused && !document.hidden) thuPhat(vidHopLe);
        continue;
      }

      // Giải phóng mọi video cũ trước khi tạo video mới (tối đa 1 decoder phần cứng)
      donVideoThua(null);
      xoaVideoCu(img);

      img.dataset.llVideoKey = stem;
      var vidUrl = src.replace(/anh\/[^/]+\.(?:webp|png|jpe?g)/i, "video/" + stem + ".mp4");
      if (vidUrl === src) vidUrl = "video/" + stem + ".mp4";

      var par = img.parentNode;
      if (!par) continue;

      // Claude 05/12/2026: clip lấp ĐÚNG khung tranh cũ (trước đây height:auto nên clip 16:9 chỉ phủ 60% khung 4:3 trên TV, để lộ mảng trống)
      var cs = window.getComputedStyle(img);
      var lapDay = par.clientHeight > 0 && img.offsetHeight > 0 && Math.abs(img.offsetHeight - par.clientHeight) <= 4;
      if (!lapDay && (img.id === "anh" || img.id === "story-main-img")) lapDay = true;
      var tile = img.naturalWidth && img.naturalHeight ? img.naturalWidth + "/" + img.naturalHeight : "4/3";

      var vid = document.createElement("video");
      vid.className = (img.className || "").replace(/\b(?:ll-(?:motion|kb)-\d|mo|flip-prev|flip-next)\b/g, "").trim() + " ll-auto-video";
      vid.poster = src;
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
      vid.style.cssText = (img.style.cssText || "").replace(/display\s*:\s*none\s*;?/gi, "") +
        ";display:block;object-fit:cover;border-radius:inherit;width:100%;opacity:1;" +
        (lapDay ? "height:100%;" : "height:auto;aspect-ratio:" + tile + ";") +
        (cs.position === "absolute" ? "position:absolute;top:" + cs.top + ";left:" + cs.left + ";" : "");

      (function (imgEl, videoEl, expectedStem) {
        videoEl.addEventListener("loadedmetadata", function () { thuPhat(videoEl); });
        videoEl.addEventListener("loadeddata", function () { thuPhat(videoEl); });
        videoEl.addEventListener("canplay", function () { thuPhat(videoEl); });
        videoEl.addEventListener("error", function () {
          giaiPhongVideo(videoEl);
          if (imgEl.dataset.llVideoKey === expectedStem) {
            imgEl.style.display = "";
            imgEl.classList.remove("mo");
            if (!imgEl.dataset.llKbSet) {
              imgEl.dataset.llKbSet = "1";
              if (imgEl.parentNode && imgEl.parentNode.classList) imgEl.parentNode.classList.add("ll-kb-wrap");
              imgEl.classList.add("ll-kb-0");
            }
          }
        }, { once: true });
      })(img, vid, stem);

      // Gắn trực tiếp vào DOM NGAY LẬP TỨC trước khi đặt src & gọi play() để iPhone Safari & LG webOS tải và phát mượt 100%
      par.insertBefore(vid, img);
      img.style.display = "none";
      vid.src = vidUrl;
      vid.load();
      thuPhat(vid);
      vidHopLe = vid;
      break;
    }

    if (!vidHopLe) donVideoThua(null);
  }

  function napDanhSachVideo(cb) {
    var qs = "?t=" + Math.floor(Date.now() / 300000);
    fetch("video/veo-done.json" + qs, { cache: "no-store" })
      .then(function (r) { return r.ok ? r.json() : Promise.reject(new Error("no veo-done")); })
      .catch(function () {
        return fetch("video/danh-sach-video.json" + qs, { cache: "no-store" })
          .then(function (r) { return r.ok ? r.json() : null; });
      })
      .then(function (arr) {
        if (Array.isArray(arr) && arr.length) {
          CO_VIDEO_AI = {};
          arr.forEach(function (k) { CO_VIDEO_AI[String(k).toLowerCase()] = 1; });
          DA_TAI_DS = true;
        }
        cb();
      })
      .catch(function () { cb(); });
  }

  function khoiChay() {
    if (!LA_TRUYEN_HOAC_KY_NANG) return;
    napDanhSachVideo(apDungVideo);

    // Ẩn tab / tắt màn hình: dừng clip cho TV và điện thoại đỡ nóng máy, mở lại thì phát tiếp
    document.addEventListener("visibilitychange", function () {
      var vs = document.querySelectorAll("video.ll-auto-video");
      for (var k = 0; k < vs.length; k++) {
        try { if (document.hidden) vs[k].pause(); else thuPhat(vs[k]); } catch (e) {}
      }
    });

    // Tự kích hoạt lại phát video nếu thiết bị bật tiết kiệm pin chặn autoplay trước chạm đầu tiên
    function kichPhatKhiCham() {
      var vs = document.querySelectorAll("video.ll-auto-video");
      for (var k = 0; k < vs.length; k++) {
        if (vs[k].paused && !document.hidden) thuPhat(vs[k]);
      }
    }
    ["pointerdown", "touchstart", "click", "keydown"].forEach(function (ev) {
      document.addEventListener(ev, kichPhatKhiCham, { capture: true, passive: true });
    });

    var mo = new MutationObserver(function () { apDungVideo(); });
    if (document.body) {
      mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["src", "class"] });
    }
    setInterval(function () {
      if (!DA_TAI_DS) napDanhSachVideo(apDungVideo);
      else apDungVideo();
    }, 1500);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", khoiChay);
  else khoiChay();
})();
