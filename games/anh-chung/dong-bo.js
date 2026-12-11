/* Đồng bộ hồ sơ game TỰ ĐỘNG & ÂM THẦM 100% giữa mọi máy (TV LG, iPhone, iPad, máy tính) — V3.
   - Tự đẩy bản lưu lên Google Apps Script và tự kéo bản mới nhất về âm thầm khi mở trang / quay lại tab.
   - KHÔNG BAO GIỜ hiện bảng thông báo / thanh nhắc đồng bộ gây chướng mắt ở bất kỳ trang nào.
   - Cung cấp cổng mật mã bố mẹ dùng chung duy nhất (0112) qua window.KhoaBoMe.
   - Nút 🏠 về trang chủ chỉ tự thêm khi trang chưa có nút Trang chủ riêng, đặt gọn góc trên trái.
*/
(function () {
  var URL_DB = "https://script.google.com/macros/s/AKfycbxO0r_6HU7VIa6H-KXi-3c1o3I3wQ0V-KgmEenxY-xfz0n4wZpUzdgacRBIhKzIdd77XA/exec";
  var LS; try { LS = window.localStorage; LS.getItem("_x"); } catch (e) { return; }
  var BO_QUA = /^(_db|nhacNen|giong|debug|test|ll_nhac_nen_bat|ll_sfx_bat|cheDoTV|cuaHang_may)/;
  var KT = "_db_t", KC = "_db_cho", TOI_DA = 400000;
  var goc = { set: Storage.prototype.setItem, del: Storage.prototype.removeItem };
  function docJ(k) { try { return JSON.parse(LS.getItem(k)) || {}; } catch (e) { return {}; } }
  var tg = docJ(KT), cho = docJ(KC);
  function ghiMeta() { try { goc.set.call(LS, KT, JSON.stringify(tg)); goc.set.call(LS, KC, JSON.stringify(cho)); } catch (e) {} }
  function dongBoDuoc(k) { return k && !BO_QUA.test(k); }

  for (var i = 0; i < LS.length; i++) { var k0 = LS.key(i); if (dongBoDuoc(k0) && !tg[k0]) { tg[k0] = 1000; cho[k0] = 1; } }
  ghiMeta();

  var keoXong = false, daCham = false, lanKeoCuoi = 0;
  function danhDau(k) { tg[k] = (keoXong || daCham) ? Date.now() : 1001; cho[k] = 1; ghiMeta(); henGui(); }
  Storage.prototype.setItem = function (k, v) {
    goc.set.call(this, k, v);
    if (this === LS && dongBoDuoc(k = String(k))) danhDau(k);
  };
  Storage.prototype.removeItem = function (k) {
    goc.del.call(this, k);
    if (this === LS && dongBoDuoc(k = String(k))) danhDau(k);
  };

  var coNen = typeof CompressionStream === "function" && typeof DecompressionStream === "function";
  function nen(s) {
    if (!coNen || s.length < 3000) return Promise.resolve(s);
    var st = new Blob([s]).stream().pipeThrough(new CompressionStream("gzip"));
    return new Response(st).arrayBuffer().then(function (b) {
      var u = new Uint8Array(b), t = ""; for (var i = 0; i < u.length; i += 8192) t += String.fromCharCode.apply(null, u.subarray(i, i + 8192));
      return "z1:" + btoa(t);
    });
  }
  function giaiNen(s) {
    if (typeof s !== "string" || s.indexOf("z1:") !== 0) return Promise.resolve(s);
    if (!coNen) return Promise.reject();
    var b = atob(s.slice(3)), u = new Uint8Array(b.length); for (var i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    return new Response(new Blob([u]).stream().pipeThrough(new DecompressionStream("gzip"))).text();
  }

  var hen = null, dangGui = false, lanCuoi = 0;
  function henGui() {
    if (hen) return;
    var cho2 = Math.max(2000, 15000 - (Date.now() - lanCuoi));
    hen = setTimeout(function () { hen = null; gui(); }, cho2);
  }
  function goiMuc() {
    var ks = Object.keys(cho);
    return Promise.all(ks.map(function (k) {
      var v = LS.getItem(k);
      if (v !== null && v.length > TOI_DA) return null;
      return (v === null ? Promise.resolve(null) : nen(v)).then(function (z) { return { k: k, v: z, t: tg[k] || Date.now() }; });
    })).then(function (a) { return a.filter(Boolean); });
  }
  function gui() {
    if (dangGui || !Object.keys(cho).length) return;
    if (navigator.onLine === false) { henGui(); return; }
    dangGui = true; lanCuoi = Date.now();
    var daGui;
    goiMuc().then(function (muc) {
      daGui = muc.map(function (m) { return m.k + "@" + m.t; });
      return fetch(URL_DB, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, body: JSON.stringify({ muc: muc }) });
    }).then(function (r) { return r.json(); }).then(function (j) {
      if (j && j.ok) daGui.forEach(function (s) { var i = s.lastIndexOf("@"), k = s.slice(0, i); if (String(tg[k]) === s.slice(i + 1)) delete cho[k]; });
      ghiMeta();
    }).catch(function () {}).then(function () { dangGui = false; if (Object.keys(cho).length) henGui(); });
  }
  function guiGap() {
    var ks = Object.keys(cho); if (!ks.length || !navigator.sendBeacon) return;
    var muc = ks.map(function (k) { var v = LS.getItem(k); return { k: k, v: v, t: tg[k] }; }).filter(function (m) { return m.v === null || m.v.length < 50000; });
    try { navigator.sendBeacon(URL_DB, new Blob([JSON.stringify({ muc: muc })], { type: "text/plain;charset=utf-8" })); } catch (e) {}
  }
  addEventListener("pagehide", guiGap);
  document.addEventListener("visibilitychange", function () {
    if (document.visibilityState === "hidden") {
      if (hen) { clearTimeout(hen); hen = null; }
      gui();
    } else if (Date.now() - lanKeoCuoi > 20000) {
      keo();
    }
  });
  addEventListener("online", function () { gui(); keo(); });

  // Xác định khóa lưu riêng của game hiện tại (chỉ dùng để tự nạp mới khi chưa kịp chạm vào game)
  var GAME_KEY_MAP = {
    "tho-mo-nhi": /^thomo/i,
    "pho-cho-nhi": /^phocho/i,
    "ky-nang": /^kynang/i,
    "dua-thuyen": /^duaThuyen/i,
    "dua-xe": /^duaXe/i,
    "sach-truyen": /^sachtruyen/i,
    "fun-for-flyers": /^flyers/i,
    "hoi-lang-ca-dao": /^cadao/i,
    "dao-kho-bau-toan-hoc": /^daoKhoBau/i,
    "duoi-hinh-bat-chu": /^dhbc/i,
    "rung-chuong-vang": /^rcv_/i,
    "lucie-lucas": /^lucieLucas/i,
    "on-thi-hk1": /^onthi/i,
    "lucas-racing": /^lucas/i
  };
  function timMauKhoaGameHienTai() {
    var m = /\/games\/([^/]+)\//i.exec(location.pathname || "");
    if (!m) return null;
    return GAME_KEY_MAP[m[1].toLowerCase()] || null;
  }

  var t0 = Date.now();
  ["pointerdown", "keydown", "touchstart"].forEach(function (ev) { addEventListener(ev, function () { daCham = true; }, { capture: true, once: true }); });

  function keo() {
    lanKeoCuoi = Date.now();
    return fetch(URL_DB, { cache: "no-store" }).then(function (r) { return r.json(); }).then(function (j) {
      if (!j || !j.ok) return;
      var xa = j.luu || {}, viec = [];
      Object.keys(xa).forEach(function (k) {
        var r = xa[k]; if (!dongBoDuoc(k) || !(r.t > (tg[k] || 0))) return;
        viec.push(giaiNen(r.v).then(function (v) {
          var cu = LS.getItem(k);
          var thayDoi = (v === null || v === undefined) ? (cu !== null) : (cu !== v);
          if (v === null || v === undefined) goc.del.call(LS, k); else goc.set.call(LS, k, v);
          tg[k] = r.t; delete cho[k];
          return thayDoi ? k : null;
        }, function () { return null; }));
      });
      keoXong = true;
      Object.keys(tg).forEach(function (k) { if (!xa[k] || xa[k].t < tg[k]) cho[k] = 1; });
      return Promise.all(viec).then(function (doi) {
        doi = doi.filter(Boolean); ghiMeta(); gui();
        if (!doi.length) return;
        // Phát sự kiện để trang chủ / cửa hàng / bảng thành tích tự cập nhật âm thầm
        window.dispatchEvent(new CustomEvent("dongbo", { detail: doi }));

        // Nếu đang mở game mà chưa chạm vào màn hình (vừa mở < 6s) và chính game đó có bản lưu mới -> nạp lại 1 lần âm thầm
        var mauGame = timMauKhoaGameHienTai();
        if (!mauGame) return;
        if (!doi.some(function (k) { return mauGame.test(k); })) return;
        var daTai = false; try { daTai = sessionStorage.getItem("_db_tai") === "1"; } catch (e) {}
        if (!daCham && !daTai && Date.now() - t0 < 6000) {
          try { sessionStorage.setItem("_db_tai", "1"); } catch (e) {}
          window.__dangTaiLai = true;
          location.reload();
        }
        // Không hiện bất kỳ thông báo/thanh nhắc nào trên màn hình
      });
    }).catch(function () {}).then(function () { keoXong = true; });
  }

  try { if (sessionStorage.getItem("_db_tai") === "1") setTimeout(function () { sessionStorage.removeItem("_db_tai"); }, 20000); } catch (e) {}
  var san = keo();
  window.DongBo = { gui: gui, keo: keo, san: san };
})();

