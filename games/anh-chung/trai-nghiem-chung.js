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
    bar.style.cssText = "max-width:1280px;margin:10px auto 12px;padding:10px 16px;background:#fff;border-radius:16px;border:2px solid #e2e8f0;display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font:700 14px/1.4 system-ui,-apple-system,sans-serif;color:#1e293b;";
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
    var laTrangBoMe = /(\/bo-me\/|duyet-qua|thanh-tich)/i.test(location.href);
    // Chỉ nạp Thú cưng & Vòng quay trên Trang chủ; chỉ nạp Bố mẹ thưởng xu trên Trang chủ & trang Dành cho bố mẹ
    if (laTrangChu) napScriptPhu("/games/anh-chung/the-gioi-thu-cung-va-vong-quay.js?v=20261210");
    if (laTrangChu || laTrangBoMe) napScriptPhu("/games/anh-chung/bo-me-tang-thuong-ciecas.js?v=20261211");
    // Luôn nạp module siêu nhẹ bảo vệ hiển thị iPhone/iPad/TV (không setInterval)
    napScriptPhu("/games/anh-chung/va-truyen-mobile-tv.js?v=20261216");
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();

  // BỘ 3 BANNER CỔNG GAME LỚN CỐ ĐỊNH VĨNH VIỄN (V11 — Không bao giờ tự ẩn, luôn nổi bật trên TV LG & iPhone, hỗ trợ điều khiển Lên/Xuống/Trái/Phải)
  if (location.pathname === "/" || /\/index\.html$/i.test(location.pathname)) {
    function chenCongGameOnThiHK1() {
      // Xóa trạng thái ẩn cũ để đảm bảo 3 banner luôn hiện cố định
      try { localStorage.removeItem("ll_an_onthi_hk1"); } catch (e) {}

      if (!document.getElementById("ll-portal-onthi-css")) {
        var st = document.createElement("style");
        st.id = "ll-portal-onthi-css";
        st.textContent = [
          "#ll-portal-onthi-hk1 { display: block !important; visibility: visible !important; opacity: 1 !important; position: relative !important; z-index: 25 !important; max-width: 1280px; margin: 12px auto 18px; padding: 20px 22px; border-radius: 28px; background: linear-gradient(145deg, #0f172a, #1e1b4b 55%, #1e3a8a); border: 4px solid #facc15; box-shadow: 0 18px 44px rgba(0,0,0,0.48); font-family: 'Segoe UI', system-ui, sans-serif; color: #fff; }",
          "#ll-portal-onthi-hk1 .pt-head { display: flex; align-items: center; justify-content: space-between; gap: 12px; flex-wrap: wrap; margin-bottom: 16px; }",
          "#ll-portal-onthi-hk1 .pt-title { font-size: clamp(21px, 2.4vw, 30px); font-weight: 900; color: #fef08a; letter-spacing: 0.3px; text-shadow: 0 3px 10px rgba(0,0,0,0.5); }",
          "#ll-portal-onthi-hk1 .pt-badge { background: linear-gradient(135deg, #ef4444, #f97316); color: #fff; padding: 6px 14px; border-radius: 999px; font-size: 13px; font-weight: 900; border: 2px solid #fde047; }",
          "#ll-portal-onthi-hk1 .pt-grid { display: grid; grid-template-columns: repeat(3, minmax(0, 1fr)); gap: 18px; }",
          "@media (max-width: 820px) { #ll-portal-onthi-hk1 .pt-grid { grid-template-columns: 1fr; } #ll-portal-onthi-hk1 { padding: 16px; } }",
          "#ll-portal-onthi-hk1 a.pt-card { display: flex; flex-direction: column; justify-content: space-between; gap: 12px; min-height: 205px; padding: 20px 22px; border-radius: 24px; text-decoration: none; color: #fff; border: 3px solid rgba(255,255,255,0.45); box-shadow: 0 12px 28px rgba(0,0,0,0.42); transition: transform 0.16s ease, box-shadow 0.16s ease; }",
          "#ll-portal-onthi-hk1 a.pt-card.c-lucie { background: linear-gradient(145deg, #be185d, #db2777 52%, #7e22ce); border-color: #f9a8d4; }",
          "#ll-portal-onthi-hk1 a.pt-card.c-lucas { background: linear-gradient(145deg, #0369a1, #0284c7 52%, #0d9488); border-color: #7dd3fc; }",
          "#ll-portal-onthi-hk1 a.pt-card.c-exam  { background: linear-gradient(145deg, #b45309, #dc2626 52%, #7c2d12); border-color: #fde047; }",
          "#ll-portal-onthi-hk1 a.pt-card:focus, #ll-portal-onthi-hk1 a.pt-card:focus-visible, #ll-portal-onthi-hk1 a.pt-card:hover { outline: 6px solid #fde047 !important; outline-offset: 4px !important; transform: scale(1.045) !important; box-shadow: 0 0 0 12px rgba(250,204,21,0.38), 0 18px 40px rgba(0,0,0,0.6) !important; z-index: 30; }",
          "#ll-portal-onthi-hk1 .pt-row { display: flex; align-items: center; gap: 14px; }",
          "#ll-portal-onthi-hk1 .pt-av { width: 72px; height: 72px; border-radius: 50%; object-fit: cover; border: 3px solid #fde047; flex-shrink: 0; background: #0f172a; display:flex; align-items:center; justify-content:center; font-size:38px; }",
          "#ll-portal-onthi-hk1 .pt-name { font-size: clamp(20px, 2vw, 25px); font-weight: 900; line-height: 1.2; }",
          "#ll-portal-onthi-hk1 .pt-sub { font-size: clamp(13.5px, 1.25vw, 16px); opacity: 0.96; line-height: 1.4; font-weight: 600; margin-top: 4px; }",
          "#ll-portal-onthi-hk1 .pt-cta { display: inline-block; align-self: flex-start; background: #fef08a; color: #1e1b4b; font-weight: 900; padding: 10px 18px; border-radius: 14px; font-size: 16px; box-shadow: 0 4px 12px rgba(0,0,0,0.25); }"
        ].join("\n");
        (document.head || document.documentElement).appendChild(st);
      }

      var existing = document.getElementById("ll-portal-onthi-hk1");
      if (existing) return;

      var wrap = document.createElement("section");
      wrap.id = "ll-portal-onthi-hk1";
      wrap.innerHTML = [
        '<div class="pt-head">',
        '  <div class="pt-title">🏆 ĐẤU TRƯỜNG ÔN THI HỌC KÌ I — V3 (ĐÁNH BOSS &amp; XU CIECAS)</div>',
        '  <span class="pt-badge">🔥 MỚI: ĐẤU 2 NGƯỜI &amp; TOÁN VÔ HẠN</span>',
        '</div>',
        '<div class="pt-grid">',
        '  <a class="pt-card c-lucie" tabindex="0" href="/games/on-thi-hk1/index.html?be=lucie">',
        '    <div class="pt-row"><img class="pt-av" src="/img/lucie.webp" alt="Lucie"><div><div class="pt-name">🐉 ÔN THI LỚP 3 — LUCIE</div><div class="pt-sub">Đánh Boss 4 môn • Toán Vô Hạn • 6 bài đọc &amp; TLV • Cộng Xu CIECAS</div></div></div>',
        '    <span class="pt-cta">▶ Vào đấu trường Lucie</span>',
        '  </a>',
        '  <a class="pt-card c-lucas" tabindex="0" href="/games/on-thi-hk1/index.html?be=lucas">',
        '    <div class="pt-row"><img class="pt-av" src="/img/lucas.webp" alt="Lucas"><div><div class="pt-name">🚀 ÔN THI LỚP 1 — LUCAS</div><div class="pt-sub">Đánh Boss 6 môn • Toán Vô Hạn • Global Success 1 • Cộng Xu CIECAS</div></div></div>',
        '    <span class="pt-cta">▶ Vào đấu trường Lucas</span>',
        '  </a>',
        '  <a class="pt-card c-exam" tabindex="0" href="/games/on-thi-hk1/index.html?mode=battle">',
        '    <div class="pt-row"><div class="pt-av">⚔️</div><div><div class="pt-name">⚔️ ĐẤU TRƯỜNG CHỊ EM</div><div class="pt-sub">Lucie (Lớp 3) đấu Lucas (Lớp 1) ngay trên TV • Giành Vương Miện + Xu!</div></div></div>',
        '    <span class="pt-cta">🔥 Thi đấu 2 người ngay</span>',
        '  </a>',
        '</div>'
      ].join("");

      // Luôn đặt ngay phía trên #grid (sau #ll-dai-nhiem-vu nếu có) để không bị đẩy xuống hay ẩn mất
      var gridEl = document.getElementById("grid") || document.querySelector("main, .grid");
      if (gridEl && gridEl.parentNode) gridEl.parentNode.insertBefore(wrap, gridEl);
      else if (document.body) document.body.insertBefore(wrap, document.body.firstChild);

      // Giữ trọng tâm đầu trang để trên TV LG vừa mở là thấy ngay 3 Banner lớn và chọn được bằng Remote
      setTimeout(function () {
        var firstCard = wrap.querySelector("a.pt-card");
        if (firstCard && (document.documentElement.classList.contains("che-do-tv") || window.innerWidth >= 1100)) {
          try { firstCard.focus({ preventScroll: false }); window.scrollTo({ top: 0, behavior: "auto" }); } catch (e) {}
        }
      }, 450);

      // Điều hướng Remote TV 2 chiều hoàn chỉnh giữa 3 Banner và #grid phía dưới
      if (!window.__llPortalKeyBound) {
        window.__llPortalKeyBound = true;
        document.addEventListener("keydown", function (e) {
          if (!["ArrowLeft", "ArrowRight", "ArrowUp", "ArrowDown"].includes(e.key)) return;
          var portal = document.getElementById("ll-portal-onthi-hk1");
          if (!portal) return;
          var cards = Array.prototype.slice.call(portal.querySelectorAll("a.pt-card"));
          if (!cards.length) return;
          var active = document.activeElement;
          var idx = cards.indexOf(active);

          if (idx !== -1) {
            if (e.key === "ArrowRight" && idx < cards.length - 1) { e.preventDefault(); e.stopImmediatePropagation(); cards[idx + 1].focus(); }
            else if (e.key === "ArrowLeft" && idx > 0) { e.preventDefault(); e.stopImmediatePropagation(); cards[idx - 1].focus(); }
            else if (e.key === "ArrowDown") {
              var firstGame = document.querySelector("#grid a, #grid button, main a");
              if (firstGame) { e.preventDefault(); e.stopImmediatePropagation(); firstGame.focus(); firstGame.scrollIntoView({ behavior: "smooth", block: "center" }); }
            }
            return;
          }
          // Khi đang ở hàng đầu của #grid mà bấm Lên -> nhảy thẳng lên 3 Banner Ôn Thi
          if (e.key === "ArrowUp" && active && active.closest && active.closest("#grid")) {
            var r = active.getBoundingClientRect();
            var pr = portal.getBoundingClientRect();
            if (r.top - pr.bottom < 220) {
              e.preventDefault(); e.stopImmediatePropagation();
              cards[0].focus();
              portal.scrollIntoView({ behavior: "smooth", block: "start" });
            }
          }
        }, true);
      }
    }

    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", chenCongGameOnThiHK1);
    else chenCongGameOnThiHK1();
    window.addEventListener("load", chenCongGameOnThiHK1);
  }
})();
