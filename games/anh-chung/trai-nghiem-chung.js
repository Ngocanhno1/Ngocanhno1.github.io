/* Tối ưu Trải Nghiệm Chung V2 cho toàn bộ kho game Lucie & Lucas (TV LG webOS + Điện thoại)
   1. Phím mũi tên & phím số 1-4 Remote TV chọn nhanh đáp án trong mọi game.
   2. Nút mở Phòng Cúp (54 Trophies) ngay trên trang chủ & trong game.
   3. Riêng Thợ Mỏ Nhí: Nút mở Bộ Sưu Tập 10 Boss (ảnh mới) & 54 Trophies + tự hiển thị thẻ Boss.
   4. Bộ nhớ chống lặp câu hỏi (ChongLapCauHoi) theo từng bé & từng game.
*/
(function () {
  if (window.__traiNghiemChungV2) return;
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

  // Nạp sẵn huy-chuong-va-tien-do.js V2 nếu trang chưa nạp
  function damBaoCupJs(cb) {
    if (window.TienDoVaCup && window.TienDoVaCup.moPhongCupModal) return cb();
    var sc = document.createElement("script");
    sc.src = "/games/anh-chung/huy-chuong-va-tien-do.js?v=20261128";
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

  // 2. Dải Nhiệm vụ + Nút Phòng Cúp 54 Cúp trên trang chủ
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
      "<span style='display:flex;align-items:center;gap:10px;'><span style='color:#d97706'>Chuỗi: Lucie " + docStreak("lucie") + " ngày · Lucas " + docStreak("lucas") + " ngày</span>" +
      "<button id='ll-btn-phong-cup' style='border:none;background:linear-gradient(135deg,#f59e0b,#ea580c);color:#fff;font-weight:800;border-radius:12px;padding:6px 12px;cursor:pointer;'>Phòng 54 Cúp</button></span>";
    header.parentNode.insertBefore(bar, header.nextSibling);
    var bCup = document.getElementById("ll-btn-phong-cup");
    if (bCup) bCup.onclick = function () { damBaoCupJs(function () { window.TienDoVaCup.moPhongCupModal("lucie"); }); };
  }

  // 3. Riêng Thợ Mỏ Nhí: Bộ Sưu Tập 10 Boss mới & Phòng Cúp
  function ganBossThoMo() {
    if (!/tho-mo-nhi/i.test(location.pathname) || document.getElementById("ll-btn-boss-thomo")) return;
    var btn = document.createElement("button");
    btn.id = "ll-btn-boss-thomo";
    btn.textContent = "10 Boss & 54 Cúp";
    btn.style.cssText = "position:fixed;left:14px;bottom:14px;z-index:9990;border:2px solid #fde047;background:linear-gradient(135deg,#7c3aed,#db2777);color:#fff;font:800 14px/1.2 system-ui,sans-serif;padding:10px 14px;border-radius:16px;box-shadow:0 8px 20px rgba(0,0,0,.3);cursor:pointer;";
    btn.onclick = function () {
      fetch("anh-boss/danh-sach-boss.json?v=20261128").then(function (r) { return r.json(); }).then(function (bosses) {
        var old = document.getElementById("ll-modal-boss-thomo");
        if (old) old.parentNode.removeChild(old);
        var wrap = document.createElement("div");
        wrap.id = "ll-modal-boss-thomo";
        wrap.style.cssText = "position:fixed;inset:0;z-index:99997;background:rgba(15,23,42,.78);display:flex;align-items:center;justify-content:center;padding:14px;";
        var html = '<div style="background:#0f172a;color:#f8fafc;max-width:920px;width:100%;max-height:88vh;overflow:auto;border-radius:24px;padding:18px;border:2px solid #f59e0b;font-family:system-ui,sans-serif;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;gap:8px;flex-wrap:wrap;margin-bottom:14px;">' +
          '<h3 style="margin:0;color:#fde047;font-size:20px;">Bộ Sưu Tập 10 Boss Thợ Mỏ Nhí (100m → 1.000m)</h3>' +
          '<div style="display:flex;gap:8px;">' +
          '<button id="ll-mo-cup-thomo" style="border:none;background:#f59e0b;color:#0f172a;font-weight:800;border-radius:12px;padding:8px 14px;cursor:pointer;">Xem 54 Trophies</button>' +
          '<button id="ll-dong-boss-thomo" style="border:none;background:#ef4444;color:#fff;font-weight:800;border-radius:12px;padding:8px 14px;cursor:pointer;">Đóng</button></div></div>' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(165px,1fr));gap:12px;">';
        bosses.forEach(function (b) {
          html += '<div style="background:#1e293b;border:2px solid ' + b.mau_hao_quang + ';border-radius:16px;padding:10px;text-align:center;">' +
            '<img src="' + b.anh + '" alt="' + b.ten + '" style="width:100%;aspect-ratio:1/1;border-radius:12px;display:block;margin-bottom:8px;">' +
            '<div style="font-weight:800;font-size:13px;color:#fde047;">' + b.ten + '</div>' +
            '<div style="font-size:11px;color:#cbd5e1;margin-top:4px;">' + b.cau_chao + '</div>' +
            '<div style="font-size:11px;font-weight:700;color:#34d399;margin-top:6px;">Thưởng +' + b.thuong_ciecas + ' CIECAS</div></div>';
        });
        html += '</div></div>';
        wrap.innerHTML = html;
        wrap.addEventListener("click", function (e) { if (e.target === wrap) wrap.parentNode.removeChild(wrap); });
        document.body.appendChild(wrap);
        document.getElementById("ll-dong-boss-thomo").onclick = function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); };
        document.getElementById("ll-mo-cup-thomo").onclick = function () {
          if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
          damBaoCupJs(function () { window.TienDoVaCup.moPhongCupModal("lucie"); });
        };
      }).catch(function () {});
    };
    document.body.appendChild(btn);
  }

  function init() { ganDaiTrangChu(); ganBossThoMo(); }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})();


