/* Trải Nghiệm Chung V8 (09/12/2026) — Gọn sạch 100% cho Smart TV LG webOS & iPhone
   - Trong màn chơi game (/games/...): KHÔNG chèn thẻ nổi đè phím di chuyển, KHÔNG chạy setInterval quét DOM gây giật TV.
   - Giữ điều khiển Remote TV (mũi tên + phím số 1-4) & bộ nhớ chống lặp câu hỏi.
   - Trên Trang chủ: gom gọn 1 thanh tiện ích duy nhất (Phòng 54 Cúp, Vòng Quay, Nhà Thú Cưng, Bố mẹ thưởng xu).
*/
(function () {
  if (window.__traiNghiemChungV8) return;
  window.__traiNghiemChungV8 = true;
  window.__traiNghiemChungV2 = true;
  window.__traiNghiemChung = true;

  // Chống lặp câu hỏi theo từng bé & từng game
  window.ChongLapCauHoi = {
    xaoUuTienMoi: function (maGame, be, danhSach, layKhoa) {
      if (!Array.isArray(danhSach) || danhSach.length < 2) return danhSach;
      var k = "ll_da_hoi_" + (maGame || "g") + "_" + (be || "lucie");
      var da = {};
      try { (JSON.parse(localStorage.getItem(k) || "[]") || []).forEach(function (x) { da[x] = 1; }); } catch (e) {}
      var moi = [], cu = [];
      danhSach.forEach(function (item) {
        var id = layKhoa ? layKhoa(item) : String(item);
        if (da[id]) cu.push(item); else moi.push(item);
      });
      if (moi.length === 0) { localStorage.removeItem(k); return danhSach.slice(); }
      return moi.concat(cu);
    },
    danhDau: function (maGame, be, id) {
      var k = "ll_da_hoi_" + (maGame || "g") + "_" + (be || "lucie");
      try {
        var arr = JSON.parse(localStorage.getItem(k) || "[]") || [];
        if (arr.indexOf(id) === -1) arr.push(id);
        if (arr.length > 400) arr = arr.slice(-400);
        localStorage.setItem(k, JSON.stringify(arr));
      } catch (e) {}
    }
  };

  function damBaoCupJs(cb) {
    if (window.TienDoVaCup && window.TienDoVaCup.moPhongCupModal) return cb();
    var sc = document.createElement("script");
    sc.src = "/games/anh-chung/huy-chuong-va-tien-do.js?v=20261210";
    sc.onload = cb;
    (document.head || document.documentElement).appendChild(sc);
  }

  if (!window.__dieuKhienTV) { var scDK = document.createElement("script"); scDK.src = "/games/anh-chung/dieu-khien-tv.js"; (document.head || document.documentElement).appendChild(scDK); }
  // 1. Điều khiển Remote TV: phím số 1-4 chọn đáp án
  if (location.pathname.indexOf("/games/") !== -1) {
    document.addEventListener("keydown", function (e) {
      if (e.defaultPrevented) return;
      var k = e.key;
      if (k === "1" || k === "2" || k === "3" || k === "4") {
        var ansBtns = Array.prototype.slice.call(document.querySelectorAll(".opt, .ans, .choice, .dap-an, button[data-idx], button[data-ans]"))
          .filter(function (el) { return !el.disabled && el.offsetParent !== null; });
        var i = parseInt(k, 10) - 1;
        if (ansBtns.length >= 2 && ansBtns[i]) {
          e.preventDefault();
          ansBtns[i].click();
          return;
        }
      }
      // Mũi tên, OK, Quay lại: games/anh-chung/dieu-khien-tv.js (nhảy đúng hướng bấm)
    });
  }

  // 2. Thanh tiện ích gọn duy nhất trên Trang chủ (không chèn vào trong màn chơi game)
  function ganDaiTrangChu() {
    var laTrangChu = (location.pathname === "/" || /\/index\.html$/i.test(location.pathname)) && location.pathname.indexOf("/games/") === -1;
    if (!laTrangChu || document.getElementById("ll-dai-nhiem-vu")) return;
    var header = document.querySelector("header");
    if (!header || !header.parentNode) return;

    function docStreak(be) {
      try { var o = JSON.parse(localStorage.getItem("ll_nv_ngay_" + be) || "null"); return (o && o.streak) ? o.streak : 0; } catch (e) { return 0; }
    }
    var bar = document.createElement("div");
    bar.id = "ll-dai-nhiem-vu";
    bar.style.cssText = "max-width:1280px;margin:10px auto 12px;padding:10px 16px;background:#fff;border-radius:16px;border:2px solid #e2e8f0;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font:700 14px/1.4 system-ui,-apple-system,sans-serif;color:#1e293b;";
    bar.innerHTML =
      "<span><b>Mục tiêu hôm nay:</b> Chơi 1 màn (+5 CIECAS) · Đúng 5 câu (+5) · Nghe 1 truyện (+10)</span>" +
      "<span id='ll-nv-nut' style='display:flex;align-items:center;gap:8px;flex-wrap:wrap;'><span style='color:#d97706'>Chuỗi: Lucie " + docStreak("lucie") + " ngày · Lucas " + docStreak("lucas") + " ngày</span>" +
      "<button id='ll-btn-phong-cup' style='border:none;background:linear-gradient(135deg,#f59e0b,#ea580c);color:#fff;font-weight:800;border-radius:12px;padding:6px 12px;cursor:pointer;'>Phòng 54 Cúp</button></span>";
    header.parentNode.insertBefore(bar, header.nextSibling);
    var bCup = document.getElementById("ll-btn-phong-cup");
    if (bCup) bCup.onclick = function () { damBaoCupJs(function () { window.TienDoVaCup.moPhongCupModal("lucie"); }); };
  }

  function napScriptPhu(src) {
    if (document.querySelector('script[src*="' + src.split("?")[0] + '"]')) return;
    var sc = document.createElement("script");
    sc.src = src;
    sc.defer = true;
    (document.head || document.documentElement).appendChild(sc);
  }

  function init() {
    ganDaiTrangChu();
    var laTrangChu = (location.pathname === "/" || /\/index\.html$/i.test(location.pathname)) && location.pathname.indexOf("/games/") === -1;
    var laTrangBoMe = /(\/bo-me\/|duyet-qua|thanh-tich)/i.test(location.href);
    // Chỉ nạp Thú cưng & Vòng quay trên Trang chủ; chỉ nạp Bố mẹ thưởng xu trên Trang chủ & trang Dành cho bố mẹ
    if (laTrangChu) {
      napScriptPhu("/games/anh-chung/the-gioi-thu-cung-va-vong-quay.js?v=20261230v3");
      napScriptPhu("/games/anh-chung/thap-va-dau-truong.js?v=20261231v1");
    }
    if (laTrangChu || laTrangBoMe) napScriptPhu("/games/anh-chung/bo-me-tang-thuong-ciecas.js?v=20261211");
    napScriptPhu("/games/anh-chung/bo-me-dieu-khien.js?v=20261230v1");
    napScriptPhu("/games/anh-chung/tien-hoa-nhan-vat.js?v=20270101v15");
    napScriptPhu("/games/anh-chung/trang-bi-va-hoc-vien.js?v=20270101v15");
    napScriptPhu("/games/anh-chung/sieu-nang-cap-toan-dien.js?v=20270101v17");
    // Luôn nạp module siêu nhẹ bảo vệ hiển thị iPhone/iPad/TV (không setInterval)
    napScriptPhu("/games/anh-chung/va-truyen-mobile-tv.js?v=20270101v15");
    // Đọc chữ tự động khi di chuyển Remote TV qua thẻ game hoặc nút hộp thoại (không cắt ngang câu hỏi đang đọc)
    if (!window.__llFocusReader) {
      window.__llFocusReader = true;
      var focTimer = null, lastSpoken = "";
      document.addEventListener("focusin", function (e) {
        if (window.__llTuDocChu === false) return;
        if (window.HoiDap && window.HoiDap.dangMo) return;
        var el = e.target;
        if (!el || !el.tagName) return;
        var txt = "";
        if (el.matches && el.matches("a.game")) {
          var h2 = el.querySelector("h2");
          txt = h2 ? h2.textContent : "";
        } else if (el.matches && el.matches("button.ans, .hdDs button")) {
          txt = el.textContent || "";
        }
        txt = String(txt || "").replace(/[\uD800-\uDBFF][\uDC00-\uDFFF]/g, "").replace(/[\u2600-\u27BF\uFE0F]/g, "").replace(/\s+/g, " ").trim();
        if (!txt || txt.length > 90 || txt === lastSpoken) return;
        clearTimeout(focTimer);
        focTimer = setTimeout(function () {
          if (window.__dangDocGiong) return;
          lastSpoken = txt;
          try {
            var u = new SpeechSynthesisUtterance(txt);
            u.lang = "vi-VN";
            window.speechSynthesis && window.speechSynthesis.speak(u);
          } catch (er) {}
        }, 280);
      });
    }
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  // GÓC NHỎ LƯU TRỮ: ÔN TẬP HỌC KỲ (gọn 1 hàng cuối trang chủ, không chiếm màn hình đầu trang)
  if ((location.pathname === "/" || /\/index\.html$/i.test(location.pathname)) && location.pathname.indexOf("/games/") === -1 && !/thanh-tich|trang-thai|theo-doi/.test(location.pathname)) {
    function chenGocOnTapHocKy() {
      var oldPortal = document.getElementById("ll-portal-onthi-hk1");
      if (oldPortal && oldPortal.parentNode) oldPortal.parentNode.removeChild(oldPortal);
      if (!document.getElementById("ll-goc-on-tap-hk-css")) {
        var st = document.createElement("style");
        st.id = "ll-goc-on-tap-hk-css";
        st.textContent = [
          "#ll-goc-on-tap-hk { max-width: 1280px; margin: 22px auto 6px; padding: 12px 16px; border-radius: 18px; background: rgba(255,255,255,0.95); border: 2px solid #cbd5e1; box-shadow: 0 4px 0 #cbd5e1; display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; font-family: 'Baloo 2', 'Segoe UI', system-ui, sans-serif; color: #1e293b; }",
          "#ll-goc-on-tap-hk .hk-info { display: flex; align-items: center; gap: 10px; flex-wrap: wrap; }",
          "#ll-goc-on-tap-hk .hk-tag { display: inline-flex; align-items: center; gap: 6px; background: #eef2ff; color: #3730a3; border: 1px solid #c7d2fe; border-radius: 999px; padding: 3px 11px; font-size: 13px; font-weight: 800; }",
          "#ll-goc-on-tap-hk .hk-title { font-size: 17px; font-weight: 800; color: #1e1b4b; }",
          "#ll-goc-on-tap-hk .hk-sub { font-size: 13.5px; color: #64748b; font-weight: 600; }",
          "#ll-goc-on-tap-hk .hk-links { display: flex; align-items: center; gap: 8px; flex-wrap: wrap; }",
          "#ll-goc-on-tap-hk a.hk-btn { display: inline-flex; align-items: center; gap: 6px; padding: 6px 13px; border-radius: 999px; text-decoration: none; font-size: 14px; font-weight: 800; color: #fff; transition: transform 0.12s ease; }",
          "#ll-goc-on-tap-hk a.hk-btn.c-lucie { background: linear-gradient(135deg, #db2777, #9333ea); box-shadow: 0 3px 0 #831843; }",
          "#ll-goc-on-tap-hk a.hk-btn.c-lucas { background: linear-gradient(135deg, #0284c7, #0d9488); box-shadow: 0 3px 0 #075985; }",
          "#ll-goc-on-tap-hk a.hk-btn.c-battle { background: linear-gradient(135deg, #d97706, #dc2626); box-shadow: 0 3px 0 #991b1b; }",
          "#ll-goc-on-tap-hk a.hk-btn:hover, #ll-goc-on-tap-hk a.hk-btn:focus { outline: 4px solid #facc15; outline-offset: 2px; transform: translateY(-1px); }"
        ].join("\n");
        (document.head || document.documentElement).appendChild(st);
      }
      if (document.getElementById("ll-goc-on-tap-hk")) return;
      var sec = document.createElement("section");
      sec.id = "ll-goc-on-tap-hk";
      sec.setAttribute("aria-label", "Góc lưu trữ Ôn tập Học kỳ");
      sec.innerHTML =
        '<div class="hk-info">' +
          '<span class="hk-tag">📚 Góc lưu trữ</span>' +
          '<span class="hk-title">Ôn tập Học kỳ</span>' +
          '<span class="hk-sub">Lưu trọn bộ đề cương, Toán vô hạn &amp; Đấu 2 người (giữ nguyên sao &amp; huy hiệu)</span>' +
        '</div>' +
        '<div class="hk-links">' +
          '<a class="hk-btn c-lucie" tabindex="0" href="/games/on-thi-hk1/index.html?be=lucie">Lucie lớp 3</a>' +
          '<a class="hk-btn c-lucas" tabindex="0" href="/games/on-thi-hk1/index.html?be=lucas">Lucas lớp 1</a>' +
          '<a class="hk-btn c-battle" tabindex="0" href="/games/on-thi-hk1/index.html?mode=battle">⚔️ Đấu chị em</a>' +
        '</div>';
      var footer = document.querySelector("footer");
      if (footer && footer.parentNode) footer.parentNode.insertBefore(sec, footer);
      else if (document.body) document.body.appendChild(sec);
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", chenGocOnTapHocKy);
    else chenGocOnTapHocKy();
    window.addEventListener("load", chenGocOnTapHocKy);
  }
})();
