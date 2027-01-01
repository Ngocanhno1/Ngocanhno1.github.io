/* Điều khiển từ xa cho mọi game (24/12/2026)
   - Mũi tên: nhảy tới nút GẦN NHẤT theo đúng hướng bấm (không phải lần lượt từng nút). OK: bấm nút đang sáng. Không có nút nào sáng thì tự làm sáng nút chính.
   - Quay lại (461 / Escape): đóng hộp thoại đang mở; ở màn chính của game thì bấm hai lần để về trang chủ, tránh thoát nhầm.
   - Game tự xử lý phím (gọi e.preventDefault) thì tệp này đứng ngoài. Game chỉ có canvas (lái xe, đào mỏ) thì không giành mũi tên của game. */
(function () {
  "use strict";
  if (window.__dieuKhienTV) return; window.__dieuKhienTV = true;
  var CHON = 'button:not([disabled]),a[href],[role="button"],[onclick],[tabindex]:not([tabindex="-1"]),input:not([type="hidden"]):not([disabled]),select:not([disabled]),summary';
  var PHU = /trang chủ|về nhà|đổi bé|đổi bạn|đổi người|quay lại|âm thanh|nhạc|đóng|bố mẹ|xóa|chơi lại từ đầu|^\s*[✕×x⬅←🔊🔇🎵♫]\s*$/i,
    PHU2 = /^[^\wÀ-ỹ]*(đọc|đọc lại|đọc to|đọc câu hỏi|đọc đề|nghe|nghe lại|nghe giải nghĩa|đọc câu hỏi & giải nghĩa|toàn màn hình|phòng cúp.*|tủ cúp.*|cửa hàng.*|gara .*|xưởng .*|phao (cứu trợ|trợ giúp).*|trợ giúp.*|gợi ý.*|bật gợi ý.*|hũ tiết kiệm|tạm dừng|cài đặt|trước|bộ sưu tập)$/i;

  function phuDe(t) { return PHU.test(t) || PHU2.test(t); }
  function phu(el) { return el === document.documentElement || el === document.body; }
  function trong(r) { return r.bottom > 4 && r.top < innerHeight - 4 && r.right > 4 && r.left < innerWidth - 4; }
  function laNut(el, r) {
    if (r.width < 18 || r.height < 14) return false; var s = getComputedStyle(el);
    return s.visibility !== "hidden" && s.pointerEvents !== "none" && +s.opacity > 0.05 && !(el.tagName === "A" && el.id === "ll-nut-nhac");
  }
  function lop(el) { for (var x = el; x && !phu(x); x = x.parentElement) { var s = getComputedStyle(x); if (s.position === "fixed" || s.position === "absolute") { var r = x.getBoundingClientRect(); if (r.width * r.height > innerWidth * innerHeight * 0.45) return x; } } return document.body; }
  function loRa(el, r) {               // có thật sự nhìn thấy, không bị hộp thoại che
    var ds = [[0.5, 0.5], [0.2, 0.5], [0.8, 0.5], [0.5, 0.2]];
    for (var i = 0; i < ds.length; i++) { var x = r.left + r.width * ds[i][0], y = r.top + r.height * ds[i][1]; if (x < 1 || y < 1 || x >= innerWidth - 1 || y >= innerHeight - 1) continue; var t = document.elementFromPoint(x, y); if (t && (el === t || el.contains(t) || t.contains(el) && !phu(t) && t.offsetWidth < r.width * 1.6)) return true; }
    return false;
  }
  function danhSach() {
    var ds = document.querySelectorAll(CHON), ra = [], giua = null, tang;
    for (var i = 0; i < ds.length; i++) {
      var el = ds[i], r = el.getBoundingClientRect(); if (!laNut(el, r)) continue;
      if (trong(r)) { if (!loRa(el, r)) continue; }
      else {                            // nằm ngoài màn (phải cuộn mới thấy): chỉ nhận khi cùng lớp với phần đang xem
        if (tang === undefined) { giua = document.elementFromPoint(innerWidth / 2, innerHeight / 2); tang = giua ? lop(giua) : document.body; }
        if (!tang.contains(el) || lop(el) !== tang) continue;
      }
      ra.push({ el: el, r: r, chinh: r.width >= 44 && r.height >= 34 && r.width * r.height > 3000 && !phuDe((el.innerText || el.getAttribute("aria-label") || el.title || "").trim().replace(/\s+/g, " ").slice(0, 60)) && !(r.top < innerHeight * 0.1 && r.height < 70) });
    }
    return ra;
  }
  function coCanvas() { var ds = document.querySelectorAll("canvas"); for (var i = 0; i < ds.length; i++) { var r = ds[i].getBoundingClientRect(); if (r.width > innerWidth * 0.6 && r.height > innerHeight * 0.6 && ds[i].offsetParent !== null || getComputedStyle(ds[i]).position === "fixed" && r.width > innerWidth * 0.6) return true; } return false; }
  function dangChon(L) { var a = document.activeElement; if (!a || phu(a)) return null; for (var i = 0; i < L.length; i++) if (L[i].el === a) return L[i]; return null; }
  function nutDau(L) {
    var C = L.filter(function (x) { return x.chinh && trong(x.r); }); if (!C.length) return null;
    var san = C.filter(function (x) { return x.el.hasAttribute("autofocus"); }); if (san.length) return san[0];   // trang đã chỉ rõ nút chính
    var uu = C.filter(function (x) { return x.el.hasAttribute("autofocus") || /tiếp|bắt đầu|chơi ngay|vào trận|vào đấu|nhận|đồng ý/i.test((x.el.innerText || "").slice(0, 30)); }); if (uu.length === 1) return uu[0];
    return C.sort(function (a, b) { return Math.abs(a.r.top - b.r.top) > 30 ? a.r.top - b.r.top : a.r.left - b.r.left; })[0];
  }
  function sang(el) {
    if (!el.hasAttribute("tabindex") && !/^(BUTTON|A|INPUT|SELECT|SUMMARY)$/.test(el.tagName)) el.setAttribute("tabindex", "0");
    try { el.focus({ preventScroll: true }); } catch (e) { el.focus(); }
    var r = el.getBoundingClientRect(); if (r.top < 8 || r.bottom > innerHeight - 8 || r.left < 4 || r.right > innerWidth - 4) el.scrollIntoView({ block: r.height > innerHeight * 0.7 ? "start" : "center", inline: "nearest" });
  }
  function hoCach(a1, a2, b1, b2) { return Math.max(0, Math.max(a1, b1) - Math.min(a2, b2)); }
  function timTheoHuong(L, c, h) {
    var tot = null, it = 1e9, r = c.r;
    for (var i = 0; i < L.length; i++) {
      var o = L[i]; if (o === c || o.el.contains(c.el) || c.el.contains(o.el)) continue; var q = o.r, doc, ngang, lech;
      if (h === "R" || h === "L") { doc = h === "R" ? q.left - r.right : r.left - q.right; ngang = hoCach(r.top, r.bottom, q.top, q.bottom); lech = Math.abs((q.top + q.bottom - r.top - r.bottom) / 2); if ((h === "R" ? q.left + q.right > r.left + r.right + 8 : q.left + q.right < r.left + r.right - 8) === false || doc < -Math.min(r.width, q.width) * 0.5 || ngang > r.height * 1.2) continue; }
      else { doc = h === "D" ? q.top - r.bottom : r.top - q.bottom; ngang = hoCach(r.left, r.right, q.left, q.right); lech = Math.abs((q.left + q.right - r.left - r.right) / 2); if ((h === "D" ? q.top + q.bottom > r.top + r.bottom + 8 : q.top + q.bottom < r.top + r.bottom - 8) === false || doc < -Math.min(r.height, q.height) * 0.5) continue; }
      var d = Math.max(0, doc) + ngang * 2.2 + lech * 0.25; if (d < it) { it = d; tot = o; }
    }
    return tot;
  }
  function cuon(h) { var tang = document.elementFromPoint(innerWidth / 2, innerHeight / 2); for (; tang && !phu(tang); tang = tang.parentElement) if (tang.scrollHeight > tang.clientHeight + 20 && /auto|scroll/.test(getComputedStyle(tang).overflowY)) break; var d = innerHeight * 0.55 * (h === "D" ? 1 : -1); if (tang && !phu(tang)) tang.scrollTop += d; else window.scrollBy(0, d); }

  var lanBack = 0, bao = null;
  function loi(t) { if (!bao) { bao = document.createElement("div"); bao.style.cssText = "position:fixed;left:50%;bottom:9%;transform:translateX(-50%);z-index:2147483600;background:#1b1140;color:#fff;border:3px solid #ffd54a;border-radius:18px;padding:14px 28px;font:800 24px 'Baloo 2',system-ui,sans-serif;pointer-events:none"; document.body.appendChild(bao); } bao.textContent = t; bao.style.display = "block"; clearTimeout(bao.__h); bao.__h = setTimeout(function () { bao.style.display = "none"; }, 3000); }
  function quayLai(e) {
    var L = danhSach(), dong = null, sau = L.length ? lop(L[0].el) : document.body;
    L.forEach(function (o) { var t = (o.el.innerText || o.el.getAttribute("aria-label") || "").trim(); if (/^(✕|×|x|đóng|⬅?\s*quay lại|◀\s*quay lại|thoát|để sau|không)$/i.test(t) || /(^|\s)(dong|close|nut-dong|btn-close)(\s|$)/.test(o.el.className)) dong = dong || o.el; });
    e.preventDefault(); if (dong) { dong.click(); return; }
    if (location.pathname.indexOf("/games/") < 0) return;
    if (Date.now() - lanBack < 3000) { location.href = "/"; return; } lanBack = Date.now(); loi("Bấm QUAY LẠI lần nữa để về trang chủ");
  }

  // Hộp phủ kín màn mà chỉ có nút phụ ("Đóng", "Quay lại"...): vẫn phải chọn được nút đó, kể cả khi dưới nền có canvas game
  function hopPhu(L) {
    var g = document.elementFromPoint(innerWidth / 2, innerHeight / 2); if (!g || g.nodeName === "CANVAS") return null;
    for (var x = g; x && !phu(x); x = x.parentElement) { var s = getComputedStyle(x), r = x.getBoundingClientRect(); if ((s.position === "fixed" || s.position === "absolute") && r.width >= innerWidth * 0.95 && r.height >= innerHeight * 0.95) { if (x.querySelector("canvas")) return null; var T = L.filter(function (o) { return x.contains(o.el); }); return T.length ? T : null; } }
    return null;
  }
  function phim(e) {
    if (e.defaultPrevented || e.ctrlKey || e.altKey || e.metaKey) return; var a = document.activeElement, k = e.key;
    var go = a && (/^(TEXTAREA|SELECT)$/.test(a.tagName) || a.tagName === "INPUT" && !/^(button|checkbox|radio|submit|range)$/.test(a.type));
    if (e.keyCode === 461 || e.keyCode === 10009 || k === "GoBack" || k === "Escape") return quayLai(e);
    var h = { ArrowRight: "R", ArrowLeft: "L", ArrowDown: "D", ArrowUp: "U" }[k] || { 39: "R", 37: "L", 40: "D", 38: "U" }[e.keyCode], ok = k === "Enter" || e.keyCode === 13;
    if (!h && !ok || go && (ok || h === "L" || h === "R")) return;
    if (ok && a && !phu(a) && /^(BUTTON|A|SUMMARY)$/.test(a.tagName)) { var r0 = a.getBoundingClientRect(); if (laNut(a, r0) && trong(r0) && loRa(a, r0)) return; }   // trình duyệt tự bấm nút đang sáng
    var L = danhSach(); if (!L.length) { if (h === "U" || h === "D") cuon(h); return; }
    var c = dangChon(L), chinh = L.filter(function (x) { return x.chinh && trong(x.r); });
    var hop = chinh.length ? null : hopPhu(L);
    if (hop && !dangChon(hop)) { e.preventDefault(); sang(hop[0].el); return; }
    if (!hop && !chinh.length && coCanvas()) return;           // đang chơi trên canvas: mũi tên là của game
    if (ok) {
      if (c) { if ((c.el.hasAttribute("onclick") || typeof c.el.onclick === "function" || c.el.getAttribute("role") === "button") && !/^(BUTTON|A|INPUT|SELECT|SUMMARY)$/.test(c.el.tagName)) { e.preventDefault(); c.el.click(); } return; }
      var d0 = nutDau(L); if (!d0) return; e.preventDefault(); sang(d0.el); if (chinh.length === 1) d0.el.click(); return;
    }
    e.preventDefault();
    if (!c) { var d = nutDau(L) || L[0]; sang(d.el); return; }
    var t = timTheoHuong(L, c, h);
    if (t) sang(t.el); else if (h === "U" || h === "D") cuon(h);
  }

  // Tự làm sáng nút chính khi mở màn mới (chỉ trên TV), để bé thấy ngay đang chọn gì
  var hen = 0, chuot = 0;
  function tuSang() { hen = 0; if (document.hidden || Date.now() - chuot < 4000) return; var a = document.activeElement; if (a && !phu(a)) { var r = a.getBoundingClientRect(); if (a.tagName === "IFRAME" || r.width && trong(r) && loRa(a, r)) return; } if (window.TV_KHONG_TU_SANG) return; var L = danhSach(), d = nutDau(L); if (d) try { d.el.focus({ preventScroll: true }); } catch (e) {} }
  function henSang() { if (!hen) hen = setTimeout(tuSang, 450); }
  function batDau() {
    window.addEventListener("keydown", phim); window.__phimHop = phim;
    if (window.CHE_DO_TV) { window.addEventListener("mousemove", function () { chuot = Date.now(); }, { passive: true }); new MutationObserver(henSang).observe(document.body, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden", "open", "disabled"] }); henSang(); }
  }
  if (document.readyState === "complete") setTimeout(batDau, 0); else window.addEventListener("load", function () { setTimeout(batDau, 0); });
})();