/* V3: Tự động hiển thị Thẻ Boss Thợ Mỏ Nhí khi vào đúng màn Boss (10, 20..100) */
(function () {
  if (!/tho-mo-nhi/i.test(location.pathname) || window.__bossBannerThoMoV3) return;
  window.__bossBannerThoMoV3 = true;
  var DS_BOSS = null, lastBoss = 0;
  fetch("anh-boss/danh-sach-boss.json?v=20261129").then(function (r) { return r.json(); }).then(function (a) { DS_BOSS = a; }).catch(function () {});

  function quetBoss() {
    if (!DS_BOSS) return;
    var txt = (document.body && document.body.innerText) || "";
    var m = txt.match(/(?:Màn|Tầng|Level)\s*(100|[1-9]0)\b/i);
    var num = m ? parseInt(m[1], 10) : 0;
    var el = document.getElementById("ll-live-boss-banner");
    if (!num) { if (el) el.style.display = "none"; lastBoss = 0; return; }
    if (num === lastBoss && el) { el.style.display = "flex"; return; }
    var b = DS_BOSS.filter(function (x) { return x.man === num; })[0];
    if (!b) return;
    lastBoss = num;
    if (!el) {
      el = document.createElement("div");
      el.id = "ll-live-boss-banner";
      el.style.cssText = "position:fixed;top:12px;right:12px;z-index:9980;display:flex;align-items:center;gap:10px;background:rgba(15,23,42,.92);color:#fff;padding:8px 12px;border-radius:16px;border:2px solid #fde047;box-shadow:0 8px 24px rgba(0,0,0,.35);max-width:300px;font-family:system-ui,sans-serif;";
      document.body.appendChild(el);
    }
    el.style.display = "flex";
    el.style.borderColor = b.mau_hao_quang || "#fde047";
    el.innerHTML = '<img src="' + b.anh + '" alt="' + b.ten + '" style="width:54px;height:54px;border-radius:12px;flex-shrink:0;">' +
      '<div><div style="font-weight:800;font-size:13px;color:#fde047;">BOSS: ' + b.ten + '</div>' +
      '<div style="font-size:11px;color:#e2e8f0;line-height:1.3;">' + b.cau_chao + '</div></div>';
  }
  setInterval(quetBoss, 1500);
})();


/* V4: Tự động nạp Tủ Giáp Hoàng Gia CIECAS & Đồ Họa Nhân Vật trong Thợ Mỏ Nhí */
(function () {
  if (!/tho-mo-nhi/i.test(location.pathname) || document.querySelector('script[src*="tu-giap-nhan-vat.js"]')) return;
  var sc = document.createElement("script");
  sc.src = "tu-giap-nhan-vat.js?v=20261129";
  sc.defer = true;
  (document.head || document.documentElement).appendChild(sc);
})();


/* V5: Tự động nạp Thế Giới Thú Cưng Đồng Hành & Vòng Quay May Mắn Hằng Ngày trên toàn hệ thống */
(function () {
  if (window.__theGioiThuCungNap || document.querySelector('script[src*="the-gioi-thu-cung-va-vong-quay.js"]')) return;
  window.__theGioiThuCungNap = true;
  var sc = document.createElement("script");
  sc.src = "/games/anh-chung/the-gioi-thu-cung-va-vong-quay.js?v=20261205b";
  sc.defer = true;
  (document.head || document.documentElement).appendChild(sc);
})();


/* V6: Tự động nạp mục Bố Mẹ Tặng Thưởng Thêm CIECAS trong chỗ Duyệt Quà & Trang chủ */
(function () {
  if (window.__boMeTangThuongNap || document.querySelector('script[src*="bo-me-tang-thuong-ciecas.js"]')) return;
  window.__boMeTangThuongNap = true;
  var sc = document.createElement("script");
  sc.src = "/games/anh-chung/bo-me-tang-thuong-ciecas.js?v=20261208b";
  sc.defer = true;
  (document.head || document.documentElement).appendChild(sc);
})();


/* V7: Vá hiển thị Sách Truyện trên iPhone Safari & TV LG (nút Home đè chữ, khôi phục ảnh, mở khóa âm thanh iOS) */
(function () {
  if (window.__vaTruyenMobileTvNap || document.querySelector('script[src*="va-truyen-mobile-tv.js"]')) return;
  window.__vaTruyenMobileTvNap = true;
  var sc = document.createElement("script");
  sc.src = "/games/anh-chung/va-truyen-mobile-tv.js?v=20261208c";
  sc.defer = true;
  (document.head || document.documentElement).appendChild(sc);
})();
