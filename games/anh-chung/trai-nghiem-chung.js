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

  // BỘ 3 BANNER CỔNG GAME LỚN "ĐẤU TRƯỜNG ÔN THI HỌC KÌ I" NGAY ĐẦU TRANG CHỦ (Tối ưu Remote TV LG + Có nút Ẩn sau khi thi xong)
  if (location.pathname === "/" || /\/index\.html$/i.test(location.pathname)) {
    function chenCongGameOnThiHK1() {
      if (document.getElementById("ll-portal-onthi-hk1")) return;
      // Tự ẩn nếu người dùng đã bấm ẩn sau kỳ thi (hoặc qua ngày 10/01/2027)
      var hiddenByUser = false;
      try { hiddenByUser = localStorage.getItem("ll_an_onthi_hk1") === "1"; } catch (e) {}

      var st = document.createElement("style");
      st.id = "ll-portal-onthi-css";
      st.textContent = [
        "#ll-portal-onthi-hk1 { max-width: 1280px; margin: 14px auto 20px; padding: 18px; border-radius: 26px; background: linear-gradient(145deg, rgba(15,23,42,0.95), rgba(30,58,138,0.88)); border: 3px solid rgba(250,204,21,0.55); box-shadow: 0 16px 40px rgba(0,0,0,0.45); font-family: 'Segoe UI', system-ui, sans-serif; color: #fff; }",
        "#ll-portal-onthi-hk1 .pt-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-bottom: 14px; }",
        "#ll-portal-onthi-hk1 .pt-title { font-size: clamp(19px, 2.2vw, 28px); font-weight: 900; color: #fef08a; text-shadow: 0 2px 8px rgba(0,0,0,0.45); }",
        "#ll-portal-onthi-hk1 .pt-hide-btn { background: rgba(255,255,255,0.14); color: #e2e8f0; border: 1px solid rgba(255,255,255,0.28); border-radius: 999px; padding: 6px 14px; font-size: 13px; font-weight: 700; cursor: pointer; }",
        "#ll-portal-onthi-hk1 .pt-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 16px; }",
        "@media (max-width: 820px) { #ll-portal-onthi-hk1 .pt-grid { grid-template-columns: 1fr; } }",
        "#ll-portal-onthi-hk1 a.pt-card { display: flex; flex-direction: column; justify-content: space-between; gap: 10px; min-height: 175px; padding: 18px 20px; border-radius: 22px; text-decoration: none; color: #fff; border: 3px solid rgba(255,255,255,0.35); box-shadow: 0 10px 26px rgba(0,0,0,0.38); transition: transform 0.16s ease, box-shadow 0.16s ease; }",
        "#ll-portal-onthi-hk1 a.pt-card.c-lucie { background: linear-gradient(145deg, #be185d, #db2777 52%, #7e22ce); border-color: #f9a8d4; }",
        "#ll-portal-onthi-hk1 a.pt-card.c-lucas { background: linear-gradient(145deg, #0369a1, #0284c7 52%, #0d9488); border-color: #7dd3fc; }",
        "#ll-portal-onthi-hk1 a.pt-card.c-exam  { background: linear-gradient(145deg, #b45309, #d97706 52%, #dc2626); border-color: #fde047; }",
        "#ll-portal-onthi-hk1 a.pt-card:focus, #ll-portal-onthi-hk1 a.pt-card:focus-visible, #ll-portal-onthi-hk1 a.pt-card:hover { outline: 5px solid #fde047 !important; outline-offset: 4px !important; transform: scale(1.04) !important; box-shadow: 0 0 0 10px rgba(250,204,21,0.35), 0 16px 36px rgba(0,0,0,0.55) !important; z-index: 15; }",
        "#ll-portal-onthi-hk1 .pt-row { display: flex; align-items: center; gap: 12px; }",
        "#ll-portal-onthi-hk1 .pt-av { width: 64px; height: 64px; border-radius: 50%; object-fit: cover; border: 3px solid #fde047; flex-shrink: 0; background: #0f172a; display:flex; align-items:center; justify-content:center; font-size:34px; }",
        "#ll-portal-onthi-hk1 .pt-name { font-size: clamp(18px, 1.8vw, 23px); font-weight: 900; line-height: 1.2; }",
        "#ll-portal-onthi-hk1 .pt-sub { font-size: clamp(13px, 1.2vw, 15px); opacity: 0.95; line-height: 1.38; font-weight: 600; }",
        "#ll-portal-onthi-hk1 .pt-cta { display: inline-block; align-self: flex-start; background: #fef08a; color: #1e1b4b; font-weight: 900; padding: 8px 16px; border-radius: 12px; font-size: 15px; }"
      ].join("\n");
      (document.head || document.documentElement).appendChild(st);

      var wrap = document.createElement("section");
      wrap.id = "ll-portal-onthi-hk1";

      if (hiddenByUser) {
        wrap.style.padding = "10px 16px";
        wrap.innerHTML = '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;"><span style="font-size:14px;color:#cbd5e1;">🏆 Mục Ôn Thi Học Kì I đang được ẩn</span><button class="pt-hide-btn" id="ll-show-onthi-btn">Hiện lại 3 Banner Ôn Thi</button></div>';
      } else {
        wrap.innerHTML = [
          '<div class="pt-head">',
          '  <div class="pt-title">🏆 CỔNG ĐẤU TRƯỜNG ÔN THI HỌC KÌ I — CHU VĂN AN</div>',
          '  <button class="pt-hide-btn" id="ll-hide-onthi-btn" title="Bấm để ẩn sau khi thi xong học kì">Ẩn sau khi thi xong ✕</button>',
          '</div>',
          '<div class="pt-grid">',
          '  <a class="pt-card c-lucie" tabindex="0" href="/games/on-thi-hk1/index.html?be=lucie">',
          '    <div class="pt-row"><img class="pt-av" src="/img/lucie.webp" alt="Lucie"><div><div class="pt-name">ÔN THI LỚP 3 — LUCIE</div><div class="pt-sub">Toán • Tiếng Việt (6 bài đọc, TLV) • Tin học • Công nghệ</div></div></div>',
          '    <span class="pt-cta">▶ Vào ôn ngay</span>',
          '  </a>',
          '  <a class="pt-card c-lucas" tabindex="0" href="/games/on-thi-hk1/index.html?be=lucas">',
          '    <div class="pt-row"><img class="pt-av" src="/img/lucas.webp" alt="Lucas"><div><div class="pt-name">ÔN THI LỚP 1 — LUCAS</div><div class="pt-sub">Toán • Tiếng Việt (5 chủ đề Nói) • Đạo đức • TN-XH • Global Success 1</div></div></div>',
          '    <span class="pt-cta">▶ Vào ôn ngay</span>',
          '  </a>',
          '  <a class="pt-card c-exam" tabindex="0" href="/games/on-thi-hk1/index.html?mode=exam">',
          '    <div class="pt-row"><div class="pt-av">⏱️</div><div><div class="pt-name">THI THỬ & SỔ TAY ĐỎ</div><div class="pt-sub">Đề tổng hợp 10 phút bấm giờ & Quét sạch câu hay sai</div></div></div>',
          '    <span class="pt-cta">⚡ Thi thử ngay</span>',
          '  </a>',
          '</div>'
        ].join("");
      }

      var anchor = document.querySelector("main, .grid, .games, #games, section") || document.body.firstElementChild;
      if (anchor && anchor.parentNode) anchor.parentNode.insertBefore(wrap, anchor);
      else if (document.body) document.body.insertBefore(wrap, document.body.firstChild);

      var btnH = document.getElementById("ll-hide-onthi-btn");
      if (btnH) btnH.onclick = function () { try { localStorage.setItem("ll_an_onthi_hk1", "1"); } catch (e) {} location.reload(); };
      var btnS = document.getElementById("ll-show-onthi-btn");
      if (btnS) btnS.onclick = function () { try { localStorage.removeItem("ll_an_onthi_hk1"); } catch (e) {} location.reload(); };

      // Hỗ trợ di chuyển Remote TV (Trái/Phải/Xuống) mượt giữa 3 Banner và danh sách game phía dưới
      document.addEventListener("keydown", function (e) {
        if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
        var cards = Array.prototype.slice.call(document.querySelectorAll("#ll-portal-onthi-hk1 a.pt-card"));
        if (!cards.length) return;
        var idx = cards.indexOf(document.activeElement);
        if (idx === -1) return;
        if (e.key === "ArrowRight" && idx < cards.length - 1) { e.preventDefault(); cards[idx + 1].focus(); }
        else if (e.key === "ArrowLeft" && idx > 0) { e.preventDefault(); cards[idx - 1].focus(); }
      });
    }
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", chenCongGameOnThiHK1);
    else chenCongGameOnThiHK1();
  }
})();
