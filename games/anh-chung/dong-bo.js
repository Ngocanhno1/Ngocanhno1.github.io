/* Đồng bộ bản lưu game giữa các máy (TV LG, iPhone, iPad, máy tính) — V2 Âm thầm & Gọn sạch.
   - Mọi game vẫn lưu vào localStorage như cũ; tự đẩy lên Google Apps Script và tự kéo bản mới nhất về âm thầm.
   - KHÔNG hiện thanh thông báo tím gây chướng mắt trên Trang chủ / Cửa hàng / Bảng thành tích hoặc khi chỉ đổi dữ liệu của game khác.
   - Chỉ hiện nhắc siêu gọn (tự tắt sau 5 giây, có nút ✕) khi ĐANG CHƠI dở đúng game đó mà máy khác có bản lưu mới hơn.
   - Nút 🏠 về trang chủ chỉ tự thêm khi trang chưa có nút Trang chủ riêng, đặt gọn góc trên trái (không lơ lửng giữa màn hình).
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

  var keoXong = false, daCham = false;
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
  document.addEventListener("visibilitychange", function () { if (document.visibilityState === "hidden") { if (hen) { clearTimeout(hen); hen = null; } gui(); } });
  addEventListener("online", function () { gui(); });

  // Xác định khóa nào thực sự ảnh hưởng trực tiếp tới màn game hiện tại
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
        window.dispatchEvent(new CustomEvent("dongbo", { detail: doi }));

        // Chỉ xử lý làm mới nếu ĐANG Ở TRONG GAME và bản lưu của CHÍNH GAME ĐÓ thay đổi từ máy khác
        var mauGame = timMauKhoaGameHienTai();
        if (!mauGame) return; // Trang chủ, Bảng thành tích, Cửa hàng tự cập nhật âm thầm không hiện thông báo
        var coDoiGameNay = doi.some(function (k) { return mauGame.test(k); });
        if (!coDoiGameNay) return;

        var daTai = false; try { daTai = sessionStorage.getItem("_db_tai") === "1"; } catch (e) {}
        if (!daCham && !daTai && Date.now() - t0 < 8000) {
          try { sessionStorage.setItem("_db_tai", "1"); } catch (e) {}
          window.__dangTaiLai = true;
          location.reload();
        } else {
          baoGon();
        }
      });
    }).catch(function () {}).then(function () { keoXong = true; });
  }

  function baoGon() {
    if (!document.body || document.getElementById("ll-sync-toast")) return;
    var d = document.createElement("div");
    d.id = "ll-sync-toast";
    d.setAttribute("data-giu-icon", "");
    d.style.cssText = "position:fixed;top:max(10px,env(safe-area-inset-top,0px));left:50%;transform:translateX(-50%);z-index:9990;display:flex;align-items:center;gap:8px;background:rgba(30,41,59,.92);color:#f8fafc;border:1.5px solid rgba(167,139,250,.7);font:700 13px/1.2 system-ui,sans-serif;padding:7px 12px;border-radius:999px;box-shadow:0 6px 18px rgba(0,0,0,.28);max-width:92vw;";
    d.innerHTML = '<span>☁️ Có tiến độ mới từ máy khác</span>' +
      '<button type="button" id="ll-sync-reload" style="border:0;background:#7c4dff;color:#fff;font:800 12px system-ui,sans-serif;padding:4px 10px;border-radius:999px;cursor:pointer;">Chơi tiếp</button>' +
      '<button type="button" id="ll-sync-close" aria-label="Đóng" style="border:0;background:transparent;color:#cbd5e1;font:800 14px system-ui,sans-serif;padding:2px 6px;cursor:pointer;">✕</button>';
    document.body.appendChild(d);
    var bOk = document.getElementById("ll-sync-reload");
    var bNo = document.getElementById("ll-sync-close");
    if (bOk) bOk.onclick = function () { location.reload(); };
    if (bNo) bNo.onclick = function () { if (d.parentNode) d.parentNode.removeChild(d); };
    setTimeout(function () { if (d.parentNode) d.parentNode.removeChild(d); }, 5500);
  }

  try { if (sessionStorage.getItem("_db_tai") === "1") setTimeout(function () { sessionStorage.removeItem("_db_tai"); }, 20000); } catch (e) {}
  var san = keo();
  window.DongBo = { gui: gui, keo: keo, san: san };
})();

/* Nút 🏠 về trang chủ — chỉ gắn khi trang CHƯA có nút Trang chủ riêng, đặt gọn góc trên trái (không lơ lửng giữa màn hình) */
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