/* Cổng mật mã Bố Mẹ thống nhất toàn hệ thống: duy nhất 0112 */
(function () {
  var MA = "0112";
  function daMo() {
    try { return sessionStorage.getItem("ll_bm_ok") === "1" || sessionStorage.getItem("cuaHang_mo") === "1"; } catch (e) { return false; }
  }
  function danhDauMo() {
    try { sessionStorage.setItem("ll_bm_ok", "1"); sessionStorage.setItem("cuaHang_mo", "1"); } catch (e) {}
  }
  function yeuCau(tieuDe, onOk, luonHoi) {
    if (!luonHoi && daMo()) { if (typeof onOk === "function") onOk(); return; }
    if (!document.body) return;
    var old = document.getElementById("ll-pin-global");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var wrap = document.createElement("div");
    wrap.id = "ll-pin-global";
    wrap.setAttribute("data-giu-icon", "");
    wrap.style.cssText = "position:fixed;inset:0;z-index:2147483600;background:rgba(15,23,42,.82);display:flex;align-items:center;justify-content:center;padding:14px;";
    var nhap = "";
    function dong() {
      document.removeEventListener("keydown", onKey, true);
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
    }
    function ve(loi) {
      var dots = "";
      for (var d = 0; d < 4; d++) {
        dots += '<span style="display:inline-block;width:16px;height:16px;border-radius:50%;margin:0 6px;border:2px solid #fde047;background:' + (d < nhap.length ? "#fde047" : "transparent") + ';"></span>';
      }
      var keys = ["1","2","3","4","5","6","7","8","9","⌫","0","✔"];
      var pad = "";
      for (var i = 0; i < keys.length; i++) {
        pad += '<button type="button" data-pk="' + keys[i] + '" style="height:48px;border:2px solid #475569;border-radius:12px;background:#0f172a;color:#fff;font-size:20px;font-weight:800;cursor:pointer;">' + keys[i] + "</button>";
      }
      wrap.innerHTML =
        '<div style="background:linear-gradient(145deg,#1e1b4b,#312e81);color:#f8fafc;border:2px solid #fbbf24;border-radius:20px;padding:22px;max-width:340px;width:100%;font-family:system-ui,-apple-system,sans-serif;text-align:center;position:relative;">' +
          '<button type="button" id="ll-pin-close" style="position:absolute;top:10px;right:10px;border:0;background:#ef4444;color:#fff;font-weight:800;font-size:12px;padding:5px 10px;border-radius:10px;cursor:pointer;">Đóng</button>' +
          '<div style="font-size:18px;font-weight:800;color:#fde047;margin-bottom:6px;">🔒 Mật mã Bố Mẹ</div>' +
          '<div style="font-size:13px;color:#cbd5e1;margin-bottom:14px;">' + (tieuDe || "Nhập mật mã 4 chữ số của bố mẹ") + "</div>" +
          '<div style="margin-bottom:12px;">' + dots + "</div>" +
          '<div style="min-height:18px;margin-bottom:10px;font-size:13px;color:#fda4af;font-weight:700;">' + (loi || "") + "</div>" +
          '<div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;max-width:240px;margin:0 auto;">' + pad + "</div>" +
        "</div>";
      var btnClose = wrap.querySelector("#ll-pin-close");
      if (btnClose) btnClose.onclick = dong;
      var btns = wrap.querySelectorAll("[data-pk]");
      for (var j = 0; j < btns.length; j++) {
        btns[j].onclick = function () { bam(this.getAttribute("data-pk")); };
      }
    }
    function kiemTra() {
      if (nhap === MA) {
        if (!luonHoi) danhDauMo();
        dong();
        if (typeof onOk === "function") onOk();
      } else {
        nhap = "";
        ve("Mật mã chưa đúng, bố mẹ nhập lại nhé!");
      }
    }
    function bam(k) {
      if (k === "⌫") { nhap = nhap.slice(0, -1); ve(""); return; }
      if (k === "✔") { if (nhap.length === 4) kiemTra(); return; }
      if (nhap.length < 4) nhap += k;
      if (nhap.length === 4) kiemTra();
      else ve("");
    }
    function onKey(e) {
      if (!document.getElementById("ll-pin-global")) { document.removeEventListener("keydown", onKey, true); return; }
      if (e.key === "Escape") { e.preventDefault(); e.stopPropagation(); dong(); return; }
      if (/^[0-9]$/.test(e.key)) { e.preventDefault(); e.stopPropagation(); bam(e.key); }
      else if (e.key === "Backspace") { e.preventDefault(); e.stopPropagation(); bam("⌫"); }
      else if (e.key === "Enter") { e.preventDefault(); e.stopPropagation(); bam("✔"); }
    }
    wrap.addEventListener("click", function (e) { if (e.target === wrap) dong(); });
    document.addEventListener("keydown", onKey, true);
    document.body.appendChild(wrap);
    ve("");
  }
  window.KhoaBoMe = { MA: MA, daMo: daMo, danhDauMo: danhDauMo, yeuCau: yeuCau };
})();

