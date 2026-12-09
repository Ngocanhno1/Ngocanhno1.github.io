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
    sc.src = "/games/anh-chung/huy-chuong-va-tien-do.js?v=20261209";
    sc.onload = cb;
    (document.head || document.documentElement).appendChild(sc);
  }

  // 1. Điều khiển Remote TV: mũi tên + phím số 1-4 chọn đáp án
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
      if (k !== "ArrowRight" && k !== "ArrowLeft" && k !== "ArrowDown" && k !== "ArrowUp") return;
      var btns = Array.prototype.slice.call(document.querySelectorAll("button:not([disabled]), a[href], [role='button']"))
        .filter(function (el) { return el.offsetParent !== null && el.offsetWidth > 24 && el.offsetHeight > 24; });
      if (btns.length < 2) return;
      var idx = btns.indexOf(document.activeElement);
      var step = (k === "ArrowRight" || k === "ArrowDown") ? 1 : -1;
      var next = idx < 0 ? 0 : (idx + step + btns.length) % btns.length;
      btns[next].focus();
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
    bar.style.cssText = "max-width:960px;margin:10px auto 14px;padding:10px 16px;background:#fff;border-radius:16px;border:2px solid #e2e8f0;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font:700 14px/1.4 system-ui,-apple-system,sans-serif;color:#1e293b;";
    bar.innerHTML =
      "<span><b>Mục tiêu hôm nay:</b> Chơi 1 màn (+5 CIECAS) · Đúng 5 câu (+5) · Nghe 1 truyện (+10)</span>" +
      "<span style='display:flex;align-items:center;gap:8px;flex-wrap:wrap;'><span style='color:#d97706'>Chuỗi: Lucie " + docStreak("lucie") + " ngày · Lucas " + docStreak("lucas") + " ngày</span>" +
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
    var laTrangQua = /(ciecas|cua-hang|duyet-qua|doi-qua|vi-sao|quan-ly|thanh-tich)/i.test(location.href);
    // Chỉ nạp Thú cưng & Vòng quay trên Trang chủ; chỉ nạp Bố mẹ thưởng xu trên Trang chủ / Cửa hàng
    if (laTrangChu) napScriptPhu("/games/anh-chung/the-gioi-thu-cung-va-vong-quay.js?v=20261209");
    if (laTrangChu || laTrangQua) napScriptPhu("/games/anh-chung/bo-me-tang-thuong-ciecas.js?v=20261209");
    // Luôn nạp module siêu nhẹ bảo vệ hiển thị iPhone/TV (không setInterval)
    napScriptPhu("/games/anh-chung/va-truyen-mobile-tv.js?v=20261209");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  // Ghim thẻ nổi bật "Đấu Trường Ôn Thi Học Kì I — Chu Văn An" ngay đầu Trang chủ (không ghi đè index.html)
  if (location.pathname === "/" || /\/index\.html$/i.test(location.pathname)) {
    function chenTheOnThiHK1() {
      if (document.getElementById("ll-banner-onthi-hk1")) return;
      var a = document.createElement("a");
      a.id = "ll-banner-onthi-hk1";
      a.href = "/games/on-thi-hk1/index.html";
      a.style.cssText = "display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;max-width:1160px;margin:12px auto 14px;padding:14px 20px;border-radius:20px;background:linear-gradient(135deg,#b91c1c 0%,#d97706 55%,#f59e0b 100%);color:#fff;text-decoration:none;border:3px solid #fde047;box-shadow:0 10px 28px rgba(245,158,11,0.38);font-family:system-ui,sans-serif;";
      a.innerHTML = '<div style="display:flex;align-items:center;gap:12px;"><span style="font-size:34px;">🏆</span><div><div style="font-size:19px;font-weight:900;letter-spacing:0.2px;">ĐẤU TRƯỜNG ÔN THI HỌC KÌ I — CHU VĂN AN <span style="background:#fef08a;color:#991b1b;font-size:11px;padding:2px 8px;border-radius:999px;vertical-align:middle;margin-left:6px;">MỚI</span></div><div style="font-size:13px;opacity:0.95;margin-top:2px;">Trọn bộ đề cương Lucie (Lớp 3) & Lucas (Lớp 1 - Global Success) • Sổ Tay Đỏ • Thi Thử Tốc Độ</div></div></div><span style="background:#fef08a;color:#1e1b4b;font-weight:900;padding:10px 18px;border-radius:14px;font-size:15px;">Vào ôn ngay ➡</span>';
      var anchor = document.querySelector("main, .grid, .games, #games, section") || document.body.firstElementChild;
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(a, anchor);
      else if (document.body) document.body.insertBefore(a, document.body.firstChild);
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", chenTheOnThiHK1);
    else chenTheOnThiHK1();
  }
})();
