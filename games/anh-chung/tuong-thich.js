/* Tương thích TV đời cũ (24/12/2026)
   TV LG webOS 5 = Chrome 68, webOS 6 = Chrome 79, webOS 22 = Chrome 87: chưa hiểu inset, clamp(), min(), max(), gap trong flex,
   aspect-ratio, :focus-visible... nên khung hình vỡ, chữ dính nhau. Tệp này tự dịch CSS mới sang cách viết cũ, CHỈ chạy khi trình duyệt thiếu.
   Phải là thẻ <script> ĐẦU TIÊN trong <head> của mọi trang. Trình duyệt mới: thoát ngay, không tốn gì. */
(function () {
  "use strict";
  if (window.__tuongThich) return; window.__tuongThich = { dich: false };

  // ---------- 0. Khung TV: app TV chạy màn 1920x1080 nên chữ bé tí và phải vẽ gấp 2,25 lần điểm ảnh ----------
  // Trang ngoài cùng chỉ giữ một khung 1280x720 phóng vừa màn hình, game chạy trong khung đó: chữ to gấp rưỡi, chip TV nhẹ hẳn.
  // Tắt thử: thêm ?khung=0. Trang có phim (sách truyện, kỹ năng) chạy ngoài khung vì phim trên TV dùng mặt phẳng riêng của phần cứng.
  (function () {
    var laTV = /Web0S|webOS|SmartTV|SMART-TV|Tizen|NetCast|BRAVIA|HbbTV|Android TV/i.test(navigator.userAgent || "") || /[?&]tv=1(&|$)/.test(location.search);
    var coPhim = /\/games\/(sach-truyen|ky-nang)\//.test(location.pathname), trong = window.parent !== window;
    if (trong) {
      try { if (!parent.__khungTV) return; parent.__khungTV.ok = true; if (coPhim) { parent.location.href = location.href; window.stop(); return; } window.TRONG_KHUNG_TV = true;
        document.addEventListener("DOMContentLoaded", function () { parent.document.title = document.title; }); } catch (e) {}
      return;
    }
    var tat = false; try { if (/[?&]khung=0/.test(location.search)) sessionStorage.setItem("khungTV", "0"); tat = sessionStorage.getItem("khungTV") === "0"; } catch (e) {}
    if (!laTV || tat || coPhim || window.innerWidth < 1500 || window.innerWidth < window.innerHeight * 1.5) return;
    window.__khungTV = { ok: false }; window.__tuongThich.khung = true;
    try { window.stop(); } catch (e) {}
    var h = document.documentElement; h.innerHTML = '<head><meta charset="utf-8"><title>Góc Trò Chơi Lucie &amp; Lucas</title></head><body></body>';
    h.style.cssText = "margin:0;height:100%;overflow:hidden;background:#1b1140"; document.body.style.cssText = "margin:0;overflow:hidden;background:#1b1140";
    var k = document.createElement("iframe"); k.setAttribute("allow", "autoplay; fullscreen; gamepad"); k.setAttribute("allowfullscreen", ""); k.src = location.href;
    function co() { var t = Math.min(innerWidth / 1280, innerHeight / 720); k.style.cssText = "position:absolute;left:0;top:0;width:" + Math.round(innerWidth / t) + "px;height:" + Math.round(innerHeight / t) + "px;border:0;transform-origin:0 0;transform:scale(" + t + ")"; }
    co(); window.addEventListener("resize", co); document.body.appendChild(k);
    function tam() { try { k.focus(); k.contentWindow.focus(); } catch (e) {} }
    k.addEventListener("load", tam); window.addEventListener("focus", tam); document.addEventListener("visibilitychange", function () { if (!document.hidden) setTimeout(tam, 60); });
    // phím bấm lỡ rơi vào trang ngoài: chuyển vào khung
    ["keydown", "keyup"].forEach(function (loai) { window.addEventListener(loai, function (e) { tam(); try { var d = k.contentDocument, n = new k.contentWindow.KeyboardEvent(loai, { key: e.key, code: e.code, bubbles: true, cancelable: true }); Object.defineProperty(n, "keyCode", { get: function () { return e.keyCode; } }); Object.defineProperty(n, "which", { get: function () { return e.keyCode; } }); (d.activeElement || d.body).dispatchEvent(n); if (n.defaultPrevented) e.preventDefault(); } catch (x) {} }); });
    // khung không lên được sau 15 giây: quay lại cách cũ
    setTimeout(function () { if (!window.__khungTV.ok) { try { sessionStorage.setItem("khungTV", "0"); } catch (e) {} location.reload(); } }, 15000);
  })();
  if (window.__tuongThich.khung) return;

  // ---------- 0z. Hộp thoại dùng chung đang mở thì phím KHÔNG lọt xuống game bên dưới (từng trả lời nhầm câu bị che) ----------
  // Đăng ký ở đây vì đây là tệp chạy đầu tiên: bắt phím trước mọi game. Điều khiển hộp do dieu-khien-tv.js lo (window.__phimHop).
  var HOP_CHUNG = "#ll-jukebox-pop,[id^='ll-pop-'],[id^='ll-modal-']:not(#ll-modal-thap):not(#ll-modal-dautruong)";
  ["keydown", "keyup", "keypress"].forEach(function (loai) {
    window.addEventListener(loai, function (e) {
      if (!window.__phimHop) return; var h = document.querySelectorAll(HOP_CHUNG), mo = null;
      for (var i = 0; i < h.length; i++) { var r = h[i].getBoundingClientRect(); if (r.width > innerWidth * 0.9 && r.height > innerHeight * 0.9 && getComputedStyle(h[i]).visibility !== "hidden") mo = h[i]; }
      if (!mo) return; var g = document.elementFromPoint(innerWidth / 2, innerHeight / 2); if (!g || !mo.contains(g)) return;
      e.stopImmediatePropagation(); if (loai === "keydown") window.__phimHop(e);
    }, true);
  });

  // ---------- 0a. Chống màn hình đen ở game 3D (01/01/2027) ----------
  // TV LG ít bộ nhớ hình: đang chơi có thể bị hệ thống thu mất phần vẽ 3D ("webglcontextlost"), chữ vẫn chạy mà hình đen kịt.
  // Chờ hình tự về 2,5 giây; không về thì gọi window.__matHinh3D (game có bản 2D dự phòng) hoặc mở lại trang; đen 3 lần thì game nào có bản 2D sẽ chơi bản 2D.
  (function () {
    var ten = (/\/games\/([^\/]+)/.exec(location.pathname) || [])[1]; if (!ten) return;
    var KHOA = "matHinh_" + ten, dang = false, henMo = null;
    function doc() { try { return JSON.parse(sessionStorage.getItem(KHOA) || "[]").filter(function (t) { return Date.now() - t < 900000; }); } catch (e) { return []; } }
    var CO_2D = /^(dua-xe|tho-mo-nhi|hoi-lang-ca-dao|duoi-hinh-bat-chu)$/.test(ten);   // các game chơi được khi không có 3D
    window.__CO_2D = CO_2D;
    if (CO_2D && doc().length >= 3) {
      var goc = HTMLCanvasElement.prototype.getContext;
      HTMLCanvasElement.prototype.getContext = function (loai) { return /webgl/.test(loai) ? null : goc.apply(this, arguments); };
    }
    function bao(hien) {
      var b = document.getElementById("baoMatHinh");
      if (!hien) { if (b) b.parentNode.removeChild(b); return; }
      if (b || !document.body) return;
      b = document.createElement("div"); b.id = "baoMatHinh"; b.textContent = "Đợi một chút nhé, mình đang vẽ lại hình...";
      b.style.cssText = "position:fixed;left:50%;top:42%;transform:translate(-50%,-50%);z-index:2147483600;background:#fff7d6;color:#7c2d12;font:800 26px/1.3 'Baloo 2',system-ui,sans-serif;padding:16px 28px;border-radius:22px;border:4px solid #ffb703;text-align:center";
      document.body.appendChild(b);
    }
    function mat(cv) {
      if (dang || cv && cv.__boQua3D) return; dang = true;
      var ds = doc(); ds.push(Date.now()); try { sessionStorage.setItem(KHOA, JSON.stringify(ds)); } catch (e) {}
      try { var o = JSON.parse(localStorage.getItem("tvDo") || "{}"); o.matHinh = o.matHinh || {}; o.matHinh[ten] = (o.matHinh[ten] || 0) + 1; localStorage.setItem("tvDo", JSON.stringify(o));
        localStorage.setItem("cheDoTV_tiLe", String(Math.max(0.4, (Number(localStorage.getItem("cheDoTV_tiLe")) || 0.6) - 0.1))); } catch (e) {}
      bao(true);
      henMo = setTimeout(function () {
        if (typeof window.__matHinh3D === "function") { try { window.__matHinh3D(); bao(false); return; } catch (e) {} }
        if (ds.length > 4) { var b = document.getElementById("baoMatHinh"); if (b) b.textContent = "TV đang hết bộ nhớ hình. Nhờ bố mẹ tắt hẳn TV rồi bật lại nhé!"; return; }   // đừng mở lại mãi
        location.reload();
      }, 2500);
    }
    function coLai() { clearTimeout(henMo); dang = false; setTimeout(function () { bao(false); }, 300); }
    window.__baoMat3D = mat; window.__baoCo3D = coLai;   // khung vẽ ẩn của che-do-tv.js không nằm trong trang nên báo thẳng
    // sự kiện này không nổi bọt nhưng bắt được ở pha "capture": một chỗ lo cho mọi game
    window.addEventListener("webglcontextlost", function (e) { e.preventDefault(); mat(e.target); }, true);
    window.addEventListener("webglcontextrestored", function (e) { if (e.target && e.target.__boQua3D) return; coLai(); }, true);
    // có TV không báo sự kiện: tự hỏi lại mỗi 2 giây
    setInterval(function () { try { var r = window.__tv3d && window.__tv3d.r; if (r && !dang && !document.hidden && r.getContext().isContextLost()) mat(r.domElement); } catch (e) {} }, 2000);
  })();

  // ---------- 0b. iPhone / iPad / điện thoại ----------
  (function () {
    var ua = navigator.userAgent || "", IOS = /iPhone|iPad|iPod/.test(ua) || (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1);
    var cham = IOS || /Android.*Mobile/.test(ua); if (!cham) return;
    var H = document.documentElement; H.classList.add("dien-thoai"); if (IOS) H.classList.add("ios");
    // gạt nút im lặng trên iPhone vẫn nghe được nhạc và tiếng động (Safari 17+)
    try { if (navigator.audioSession) navigator.audioSession.type = "playback"; } catch (e) {}
    var st = document.createElement("style");
    st.textContent = "html{-webkit-text-size-adjust:100%;text-size-adjust:100%}button,a,[role=button],canvas{touch-action:manipulation;-webkit-tap-highlight-color:transparent}button,canvas,img{-webkit-touch-callout:none;-webkit-user-select:none;user-select:none}";
    (document.head || H).appendChild(st);
    // Điện thoại nằm ngang chỉ cao khoảng 340 điểm: thu nhỏ cả trang cho đủ chỗ, thay vì phải cuộn giữa lúc chơi
    var ngan = Math.min(screen.width, screen.height), dai = Math.max(screen.width, screen.height), goc = null;
    if (ngan > 500 || window.parent !== window) return;
    function ngang() { return window.matchMedia ? matchMedia("(orientation:landscape)").matches : Math.abs(window.orientation || 0) === 90; }
    function dat() {
      var m = document.querySelector('meta[name="viewport"]'); if (!m) return;
      if (goc === null) goc = m.getAttribute("content") || "width=device-width,initial-scale=1";
      var fit = /viewport-fit=cover/.test(goc) ? ",viewport-fit=cover" : "";
      var moi = ngang() ? "width=" + Math.round(dai * 440 / Math.max(300, ngan - 50)) + fit : goc;
      if (m.getAttribute("content") !== moi) m.setAttribute("content", moi);
    }
    var ob = window.MutationObserver && new MutationObserver(function () { if (goc === null) dat(); else ob.disconnect(); });
    if (ob) ob.observe(H, { childList: true, subtree: true });
    document.addEventListener("DOMContentLoaded", dat);
    window.addEventListener("orientationchange", function () { dat(); setTimeout(dat, 250); });
    if (window.matchMedia) { var mq = matchMedia("(orientation:landscape)"); if (mq.addListener) mq.addListener(dat); }
  })();

  // ---------- 1. Hàm JavaScript còn thiếu ----------
  if (!Object.fromEntries) Object.fromEntries = function (ds) { var o = {}; Array.from(ds).forEach(function (x) { o[x[0]] = x[1]; }); return o; };
  function them(P, ten, ham) { if (!P[ten]) Object.defineProperty(P, ten, { value: ham, configurable: true, writable: true }); }
  them(Array.prototype, "flat", function (n) { n = n === undefined ? 1 : n; var ra = []; this.forEach(function (x) { if (Array.isArray(x) && n > 0) ra.push.apply(ra, x.flat(n - 1)); else ra.push(x); }); return ra; });
  them(Array.prototype, "flatMap", function (f, t) { return this.map(f, t).flat(); });
  them(Array.prototype, "at", function (i) { i = Math.trunc(i) || 0; return this[i < 0 ? this.length + i : i]; });
  them(String.prototype, "at", function (i) { i = Math.trunc(i) || 0; return this[i < 0 ? this.length + i : i]; });
  them(String.prototype, "replaceAll", function (a, b) { return a instanceof RegExp ? this.replace(a, b) : typeof b === "function" ? this.split(a).reduce(function (x, y) { return x + b(a) + y; }) : this.split(a).join(b); });
  them(String.prototype, "matchAll", function (re) { var ds = [], m, r = new RegExp(re.source, re.flags); while ((m = r.exec(this))) { ds.push(m); if (m[0] === "") r.lastIndex++; } return ds[Symbol.iterator](); });
  if (!Promise.allSettled) Promise.allSettled = function (ds) { return Promise.all(Array.from(ds).map(function (p) { return Promise.resolve(p).then(function (v) { return { status: "fulfilled", value: v }; }, function (e) { return { status: "rejected", reason: e }; }); })); };
  if (!window.globalThis) window.globalThis = window;
  if (!window.queueMicrotask) window.queueMicrotask = function (f) { Promise.resolve().then(f); };
  if (!window.structuredClone) window.structuredClone = function (o) { return JSON.parse(JSON.stringify(o)); };
  them(Element.prototype, "replaceChildren", function () { while (this.firstChild) this.removeChild(this.firstChild); this.append.apply(this, arguments); });
  if (window.CanvasRenderingContext2D) them(CanvasRenderingContext2D.prototype, "roundRect", function (x, y, w, h, r) {
    r = Array.isArray(r) ? r[0] : r; r = Math.max(0, Math.min(+r || 0, Math.abs(w) / 2, Math.abs(h) / 2));
    this.moveTo(x + r, y); this.arcTo(x + w, y, x + w, y + h, r); this.arcTo(x + w, y + h, x, y + h, r); this.arcTo(x, y + h, x, y, r); this.arcTo(x, y, x + w, y, r); this.closePath();
  });

  // ---------- 2. Trình duyệt thiếu gì về CSS ----------
  function co(t, v) { return !!(window.CSS && CSS.supports && CSS.supports(t, v)); }
  var thieu = { inset: !co("inset", "0px"), ham: !co("width", "clamp(1px,2px,3px)") || !co("width", "min(1px,2px)"), tiLe: !co("aspect-ratio", "1 / 1"), mat: false, where: false, gap: false };
  try { document.createDocumentFragment().querySelector(":focus-visible"); } catch (e) { thieu.mat = true; }
  try { document.createDocumentFragment().querySelector(":where(a)"); } catch (e) { thieu.where = true; }
  // gap trong flex không hỏi bằng CSS.supports được, phải dựng thử rồi đo
  (function () {
    var h = document.createElement("div"); h.style.cssText = "display:flex;flex-direction:column;row-gap:1px;position:absolute;visibility:hidden"; h.appendChild(document.createElement("div")); h.appendChild(document.createElement("div"));
    document.documentElement.appendChild(h); thieu.gap = h.scrollHeight !== 1; document.documentElement.removeChild(h);
  })();
  if (/[?&]thucu=1/.test(location.search)) thieu.gap = thieu.inset = thieu.ham = thieu.tiLe = thieu.mat = true;
  if (!thieu.inset && !thieu.ham && !thieu.tiLe && !thieu.mat && !thieu.where && !thieu.gap) return;
  window.__tuongThich = { dich: true, thieu: thieu };

  // ---------- 3. Tính clamp() / min() / max() ra số ngay theo cỡ màn hình ----------
  var DV = { px: function () { return 1; }, vw: function () { return innerWidth / 100; }, vh: function () { return innerHeight / 100; }, dvh: function () { return innerHeight / 100; }, svh: function () { return innerHeight / 100; }, lvh: function () { return innerHeight / 100; }, dvw: function () { return innerWidth / 100; },
    vmin: function () { return Math.min(innerWidth, innerHeight) / 100; }, vmax: function () { return Math.max(innerWidth, innerHeight) / 100; }, rem: function () { return parseFloat(getComputedStyle(document.documentElement).fontSize) || 16; } };
  function tachPhay(s) { var ds = [], sau = 0, d = ""; for (var i = 0; i < s.length; i++) { var c = s[i]; if (c === "(") sau++; if (c === ")") sau--; if (c === "," && !sau) { ds.push(d); d = ""; } else d += c; } ds.push(d); return ds.map(function (x) { return x.trim(); }); }
  function tinh(s) {                       // -> {n: số px} hoặc null khi có %, em, var()...
    var i = 0; s = s.trim();
    function bo() { while (/\s/.test(s[i] || "")) i++; }
    function nhan() { bo(); var m;
      if ((m = /^(calc|min|max|clamp)?\(/i.exec(s.slice(i)))) { var k = i + m[0].length, sau = 1, j = k; while (j < s.length && sau) { if (s[j] === "(") sau++; if (s[j] === ")") sau--; j++; } var trong = s.slice(k, j - 1); i = j; var t = (m[1] || "calc").toLowerCase(); if (t === "calc") return tinh(trong); var v = tachPhay(trong).map(tinh); if (v.some(function (x) { return x === null; })) return null; return t === "min" ? Math.min.apply(0, v) : t === "max" ? Math.max.apply(0, v) : Math.max(v[0], Math.min(v[1], v[2])); }
      if ((m = /^[+-]?(\d*\.)?\d+([a-z%]*)/i.exec(s.slice(i)))) { i += m[0].length; var u = (m[2] || "").toLowerCase(), so = parseFloat(m[0]); if (!u) return so; return DV[u] ? so * DV[u]() : null; }
      return null; }
    function tich() { var a = nhan(); for (;;) { bo(); if (a === null) return null; if (s[i] === "*") { i++; var b = nhan(); if (b === null) return null; a *= b; } else if (s[i] === "/") { i++; var c = nhan(); if (!c) return null; a /= c; } else return a; } }
    var r = tich(); for (;;) { bo(); if (r === null) return null; if (s[i] === "+" || s[i] === "-") { var d = s[i++]; var b = tich(); if (b === null) return null; r = d === "+" ? r + b : r - b; } else break; }
    return i >= s.length ? r : null;
  }
  function doiHam(gt, ten) {               // thay từng clamp/min/max trong một giá trị; trả {gt, them}
    var them = "", dem = 0, m;
    while ((m = /(^|[\s,(+*\/-])(clamp|min|max)\(/i.exec(gt)) && dem++ < 20) {
      var d = m.index + m[1].length, k = d + m[2].length + 1, sau = 1, j = k; while (j < gt.length && sau) { if (gt[j] === "(") sau++; if (gt[j] === ")") sau--; j++; }
      var ds = tachPhay(gt.slice(k, j - 1)), v = tinh(gt.slice(d, j)), loai = m[2].toLowerCase(), ra;
      if (v !== null) ra = Math.round(v * 100) / 100 + "px";
      else {                               // có % hoặc em: giữ vế co giãn, vế cố định đưa sang max-/min-
        var dong = [], cung = []; ds.forEach(function (x) { var t = tinh(x); if (t === null) dong.push(x); else cung.push(t); });
        if (/grid-template/.test(ten) && cung.length) { gt = gt.slice(0, d) + (loai === "max" ? Math.max : Math.min).apply(0, cung) + "px" + gt.slice(j); continue; }   // minmax(min(240px,100%),1fr) -> 240px
        ra = dong[0] || ds[0]; if (/^calc|^[\d.]/.test(ra) === false && /[+*\/]/.test(ra)) ra = "calc(" + ra + ")";
        if (gt.trim() === gt.slice(d, j) && /^(width|height)$/.test(ten) && cung.length) {
          if (loai === "min") them += ";max-" + ten + ":" + Math.min.apply(0, cung) + "px";
          else if (loai === "max") them += ";min-" + ten + ":" + Math.max.apply(0, cung) + "px";
          else them += ";min-" + ten + ":" + Math.min.apply(0, cung) + "px;max-" + ten + ":" + Math.max.apply(0, cung) + "px";
        }
      }
      gt = gt.slice(0, d) + ra + gt.slice(j);
    }
    return { gt: gt, them: them };
  }
  function bon(v) { v = tachTrang(v); return [v[0], v[1] || v[0], v[2] || v[0], v[3] || v[1] || v[0]]; }
  function tachTrang(v) { var ds = [], sau = 0, d = ""; v = v.trim(); for (var i = 0; i < v.length; i++) { var c = v[i]; if (c === "(") sau++; if (c === ")") sau--; if (/\s/.test(c) && !sau) { if (d) ds.push(d); d = ""; } else d += c; } if (d) ds.push(d); return ds; }
  function dichKhai(txt) {                 // một chuỗi khai báo "a:b;c:d"
    if (thieu.inset) txt = txt.replace(/(^|[;{\s])inset\s*:\s*([^;}!]+)(!important)?/gi, function (_, t, v, q) { var b = bon(v); q = q || ""; return t + "top:" + b[0] + q + ";right:" + b[1] + q + ";bottom:" + b[2] + q + ";left:" + b[3] + q; });
    if (thieu.ham && /(clamp|min|max)\(/i.test(txt)) txt = txt.replace(/(^|[;{\s])([\w-]+)\s*:\s*([^;{}]*\b(?:clamp|min|max)\([^;{}]*)/gi, function (g, t, ten, v) { if (/grid-template/.test(ten) && /minmax/.test(v) && !/(^|[^x])(clamp|min|max)\(/.test(v.replace(/minmax/g, ""))) return g; var q = /!important/.test(v) ? "!important" : ""; var r = doiHam(v.replace("!important", "").trim(), ten.toLowerCase()); return t + ten + ":" + r.gt + q + r.them; });
    if (thieu.tiLe) txt = txt.replace(/(^|[;{\s])aspect-ratio\s*:\s*([^;}]+)/gi, function (_, t, v) { return t + "--ti-le:" + v.replace("!important", "") + ";aspect-ratio:" + v; });
    if (thieu.ham) txt = txt.replace(/([\d.]+)(dvh|svh|lvh)\b/g, "$1vh").replace(/([\d.]+)(dvw|svw|lvw)\b/g, "$1vw");
    return txt;
  }
  function dichCSS(css) { if (thieu.mat) css = css.replace(/:focus-visible/g, ":focus"); if (thieu.where) css = css.replace(/:where\(([^(),]*)\)/g, "$1").replace(/:is\(/g, ":-webkit-any("); return dichKhai(css); }
  var CAN = /inset\s*:|clamp\(|\bmin\(|\bmax\(|aspect-ratio|:focus-visible|:where\(|:is\(|[dsl]v[hw]\b/;

  // ---------- 4. Dịch thẻ <style>, tệp .css của trang, và style viết thẳng trong thẻ ----------
  function dichThe(st) { if (st.__tt === st.textContent) return; var c = st.textContent; if (CAN.test(c)) { var m = dichCSS(c); if (m !== c) st.textContent = m; } st.__tt = st.textContent; quetLuat = true; }
  function dichTep(lk) {
    if (lk.__tt || lk.rel !== "stylesheet" || !lk.href || lk.href.indexOf(location.origin) !== 0) return; lk.__tt = 1;
    var x = new XMLHttpRequest(); x.open("GET", lk.href); x.onload = function () { if (x.status !== 200 || !CAN.test(x.responseText)) { quetLuat = true; hen(); return; } var g = lk.href.replace(/[^\/]*$/, ""), st = document.createElement("style"); st.textContent = x.responseText.replace(/url\((['"]?)(?!data:|https?:|\/)/g, "url($1" + g); if (lk.parentNode) lk.parentNode.insertBefore(st, lk.nextSibling); dichThe(st); hen(); }; x.send();
  }
  var P = CSSStyleDeclaration.prototype, goc = Object.getOwnPropertyDescriptor(P, "cssText");
  if (goc && goc.set) Object.defineProperty(P, "cssText", { configurable: true, enumerable: true, get: goc.get, set: function (v) { goc.set.call(this, dichKhai(String(v))); } });
  if (thieu.inset && !("inset" in P)) Object.defineProperty(P, "inset", { configurable: true, get: function () { return this.top; }, set: function (v) { var b = bon(String(v)); this.top = b[0]; this.right = b[1]; this.bottom = b[2]; this.left = b[3]; } });
  var datThuoc = Element.prototype.setAttribute; Element.prototype.setAttribute = function (t, v) { return datThuoc.call(this, t, t === "style" ? dichKhai(String(v)) : v); };
  function dichTrong(el) { var a = el.getAttribute("style"); if (a && el.__ts !== a && CAN.test(a)) { var m = dichKhai(a); if (m !== a) datThuoc.call(el, "style", m); el.__ts = m; } }

  // ---------- 5. Khoảng cách gap trong flex -> margin cho các con; aspect-ratio -> tính chiều cao ----------
  var quetLuat = true, chonGap = "", chonTiLe = "", daCo = {}, bang = null, mauGap = [];
  function docLuat() {
    quetLuat = false; var g = {}, t = {};
    function di(ds) { for (var i = 0; i < ds.length; i++) { var r = ds[i]; if (r.style && r.selectorText) { var s = r.selectorText; if (s.indexOf("::") < 0) { if (r.style.rowGap || r.style.columnGap || r.style.gridRowGap || r.style.gridColumnGap) g[s] = 1; if (r.style.getPropertyValue("--ti-le")) t[s] = 1; } } if (r.cssRules) di(r.cssRules); } }
    for (var k = 0; k < document.styleSheets.length; k++) { try { di(document.styleSheets[k].cssRules || []); } catch (e) {} }
    g['[style*="gap"]'] = 1; t['[style*="--ti-le"]'] = 1; chonGap = Object.keys(g).join(","); chonTiLe = Object.keys(t).join(",");
  }
  function coChuRoi(el) { for (var n = el.firstChild; n; n = n.nextSibling) if (n.nodeType === 3 && n.data.trim()) return !!el.firstElementChild; return false; }   // chữ nằm trần cạnh biểu tượng
  function so(v) { return parseFloat(v) || 0; }
  function lamGap() {
    if (!thieu.gap || !chonGap) return; var ds; try { ds = document.querySelectorAll(chonGap); } catch (e) { return; }
    var viec = [];
    for (var i = 0; i < ds.length; i++) { var el = ds[i], s = getComputedStyle(el), ma = ""; if (s.display === "none") continue;
      if (s.display === "flex" || s.display === "inline-flex") { var rg = so(s.rowGap || s.gridRowGap), cg = so(s.columnGap || s.gridColumnGap), cot = s.flexDirection.indexOf("column") === 0, nguoc = s.flexDirection.indexOf("reverse") > 0, xuong = s.flexWrap !== "nowrap"; if (rg || cg) ma = (xuong ? "w" : cot ? "c" : cg && coChuRoi(el) ? "t" : "r") + (nguoc ? "n" : "") + "-" + Math.round(rg * 10) + "-" + Math.round(cg * 10); }
      if ((el.getAttribute("data-kc") || "") !== ma) viec.push([el, ma]); }
    if (!viec.length) return false;
    viec.forEach(function (v) { if (v[1]) datThuoc.call(v[0], "data-kc", v[1]); else v[0].removeAttribute("data-kc");
      if (v[1] && !daCo[v[1]]) { daCo[v[1]] = 1; var p = v[1].split("-"), r = p[1] / 10, c = p[2] / 10, k = '[data-kc="' + v[1] + '"]>', n = p[0].indexOf("n") > 0;
        if (!bang) { bang = document.createElement("style"); bang.id = "tuong-thich-gap"; bang.__tt = ""; (document.head || document.documentElement).insertBefore(bang, (document.head || document.documentElement).firstChild); }
        bang.appendChild(document.createTextNode(p[0][0] === "t" ? k + "*{margin-left:" + c * 0.6 + "px;margin-right:" + c * 0.8 + "px}\n" : p[0][0] === "w" ? k + "*{margin:" + r / 2 + "px " + c / 2 + "px}\n" : k + "*+*{margin-" + (p[0][0] === "c" ? (n ? "bottom" : "top") + ":" + r : (n ? "right" : "left") + ":" + c) + "px}\n")); bang.__tt = bang.textContent; } });
    return true;
  }
  function lamTiLe() {
    if (!thieu.tiLe || !chonTiLe) return; var ds; try { ds = document.querySelectorAll(chonTiLe); } catch (e) { return; }
    for (var i = 0; i < ds.length; i++) { var el = ds[i], s = getComputedStyle(el); if (s.display === "none") continue; var p = (s.getPropertyValue("--ti-le") || "").replace("auto", "").split("/"), t = parseFloat(p[0]) / (parseFloat(p[1]) || 1); if (!t) continue;
      if (el.style.height && !el.__tl) continue; var w = el.offsetWidth; if (!w || el.__tl === w) continue; el.style.height = Math.round(w / t) + "px"; el.__tl = w; }
  }
  var cho = 0;
  var lang = 0, D = window.__tuongThich; D.lan = 0; D.ms = 0;
  function quet() { var t0 = performance.now(); cho = 0; if (quetLuat) docLuat(); var doi = lamGap(); lamTiLe(); lang = doi ? 0 : Math.min(6, lang + 1); D.lan++; D.ms += performance.now() - t0; }
  function hen() { if (!cho) cho = setTimeout(quet, 60 + lang * 60); }     // giao diện đứng yên thì quét thưa dần, đỡ tốn chip TV
  function xem(n) { if (n.nodeType !== 1) { if (n.parentNode && n.parentNode.nodeName === "STYLE") dichThe(n.parentNode); return; }
    if (n.nodeName === "STYLE") dichThe(n); else if (n.nodeName === "LINK") dichTep(n); else { if (n.hasAttribute("style")) dichTrong(n); if (n.firstElementChild) { var ds = n.querySelectorAll('style,link,[style*="inset"],[style*="clamp("],[style*="min("],[style*="max("],[style*="aspect-ratio"]'); for (var i = 0; i < ds.length; i++) xem1(ds[i]); } } }
  function xem1(e) { if (e.nodeName === "STYLE") dichThe(e); else if (e.nodeName === "LINK") dichTep(e); else dichTrong(e); }
  var lanGap = 0;
  new MutationObserver(function (ds) { var can = false, man = false; for (var i = 0; i < ds.length; i++) { var d = ds[i]; if (d.type === "childList") { if (d.target.nodeName === "STYLE" && d.target !== bang) dichThe(d.target); for (var k = 0; k < d.addedNodes.length; k++) if (d.addedNodes[k] !== bang) xem(d.addedNodes[k]); if (d.addedNodes.length) { can = true; for (var m = 0; m < d.addedNodes.length; m++) if (d.addedNodes[m].firstElementChild) man = true; } } else can = true; }
    // màn mới dựng xong: tính khoảng cách NGAY trước khi vẽ, không thì nút dính vào nhau rồi mới giãn ra
    if (man && performance.now() - lanGap > 120) { lanGap = performance.now(); if (cho) { clearTimeout(cho); cho = 0; } lang = 0; quet(); } else if (can) hen(); })
    .observe(document.documentElement, { childList: true, subtree: true, attributes: true, attributeFilter: ["class", "hidden", "open"] });
  document.addEventListener("DOMContentLoaded", quet); window.addEventListener("load", function () { quetLuat = true; quet(); });
  window.addEventListener("resize", function () { var ds = document.querySelectorAll("*"); for (var i = 0; i < ds.length; i++) if (ds[i].__tl) ds[i].__tl = -1; hen(); });
})();
