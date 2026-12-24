/* Đổi icon (emoji) thành ảnh thật cho mọi game của Lucie & Lucas.
   - Ảnh lấy ở games/anh-chung/anh/e-<mã>.webp (máy chủ GitHub tải sẵn, xem anh-nguon.json).
   - Vẫn giữ emoji gốc ẩn trong chữ, nên code chấm điểm dựa vào chữ của game cũ không bị ảnh hưởng.
   - Ảnh hỏng thì tự quay về emoji. Phần tử có thuộc tính data-giu-icon thì giữ nguyên. */
(function () {
  if (window.__anhThat) return; window.__anhThat = true;
  var me = document.currentScript, BASE = me ? me.src.replace(/anh-that\.js.*$/, "") : "/games/anh-chung/";
  var RE = /(?:[\u{1F1E6}-\u{1F1FF}]{2})|(?:[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{2B50}\u{2B06}\u{2194}-\u{21AA}\u{231A}-\u{23FF}]️?(?:‍[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}]️?)*)/gu;
  var SKIP = { SCRIPT: 1, STYLE: 1, TEXTAREA: 1, INPUT: 1, OPTION: 1, SELECT: 1, TITLE: 1, CANVAS: 1, NOSCRIPT: 1 };
  // Icon chưa có ảnh thật: dùng hình 3D để sẵn trong kho (hinh3d/, Fluent Emoji, MIT). TV đời cũ thiếu phông emoji nên sẽ hiện ô vuông đen nếu để nguyên.
  var BA = {}; "1f305 1f30c 1f310 1f31e 1f329 1f331 1f336 1f337 1f339 1f33a 1f33e 1f340 1f342 1f343 1f345 1f346 1f350 1f352 1f356 1f357 1f35c 1f361 1f368 1f372 1f373 1f379 1f37d 1f384 1f393 1f396 1f3a4 1f3a9 1f3aa 1f3ad 1f3b6 1f3bb 1f3bc 1f3be 1f3c0 1f3c2 1f3d3 1f3d6 1f3d7 1f3d8 1f3d9 1f3db 1f3e2 1f3ea 1f3ed 1f3ef 1f3f3 1f3f8 1f405 1f42e 1f433 1f43e 1f446 1f447 1f44e 1f450 1f453 1f460 1f468-200d-1f33e 1f468-200d-1f373 1f468-200d-1f469-200d-1f467-200d-1f466 1f468-200d-1f680 1f468-200d-2708 1f469-200d-2695 1f469-200d-2708 1f46e 1f477 1f48a 1f490 1f492 1f4ac 1f4b0 1f4bb 1f4c9 1f4cb 1f4ce 1f4d0 1f4dc 1f4e3 1f4ee 1f4f0 1f4f1 1f4f7 1f501 1f504 1f507 1f508 1f50a 1f513 1f515 1f51f 1f522 1f524 1f526 1f527 1f52c 1f52d 1f534 1f535 1f53a 1f577 1f58c 1f590 1f5a4 1f5d1 1f5dd 1f5fd 1f600 1f60a 1f634 1f647 1f64f 1f681 1f687 1f69c 1f6a0 1f6a4 1f6aa 1f6ae 1f6b0 1f6b4 1f6b6 1f6cb 1f6cf 1f6d2 1f6d6 1f6e1 1f6e3 1f6e4 1f6f5 1f6f7 1f7e0 1f7e1 1f7e2 1f7e3 1f7e4 1f7e5 1f7e6 1f7e8 1f7e9 1f912 1f915 1f922 1f927 1f932 1f938 1f944 1f94b 1f952 1f954 1f95f 1f963 1f966 1f96c 1f96e 1f990 1f995 1f996 1f99e 1f9a9 1f9c4 1f9c5 1f9d1-200d-1f3eb 1f9d1-200d-2695 1f9d2 1f9d9-200d-2640 1f9e0 1f9e3 1f9e9 1f9ea 1f9ee 1f9ef 1f9f2 1f9f3 1f9f5 1f9f6 1f9fa 1f9fc 1f9fe 1fa73 1fa7a 1fa80 1fa96 1fa9e 1fa9f 1faa2 1fab2 1fab4 1fab6 1faba 1fac1 1facf 1fad9 23f3 2602 260e 265f 267b 26aa 2705 274c 2795 2796 2b06".split(" ").forEach(function (c) { BA[c] = 1; });
  var HAVE = null, pending = new Set(), queued = false;
  var code = function (e) { return Array.from(e).filter(function (c) { return c !== "️"; }).map(function (c) { return c.codePointAt(0).toString(16); }).join("-"); };

  var css = document.createElement("style");
  css.textContent = ".anh-icon{display:inline-block;position:relative;width:1.18em;height:1.18em;vertical-align:-0.22em;line-height:1}" +
    ".anh-icon img{width:100%;height:100%;object-fit:cover;border-radius:50%;display:block;border:.08em solid #fff;box-shadow:0 .06em .2em rgba(80,40,120,.35);background:#fff;box-sizing:border-box}" +
    ".anh-icon.ba3d img{border:0;border-radius:0;background:none;box-shadow:none;object-fit:contain}" +
    ".anh-icon.to img{border-width:.06em;animation:anhNhun 3.2s ease-in-out infinite}" +
    ".anh-icon.to:hover img{animation:anhLac .6s ease-in-out}" +
    "@keyframes anhNhun{0%,100%{transform:translateY(0) rotate(-2deg)}50%{transform:translateY(-6%) rotate(3deg)}}" +
    "@keyframes anhLac{0%,100%{transform:rotate(0)}25%{transform:rotate(-10deg) scale(1.08)}75%{transform:rotate(10deg) scale(1.08)}}" +
    ".anh-icon .anh-goc{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}";
  document.head.appendChild(css);

  function skip(el) {
    for (var n = el; n && n !== document.body; n = n.parentNode) {
      if (n.nodeType !== 1) continue;
      if (SKIP[n.nodeName] || n.namespaceURI === "http://www.w3.org/2000/svg" || n.isContentEditable) return true;
      if (n.hasAttribute("data-giu-icon") || n.classList.contains("anh-icon")) return true;
    }
    return false;
  }
  function swap(t) {
    var s = t.nodeValue; RE.lastIndex = 0;
    if (!RE.test(s) || !t.parentNode || skip(t.parentNode)) return;
    RE.lastIndex = 0;
    var frag = document.createDocumentFragment(), last = 0, m, changed = false;
    while ((m = RE.exec(s))) {
      var c = code(m[0]);
      if (!HAVE[c] && !BA[c]) continue;
      if (m.index > last) frag.appendChild(document.createTextNode(s.slice(last, m.index)));
      var w = document.createElement("span"); w.className = HAVE[c] ? "anh-icon" : "anh-icon ba3d";
      var img = document.createElement("img"); img.src = HAVE[c] ? BASE + "anh/e-" + c + ".webp" : BASE + "hinh3d/" + c + ".webp"; img.alt = ""; img.draggable = false; img.decoding = "async";
      img.onerror = function () { var p = this.parentNode; if (p && p.parentNode) p.parentNode.replaceChild(document.createTextNode(p.textContent), p); };
      var g = document.createElement("span"); g.className = "anh-goc"; g.textContent = m[0];
      w.appendChild(img); w.appendChild(g); frag.appendChild(w);
      last = m.index + m[0].length; changed = true;
    }
    if (!changed) return;
    if (last < s.length) frag.appendChild(document.createTextNode(s.slice(last)));
    var cha = t.parentNode;
    cha.replaceChild(frag, t);
    try { if (parseFloat(getComputedStyle(cha).fontSize) >= 34) cha.querySelectorAll(".anh-icon").forEach(function (e, i) { e.classList.add("to"); e.firstChild.style.animationDelay = (-(i * 0.7) % 3) + "s"; }); } catch (e) {}
  }
  function scan(root) {
    if (root.nodeType === 3) { swap(root); return; }
    if (root.nodeType !== 1 || skip(root)) return;
    var w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT), list = [], n;
    while ((n = w.nextNode())) list.push(n);
    list.forEach(swap);
  }
  function flush() { queued = false; var a = Array.from(pending); pending.clear(); a.forEach(function (n) { if (n.isConnected) scan(n); }); }
  function queue(n) { pending.add(n); if (!queued) { queued = true; requestAnimationFrame(flush); } }

  function start() {
    scan(document.body);
    new MutationObserver(function (ms) {
      ms.forEach(function (m) {
        if (m.type === "characterData") queue(m.target);
        else m.addedNodes.forEach(function (n) { if (!(n.nodeType === 1 && n.classList.contains("anh-icon"))) queue(n); });
      });
    }).observe(document.body, { childList: true, subtree: true, characterData: true });
  }
  fetch(BASE + "anh/danh-sach.json", { cache: "no-cache" }).then(function (r) { return r.json(); }).then(function (a) {
    HAVE = {}; a.forEach(function (c) { HAVE[c] = 1; });
    if (document.body) start(); else document.addEventListener("DOMContentLoaded", start);
  }).catch(function () {});
})();
