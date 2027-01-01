/* Trình phát Video Hoạt Hình AI Gemini (V8 — 16/12/2026: Tối ưu siêu ổn định trên Smart TV LG webOS & iPhone/iPad Safari)
   1. Tuyệt đối KHÔNG tạo <video> cho ảnh bìa ngoài kệ sách (#gia/#ke/.bia/.lesson-card-bg) để giữ trọn 1 bộ giải mã phần cứng H.264 cho trang đang đọc.
   2. Tại mọi thời điểm chỉ giữ DUY NHẤT 1 thẻ <video>, giải phóng sạch decoder cũ trước khi sang trang.
   3. Chống giật/nháy đen trên TV LG:
      - Debounce MutationObserver (tránh gọi dồn 20 lần/trang gây giật TV).
      - KHÔNG gọi play() trùng lặp 4 lần liên tiếp (chỉ phát 1 lần khi canplay hoặc readyState >= 3).
      - Đặt nền là ảnh gốc và chỉ ẩn <img> sau khi khung hình đầu tiên thực sự phát (không nháy đen).
      - Có bộ canh chống đứng hình (12s chờ tải, dự phòng vòng lặp nếu native loop bị khựng trên webOS) và rơi về ảnh sắc nét + Ken Burns nếu clip lỗi, tuyệt đối không tạo vòng lặp tải lại vô tận.
   4. Bảo lưu lapDay (clip lấp đầy khung tranh 4:3/16:9 không hở viền) và tự dừng khi ẩn tab.
*/
(function () {
  if (window.__hoatHinhTruyenV8) return;
  window.__hoatHinhTruyenV8 = true;
  window.__hoatHinhTruyenV7 = true;
  window.__hoatHinhTruyenV6 = true;
  window.__hoatHinhTruyenV5 = true;
  window.__hoatHinhTruyenV4 = true;
  window.__hoatHinhTruyenV3 = true;
  window.__hoatHinhTruyenV2 = true;

  var CO_VIDEO_AI = {};
  var DA_TAI_DS = false;
  var LA_TRUYEN_HOAC_KY_NANG = /(sach-truyen|ky-nang)/i.test(location.href);
  var moTimer = null;
  var dangCapNhat = false;

  function chenStyleV8() {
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
    if (v.__llTimer) { clearTimeout(v.__llTimer); v.__llTimer = null; }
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
    if (img.classList && (img.classList.contains("bia") || img.classList.contains("lesson-card-bg"))) return true;
    if (img.closest && (img.closest("#gia") || img.closest("#ke") || img.closest(".lesson-grid") || img.closest(".man:not(.hien)"))) return true;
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
    // Không gọi play() lặp khi video đang chạy ổn định (tránh reset bộ giải mã TV LG)
    if (!vid.paused && !vid.ended) return;
    if (vid.__llPlayingPromise) return;
    try {
      vid.muted = true;
      vid.defaultMuted = true;
      var p = vid.play();
      if (p && p.then) {
        vid.__llPlayingPromise = true;
        p.then(function () {
          vid.__llPlayingPromise = false;
        }, function () {
          vid.__llPlayingPromise = false;
        });
      }
    } catch (e) {
      vid.__llPlayingPromise = false;
    }
  }

  function veAnhTinh(imgEl) {
    if (!imgEl) return;
    imgEl.style.display = "";
    imgEl.classList.remove("mo");
    if (!imgEl.dataset.llKbSet) {
      imgEl.dataset.llKbSet = "1";
      if (imgEl.parentNode && imgEl.parentNode.classList) imgEl.parentNode.classList.add("ll-kb-wrap");
      imgEl.classList.add("ll-kb-0");
    }
  }

  function apDungVideo() {
    if (dangCapNhat) return;
    dangCapNhat = true;
    try {
      chenStyleV8();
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

        // Nếu clip này chưa có trong veo-done hoặc vừa bị lỗi giải mã -> giữ ảnh tĩnh sắc nét (không lặp vô tận)
        if (!stem || !CO_VIDEO_AI[stem] || img.dataset.llVideoFailed === stem) {
          if (img.dataset.llVideoKey) {
            delete img.dataset.llVideoKey;
            xoaVideoCu(img);
            img.style.display = "";
          }
          veAnhTinh(img);
          continue;
        }

        // Đã gắn đúng video cho ảnh này -> giữ nguyên, chỉ kích phát nếu đang paused
        if (img.dataset.llVideoKey === stem && img.previousSibling && img.previousSibling.classList && img.previousSibling.classList.contains("ll-auto-video")) {
          vidHopLe = img.previousSibling;
          if (vidHopLe.paused && !document.hidden && vidHopLe.readyState >= 2) thuPhat(vidHopLe);
          break;
        }

        // Giải phóng sạch mọi video cũ trước khi tạo video mới (tối đa 1 decoder phần cứng)
        donVideoThua(null);
        xoaVideoCu(img);

        img.dataset.llVideoKey = stem;
        var vidUrl = src.replace(/anh\/[^/]+\.(?:webp|png|jpe?g)/i, "video/" + stem + ".mp4");
        if (vidUrl === src) vidUrl = "video/" + stem + ".mp4";

        var par = img.parentNode;
        if (!par) continue;

        // Claude 05/12/2026: clip lấp ĐÚNG khung tranh cũ (không hở viền trên TV 4:3/16:9)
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
          "background:#dbeafe url('" + src.replace(/'/g, "%27") + "') center/cover no-repeat;" +
          (lapDay ? "height:100%;" : "height:auto;aspect-ratio:" + tile + ";") +
          (cs.position === "absolute" ? "position:absolute;top:" + cs.top + ";left:" + cs.left + ";" : "");

        (function (imgEl, videoEl, expectedStem) {
          var daPhatLanDau = false;
          function roiVeAnh() {
            if (imgEl.dataset.llVideoKey === expectedStem) {
              imgEl.dataset.llVideoFailed = expectedStem;
              delete imgEl.dataset.llVideoKey;
            }
            giaiPhongVideo(videoEl);
            veAnhTinh(imgEl);
          }

          // Nếu TV mạng chậm quá 12 giây vẫn không giải mã được khung hình đầu -> rơi êm về ảnh gốc
          videoEl.__llTimer = setTimeout(function () {
            if (!daPhatLanDau && videoEl.parentNode && videoEl.readyState < 2 && videoEl.videoWidth === 0) {
              roiVeAnh();
            }
          }, 12000);

          videoEl.addEventListener("canplay", function () {
            thuPhat(videoEl);
          }, { once: true });

          videoEl.addEventListener("playing", function () {
            daPhatLanDau = true;
            if (videoEl.__llTimer) { clearTimeout(videoEl.__llTimer); videoEl.__llTimer = null; }
            if (imgEl.dataset.llVideoKey === expectedStem) {
              imgEl.style.display = "none";
            }
          });

          // Dự phòng vòng lặp nếu LG webOS bị khựng khi lặp bằng thuộc tính loop
          videoEl.addEventListener("ended", function () {
            if (!videoEl.parentNode || document.hidden) return;
            try { videoEl.currentTime = 0; thuPhat(videoEl); } catch (e) {}
          });

          videoEl.addEventListener("error", roiVeAnh, { once: true });
        })(img, vid, stem);

        par.insertBefore(vid, img);
        img.style.display = "none";
        vid.src = vidUrl;
        vid.load();
        vidHopLe = vid;
        break;
      }

      if (!vidHopLe) donVideoThua(null);
    } finally {
      dangCapNhat = false;
    }
  }

  function lichApDung() {
    if (moTimer) return;
    moTimer = setTimeout(function () {
      moTimer = null;
      apDungVideo();
    }, 90);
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

    document.addEventListener("visibilitychange", function () {
      var vs = document.querySelectorAll("video.ll-auto-video");
      for (var k = 0; k < vs.length; k++) {
        try { if (document.hidden) vs[k].pause(); else thuPhat(vs[k]); } catch (e) {}
      }
    });

    function kichPhatKhiCham() {
      var vs = document.querySelectorAll("video.ll-auto-video");
      for (var k = 0; k < vs.length; k++) {
        if (vs[k].paused && !document.hidden && vs[k].readyState >= 2) thuPhat(vs[k]);
      }
    }
    ["pointerdown", "touchstart", "click", "keydown"].forEach(function (ev) {
      document.addEventListener(ev, kichPhatKhiCham, { capture: true, passive: true });
    });

    // Chỉ quan sát thay đổi thực sự liên quan đến chuyển màn/đổi ảnh (debounce 90ms, bỏ qua mọi biến động của chính thẻ <video>)
    var mo = new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (t && t.tagName === "VIDEO") continue;
        if (t && t.id === "ke") continue;
        lichApDung();
        return;
      }
    });
    if (document.body) {
      mo.observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["src", "class"] });
    }
    setInterval(function () {
      if (document.hidden) return;
      if (!DA_TAI_DS) napDanhSachVideo(apDungVideo);
      else apDungVideo();
    }, 4000);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", khoiChay);
  else khoiChay();
})();
