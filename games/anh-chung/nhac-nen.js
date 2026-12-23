/* Nhạc nền BẢN 5 (23/12/2026) — NHẠC THẬT của nhạc sĩ Kevin MacLeod (incompetech.com, giấy phép CC BY 4.0), không còn nhạc tự tạo.
   - Mỗi game một bài, đã cắt thành vòng lặp liền mạch: anh-chung/nhac/<mã>.mp3. Đổi bài: sửa bảng BAI bên dưới, hoặc data-bai="mã" ở thẻ script.
   - Phát bằng Web Audio (giải mã một lần rồi lặp) nên TV LG không bị tranh luồng với giọng đọc và video, gần như không tốn máy khi đang chơi.
   - Tự nhỏ lại khi có giọng đọc; tự dừng khi ẩn trang / hết giờ chơi (window.__nhacCtx); tự mở khóa ở lần chạm / bấm điều khiển đầu tiên.
   - window.NhacNen: choi(), dung(), bat(true|false), doi("mã") đổi bài giữa chừng. */
(function () {
  if (window.__nhacNen) return; window.__nhacNen = true;
  var me = document.currentScript, d = (me && me.dataset) || {}, GOC = (me && me.src ? me.src.replace(/nhac-nen\.js.*$/, "") : "/games/anh-chung/") + "nhac/";
  var VONG = {"beach": 96.0, "boss": 57.3134, "bossa": 82.2868, "carefree": 60.0003, "cheery": 65.8807, "easylemon": 99.5122, "elevator": 81.9512, "gameshow": 95.9999, "gocart": 50.1058, "guzheng": 79.7028, "jingle": 64.0, "monkeys": 126.6667, "pixelland": 58.4361, "riley": 98.8263, "scurvy": 96.0009, "shenyang": 88.6154, "sneaky": 66.2069, "sunny": 41.8722, "upbeat": 76.0975, "wallpaper": 82.5806, "winner": 96.0};   // độ dài vòng lặp (giây); tệp có thêm 0,25 giây ở mỗi đầu
  var BAI = {"lucie-lucas": "monkeys", "nong-trai": "riley", "phat-qua": "jingle", "phat-den": "winner", "tho-mo-nhi": "pixelland", "pho-cho-nhi": "bossa", "ky-nang": "easylemon", "dua-xe": "gocart",
    "lucas-racing": "upbeat", "dua-thuyen": "scurvy", "sach-truyen": "sunny", "fun-for-flyers": "cheery", "dao-kho-bau-toan-hoc": "beach", "duoi-hinh-bat-chu": "sneaky", "rung-chuong-vang": "gameshow",
    "on-thi-hk1": "wallpaper", "cua-hang": "elevator", "hoi-lang-ca-dao": "guzheng", "boss-cuoi-tuan": "boss", "hoi-cho-tet": "shenyang"};
  var nay = new Date(), th = nay.getMonth() + 1, game = (/\/games\/([^\/]+)\//.exec(location.pathname) || [])[1];
  var bai = d.bai || BAI[game] || (th === 12 && nay.getDate() >= 18 && nay.getDate() <= 26 ? "jingle" : "carefree");
  if (game === "phat-qua" && th !== 12) bai = th <= 2 ? "shenyang" : "carefree";
  var NGOAI = d.ngoai === "1", AM = game === "sach-truyen" ? 0.17 : 0.3, NHO = game === "sach-truyen" ? 0.05 : 0.085;
  var TV = window.CHE_DO_TV || /Web0S|webOS|SmartTV|SMART-TV|Tizen|NetCast|BRAVIA|HbbTV/i.test(navigator.userAgent || "");
  var ctx, out, nguon = null, kho = {}, on = true, muon = false, hen = null, nho = null, daGoi = false;
  try { on = localStorage.getItem("nhacNen") !== "tat"; } catch (e) {}

  function giaiMa(b) {
    // TV: giải mã thẳng về 32 kHz rồi gộp một kênh, bộ nhớ chỉ còn khoảng 1/3
    var OC = window.OfflineAudioContext || window.webkitOfflineAudioContext, c = ctx;
    if (TV && OC) try { c = new OC(1, 1, 32000); } catch (e) { c = ctx; }
    return new Promise(function (ok, loi) { var p = c.decodeAudioData(b, ok, loi); if (p && p.catch) p.catch(loi); }).then(function (a) {
      if (!TV || a.numberOfChannels < 2) return a;
      try {
        var m = ctx.createBuffer(1, a.length, a.sampleRate), x = a.getChannelData(0), y = a.getChannelData(1), z = m.getChannelData(0);
        for (var i = 0; i < z.length; i++) z[i] = (x[i] + y[i]) * 0.5; return m;
      } catch (e) { return a; }
    });
  }
  function tai(ma) {
    if (!kho[ma]) kho[ma] = fetch(GOC + ma + ".mp3", { cache: "force-cache" }).then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(giaiMa).catch(function () { delete kho[ma]; return null; });
    return kho[ma];
  }
  function coGiong() {
    try {
      if (window.speechSynthesis && speechSynthesis.speaking || window.__dangDocGiong) return true;
      var a = document.getElementsByTagName("audio"); for (var i = 0; i < a.length; i++) if (!a[i].paused && !a[i].ended && a[i].currentTime > 0) return true;
    } catch (e) {} return false;
  }
  function canh() {
    if (!ctx || !out || document.hidden || ctx.state !== "running") return;
    var g = coGiong(); if (g === nho) return; nho = g;
    out.gain.cancelScheduledValues(ctx.currentTime); out.gain.setTargetAtTime(g ? NHO : AM, ctx.currentTime, g ? 0.07 : 0.4);
  }
  function phatBai() {
    var ma = bai;
    tai(ma).then(function (b) {
      if (!b || !muon || !on || ma !== bai || (nguon && nguon.ma === ma)) return;
      if (nguon) try { nguon.stop(); } catch (e) {}
      nguon = ctx.createBufferSource(); nguon.ma = ma; nguon.buffer = b; nguon.loop = true; nguon.loopStart = 0.2; nguon.loopEnd = 0.2 + VONG[ma];
      nguon.connect(out); nguon.start(0, 0.25);
      out.gain.cancelScheduledValues(ctx.currentTime); out.gain.setValueAtTime(0.0001, ctx.currentTime); nho = null; canh();
      Object.keys(kho).forEach(function (k) { if (k !== ma) delete kho[k]; });
    });
  }
  function choi() {
    muon = true; if (!on || document.hidden || document.getElementById("dgMan")) return;
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return;
      ctx = new AC(); out = ctx.createGain(); out.gain.value = 0.0001; out.connect(ctx.destination); window.__nhacCtx = ctx;
    }
    if (ctx.state !== "running") try { var p = ctx.resume(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
    if (!hen) hen = setInterval(canh, 250);
    if (!nguon || nguon.ma !== bai) phatBai();
  }
  function dung(tamThoi) {
    if (!tamThoi) muon = false; if (hen) { clearInterval(hen); hen = null; }
    if (ctx && ctx.state === "running") try { var p = ctx.suspend(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
  }
  function datBat(v) { on = !!v; try { localStorage.setItem("nhacNen", on ? "bat" : "tat"); } catch (x) {} ve(); on ? choi() : dung(); }
  window.NhacNen = { choi: choi, dung: dung, bat: datBat, dangBat: function () { return on; }, doi: function (ma) { if (VONG[ma] && ma !== bai) { bai = ma; if (muon) choi(); } }, trangThai: function () { return { bai: bai, phat: !!nguon && !!ctx && ctx.state === "running", am: out ? out.gain.value : 0 }; } };

  // Nút bật/tắt nhạc, tránh đè đồng hồ giờ chơi ở góc dưới phải
  var viTri = d.vitri || "left:14px;bottom:14px";
  if (/right\s*:/i.test(viTri) && /bottom\s*:\s*1\dpx/i.test(viTri) && game) viTri = viTri.replace(/bottom\s*:\s*\d+px/i, "bottom:58px");
  var btn = document.createElement("button"); btn.id = "ll-nut-nhac"; btn.type = "button"; btn.setAttribute("aria-label", "Bật hoặc tắt nhạc nền"); btn.setAttribute("data-giu-icon", "");
  btn.style.cssText = "position:fixed;" + viTri + ";z-index:9980;width:44px;height:44px;border-radius:50%;border:2.5px solid #f7c948;background:rgba(30,15,60,.82);color:#ffe066;display:grid;place-items:center;cursor:pointer;padding:0;touch-action:manipulation;-webkit-tap-highlight-color:transparent";
  function ve() {
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor"><path d="M9 17.5A2.5 2.5 0 1 1 7 15V5l12-2v11.5a2.5 2.5 0 1 1-2-2.45V7.2l-8 1.35z"/>' + (on ? "" : '<path d="M3 3l18 18" stroke="#ff6b6b" stroke-width="2.6"/>') + "</svg>";
    btn.title = on ? "Đang bật nhạc nền (chạm để tắt)" : "Đã tắt nhạc nền (chạm để bật)";
  }
  btn.onclick = function (e) { e.stopPropagation(); datBat(!on); }; ve();
  function gan() { if (!NGOAI && document.body && !document.getElementById("ll-nut-nhac")) document.body.appendChild(btn); }
  if (document.body) gan(); else document.addEventListener("DOMContentLoaded", gan);

  function moKhoa() {
    if (window.__llMoKhoaAmThanh) try { window.__llMoKhoaAmThanh(); } catch (e) {}
    if (NGOAI) { if (!daGoi) { daGoi = true; setTimeout(function () { try { window.batDauNhac && window.batDauNhac(); } catch (e) {} }, 60); } else if (muon && ctx && ctx.state !== "running") choi(); return; }
    if (on && (!ctx || ctx.state !== "running" || !nguon)) choi();
  }
  ["pointerdown", "touchend", "click", "keydown"].forEach(function (ev) { document.addEventListener(ev, moKhoa, { capture: true, passive: true }); });
  if (d.chao !== "0" && !NGOAI && on) { if (document.readyState === "complete") setTimeout(choi, 300); else addEventListener("load", function () { setTimeout(choi, 300); }); }
  document.addEventListener("visibilitychange", function () { if (document.hidden) dung(true); else if (on && muon) setTimeout(function () { if (!document.hidden) choi(); }, 150); });
})();