/* Nút 🏠 về trang chủ — chỉ gắn khi trang CHƯA có nút Trang chủ riêng, đặt gọn góc trên trái */
(function () {
  var p = location.pathname.replace(/index\.html$/, "");
  if (p === "/" || p === "" || /\/tc\/$|\/bo-me\/$|\/trang-thai\/$|\/theo-doi-gemini\/$/i.test(p)) return;
  function daCoNutTrangChu() {
    if (document.getElementById("homeBtn") || document.getElementById("btnHome")) return true;
    var els = document.querySelectorAll('a[href="/"], a[href="/index.html"], a[href="../../"], a[href="../../index.html"], a[href="../index.html"], .home-btn, .nut-trang-chu, a.back-home');
    for (var i = 0; i < els.length; i++) {
      if (els[i].id !== "nutVeNha") return true;
    }
    var btns = document.querySelectorAll("a, button");
    for (var j = 0; j < btns.length; j++) {
      if (btns[j].id === "nutVeNha") continue;
      if (/trang\s*chủ|về\s*nhà/i.test((btns[j].textContent || "").trim())) return true;
    }
    return false;
  }
  function gan() {
    if (document.getElementById("nutVeNha") || daCoNutTrangChu()) return;
    var a = document.createElement("a");
    a.id = "nutVeNha"; a.href = "/"; a.setAttribute("aria-label", "Về trang chủ chọn trò chơi khác"); a.setAttribute("data-giu-icon", "");
    a.textContent = "🏠";
    a.style.cssText = "position:fixed;left:max(10px,env(safe-area-inset-left,0px));top:max(10px,env(safe-area-inset-top,0px));z-index:9975;width:42px;height:42px;border-radius:50%;background:rgba(255,255,255,.9);border:2.5px solid #f59e0b;box-shadow:0 3px 10px rgba(0,0,0,.22);display:flex;align-items:center;justify-content:center;font-size:21px;text-decoration:none;opacity:.92;-webkit-tap-highlight-color:transparent;";
    document.body.appendChild(a);
  }
  if (document.body) setTimeout(gan, 120);
  else document.addEventListener("DOMContentLoaded", function () { setTimeout(gan, 120); });
})();
