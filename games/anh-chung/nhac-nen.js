/* Nhạc nền BẢN 7 STUDIO MODERN (30/12/2026) — NHẠC HIỆN ĐẠI CỰC CUỐN & MASTERING RACK CHUẨN TV LG
   - Nâng cấp 6 bản nhạc hiện đại năng động (Voxel Revolution, Laserpack, Neon Laser Horizon, Electro Cabello, Blippy Trance, RetroFuture Clean — CC BY 4.0, incompetech.com).
   - Chuỗi Studio Mastering Web Audio: Low-shelf Bass ấm + High-shelf sáng + DynamicsCompressor chống vỡ loa TV + Fade-in êm ái 0.8s.
   - Hộp Nhạc Jukebox Hiện Đại có nút chọn âm lượng (Nhỏ / Vừa / Sôi Động) + 12 kênh nhạc tuyển chọn.
   - Tự dự phòng mượt sang bản cục bộ cũ nếu thiếu tệp, 100% ES5 tương thích Smart TV LG (Chrome 68). */
(function () {
  if (window.__nhacNen) return; window.__nhacNen = true;
  var me = document.currentScript, d = (me && me.dataset) || {}, GOC = (me && me.src ? me.src.replace(/nhac-nen\.js.*$/, "") : "/games/anh-chung/") + "nhac/";

  var VONG = {
    "voxel": 0, "laserpack": 0, "neonlaser": 0, "electrocabello": 0, "blippy": 0, "retrofuture": 0,
    "8bitboss": 0, "runamok": 0, "jaunty": 0, "fuzzball": 0, "pixelpolka": 0, "adventure": 0, "sillyfun": 0,
    "beach": 96.0, "boss": 57.3134, "bossa": 82.2868, "carefree": 60.0003, "cheery": 65.8807,
    "easylemon": 99.5122, "elevator": 81.9512, "gameshow": 95.9999, "gocart": 50.1058, "guzheng": 79.7028,
    "jingle": 64.0, "monkeys": 126.6667, "pixelland": 58.4361, "riley": 98.8263, "scurvy": 96.0009,
    "shenyang": 88.6154, "sneaky": 66.2069, "sunny": 41.8722, "upbeat": 76.0975, "wallpaper": 82.5806, "winner": 96.0
  };

  var DU_PHONG = {
    "voxel": "jaunty", "laserpack": "upbeat", "neonlaser": "8bitboss",
    "electrocabello": "winner", "blippy": "carefree", "retrofuture": "gameshow",
    "8bitboss": "boss", "runamok": "winner", "jaunty": "monkeys",
    "fuzzball": "riley", "pixelpolka": "carefree", "adventure": "wallpaper", "sillyfun": "sneaky"
  };

  // Phối nhạc hiện đại, sôi động, cuốn hút cho từng siêu phẩm!
  var BAI = {
    "thu-thanh": "neonlaser",
    "boss-cuoi-tuan": "neonlaser",
    "dua-xe": "laserpack",
    "lucas-racing": "laserpack",
    "dua-thuyen": "laserpack",
    "tho-mo-nhi": "voxel",
    "lucie-lucas": "voxel",
    "phat-den": "electrocabello",
    "phat-qua": "electrocabello",
    "pho-cho-nhi": "electrocabello",
    "nong-trai": "blippy",
    "cua-hang": "blippy",
    "dao-kho-bau-toan-hoc": "blippy",
    "on-thi-hk1": "retrofuture",
    "rung-chuong-vang": "retrofuture",
    "duoi-hinh-bat-chu": "retrofuture",
    "ky-nang": "retrofuture",
    "fun-for-flyers": "retrofuture",
    "sach-truyen": "sunny",
    "hoi-lang-ca-dao": "guzheng",
    "hoi-cho-tet": "shenyang"
  };

  var JUKEBOX = [
    { ma: "auto",           ten: "Tự động chuẩn game",    icon: "✨" },
    { ma: "voxel",          ten: "Electro Voxel Hiện Đại",icon: "🚀" },
    { ma: "neonlaser",      ten: "Synthwave Chiến Boss",  icon: "⚡" },
    { ma: "laserpack",      ten: "Turbo Đua Xe Hiện Đại", icon: "🏎️" },
    { ma: "electrocabello", ten: "Dance Pop Sôi Động",    icon: "🎉" },
    { ma: "blippy",         ten: "Trance Tươi Sáng",      icon: "💎" },
    { ma: "retrofuture",    ten: "Pop Funk Năng Động",    icon: "🎸" },
    { ma: "jaunty",         ten: "Phiêu Lưu Cổ Điển",     icon: "🍄" },
    { ma: "shenyang",       ten: "Hội Xuân Tết Việt",     icon: "🏮" },
    { ma: "jingle",         ten: "Đêm Đông Giáng Sinh",   icon: "🎄" }
  ];

  var nay = new Date(), th = nay.getMonth() + 1, game = (/\/games\/([^\/]+)\//.exec(location.pathname) || [])[1];
  var baiMacDinh = BAI[game] || d.bai || (th === 12 && nay.getDate() >= 18 && nay.getDate() <= 26 ? "jingle" : "voxel");
  if (game === "phat-qua" && th === 12) baiMacDinh = "jingle";

  var uaThich = "auto";
  var mucAm = "vua"; // nho | vua | to
  try {
    uaThich = localStorage.getItem("nhacNen_bai") || "auto";
    mucAm = localStorage.getItem("nhacNen_muc") || "vua";
  } catch (e) {}
  var bai = (uaThich && uaThich !== "auto" && VONG[uaThich] !== undefined) ? uaThich : baiMacDinh;

  var NGOAI = d.ngoai === "1";
  function tinhAmGoc() {
    var base = game === "sach-truyen" ? 0.18 : 0.42;
    if (mucAm === "nho") return base * 0.55;
    if (mucAm === "to") return Math.min(0.68, base * 1.32);
    return base;
  }
  var NHO = game === "sach-truyen" ? 0.045 : 0.085;
  var TV = window.CHE_DO_TV || /Web0S|webOS|SmartTV|SMART-TV|Tizen|NetCast|BRAVIA|HbbTV/i.test(navigator.userAgent || "");
  var ctx, out, nguon = null, kho = {}, on = true, muon = false, hen = null, nho = null, daGoi = false;
  try { on = localStorage.getItem("nhacNen") !== "tat"; } catch (e) {}

  function giaiMa(b) {
    var OC = window.OfflineAudioContext || window.webkitOfflineAudioContext, c = ctx;
    if (TV && OC) try { c = new OC(1, 1, 32000); } catch (e) { c = ctx; }
    return new Promise(function (ok, loi) {
      var p = c.decodeAudioData(b, ok, loi);
      if (p && p.catch) p.catch(loi);
    }).then(function (a) {
      if (!TV || a.numberOfChannels < 2) return a;
      try {
        var m = ctx.createBuffer(1, a.length, a.sampleRate), x = a.getChannelData(0), y = a.getChannelData(1), z = m.getChannelData(0);
        for (var i = 0; i < z.length; i++) z[i] = (x[i] + y[i]) * 0.5;
        return m;
      } catch (e) { return a; }
    });
  }

  function taiMot(ma) {
    if (!kho[ma]) {
      kho[ma] = fetch(GOC + ma + ".mp3", { cache: "force-cache" }).then(function (r) {
        if (!r.ok) throw 0;
        return r.arrayBuffer();
      }).then(giaiMa).catch(function () {
        delete kho[ma];
        return null;
      });
    }
    return kho[ma];
  }

  function tai(ma) {
    return taiMot(ma).then(function (b) {
      if (b) return { buf: b, maThuc: ma };
      var dp = DU_PHONG[ma] || "carefree";
      if (dp !== ma) {
        return taiMot(dp).then(function (b2) { return b2 ? { buf: b2, maThuc: dp } : null; });
      }
      return null;
    });
  }

  function coGiong() {
    try {
      if (window.speechSynthesis && speechSynthesis.speaking || window.__dangDocGiong) return true;
      var a = document.getElementsByTagName("audio");
      for (var i = 0; i < a.length; i++) if (!a[i].paused && !a[i].ended && a[i].currentTime > 0) return true;
    } catch (e) {}
    return false;
  }

  function canh(ep) {
    if (!ctx || !out || document.hidden || ctx.state !== "running") return;
    var g = coGiong(); if (!ep && g === nho) return; nho = g;
    out.gain.cancelScheduledValues(ctx.currentTime);
    out.gain.setTargetAtTime(g ? NHO : tinhAmGoc(), ctx.currentTime, g ? 0.08 : 0.45);
  }

  function taoAudioCtx() {
    if (ctx) return true;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    out = ctx.createGain();
    out.gain.value = 0.0001;
    // Chuỗi Studio Mastering: Bass ấm (140Hz) + Treble sáng (6.5kHz) + Compressor hiện đại chống vỡ loa TV!
    var node = out;
    if (ctx.createBiquadFilter) {
      var low = ctx.createBiquadFilter();
      low.type = "lowshelf"; low.frequency.value = 140; low.gain.value = 3.0;
      var hi = ctx.createBiquadFilter();
      hi.type = "highshelf"; hi.frequency.value = 6500; hi.gain.value = 2.4;
      node.connect(low); low.connect(hi); node = hi;
    }
    if (ctx.createDynamicsCompressor) {
      var comp = ctx.createDynamicsCompressor();
      comp.threshold.value = -16; comp.knee.value = 18; comp.ratio.value = 3.5;
      comp.attack.value = 0.01; comp.release.value = 0.2;
      node.connect(comp); node = comp;
    }
    node.connect(ctx.destination);
    window.__nhacCtx = ctx;
    return true;
  }

  function phatBai() {
    var ma = bai;
    tai(ma).then(function (kq) {
      if (!kq || !kq.buf || !muon || !on || ma !== bai) return;
      if (nguon && nguon.ma === ma) return;
      if (nguon) try { nguon.stop(); } catch (e) {}
      var b = kq.buf, maThuc = kq.maThuc;
      nguon = ctx.createBufferSource();
      nguon.ma = ma;
      nguon.buffer = b;
      nguon.loop = true;
      var vLen = VONG[maThuc] || 0;
      if (vLen > 0 && vLen + 0.25 <= b.duration) {
        nguon.loopStart = 0.2; nguon.loopEnd = 0.2 + vLen;
        nguon.start(0, 0.25);
      } else {
        nguon.loopStart = 0; nguon.loopEnd = b.duration;
        nguon.start(0, 0);
      }
      nguon.connect(out);
      out.gain.cancelScheduledValues(ctx.currentTime);
      out.gain.setValueAtTime(0.0001, ctx.currentTime);
      nho = null; canh(true);
      Object.keys(kho).forEach(function (k) { if (k !== maThuc && k !== ma) delete kho[k]; });
    });
  }

  function choi() {
    muon = true;
    if (!on || document.hidden || document.getElementById("dgMan")) return;
    if (!taoAudioCtx()) return;
    if (ctx.state !== "running") try { var p = ctx.resume(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
    if (!hen) hen = setInterval(canh, 250);
    if (!nguon || nguon.ma !== bai) phatBai();
  }

  function dung(tamThoi) {
    if (!tamThoi) muon = false;
    if (hen) { clearInterval(hen); hen = null; }
    if (ctx && ctx.state === "running") try { var p = ctx.suspend(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
  }

  function datBat(v) {
    on = !!v;
    try { localStorage.setItem("nhacNen", on ? "bat" : "tat"); } catch (x) {}
    ve();
    on ? choi() : dung();
  }

  function doiBai(ma, luuLai) {
    if (ma === "auto") {
      try { localStorage.setItem("nhacNen_bai", "auto"); } catch (e) {}
      uaThich = "auto";
      bai = baiMacDinh;
      if (nguon) { try { nguon.stop(); } catch (e) {} nguon = null; }
      if (on) choi();
      return;
    }
    if (VONG[ma] !== undefined) {
      if (luuLai) {
        uaThich = ma;
        try { localStorage.setItem("nhacNen_bai", ma); } catch (e) {}
      }
      if (ma !== bai || !nguon) {
        bai = ma;
        if (nguon) { try { nguon.stop(); } catch (e) {} nguon = null; }
        if (on) choi();
      }
    }
  }

  // Nhạc hiệu kèn + chuông pha lê hiện đại chuẩn Nintendo/Pixar!
  function chucMung() {
    try {
      if (!taoAudioCtx()) return;
      if (ctx.state !== "running" && ctx.resume) ctx.resume().catch(function () {});
      var now = ctx.currentTime + 0.02;
      var notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
      for (var i = 0; i < notes.length; i++) {
        var t0 = now + i * 0.075;
        var dur = i === notes.length - 1 ? 0.65 : 0.24;
        var o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
        o1.type = "triangle"; o2.type = "sine";
        o1.frequency.setValueAtTime(notes[i], t0);
        o2.frequency.setValueAtTime(notes[i] * 2, t0);
        g.gain.setValueAtTime(0.001, t0);
        g.gain.linearRampToValueAtTime(0.18, t0 + 0.015);
        g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
        o1.connect(g); o2.connect(g); g.connect(ctx.destination);
        o1.start(t0); o2.start(t0);
        o1.stop(t0 + dur + 0.03); o2.stop(t0 + dur + 0.03);
      }
    } catch (e) {}
  }

  window.NhacNen = {
    choi: choi, dung: dung, bat: datBat,
    dangBat: function () { return on; },
    doi: function (ma) { doiBai(ma, false); },
    chucMung: chucMung,
    trangThai: function () { return { bai: bai, phat: !!nguon && !!ctx && ctx.state === "running", am: out ? out.gain.value : 0 }; }
  };

  var viTri = d.vitri || "left:14px;bottom:14px";
  if (/right\s*:/i.test(viTri) && /bottom\s*:\s*1\dpx/i.test(viTri) && game) viTri = viTri.replace(/bottom\s*:\s*\d+px/i, "bottom:58px");

  if (!document.getElementById("ll-nhac-css")) {
    var nhacSt = document.createElement("style");
    nhacSt.id = "ll-nhac-css";
    nhacSt.textContent =
      "#ll-nut-nhac{width:44px;height:44px;flex:none}" +
      "#ll-nut-jukebox{height:36px;padding:0 11px;white-space:nowrap;flex:none;display:inline-flex;align-items:center;justify-content:center;gap:5px}" +
      "@media (max-width:760px),(max-aspect-ratio:4/5){" +
        "#ll-nut-nhac{width:38px!important;height:38px!important}" +
        "#ll-nut-jukebox{width:38px!important;height:38px!important;padding:0!important;border-radius:50%!important}" +
        "#ll-nut-jukebox .ll-jb-txt{display:none!important}" +
      "}";
    (document.head || document.documentElement).appendChild(nhacSt);
  }

  var box = document.createElement("div");
  box.id = "ll-nhac-wrap";
  box.setAttribute("data-giu-icon", "");
  box.style.cssText = "position:fixed;" + viTri + ";z-index:9980;display:flex;align-items:center;gap:6px;";

  var btn = document.createElement("button");
  btn.id = "ll-nut-nhac"; btn.type = "button";
  btn.setAttribute("aria-label", "Bật hoặc tắt nhạc nền");
  btn.style.cssText = "width:44px;height:44px;border-radius:50%;border:2.5px solid #f7c948;background:rgba(30,15,60,.88);color:#ffe066;display:grid;place-items:center;cursor:pointer;padding:0;touch-action:manipulation;box-shadow:0 3px 0 rgba(0,0,0,.35);";

  var btnChon = document.createElement("button");
  btnChon.id = "ll-nut-jukebox"; btnChon.type = "button";
  btnChon.title = "Chọn nhạc hiện đại & âm lượng";
  btnChon.setAttribute("aria-label", "Đổi bài nhạc nền");
  btnChon.style.cssText = "height:36px;padding:0 11px;border-radius:999px;border:2px solid #f7c948;background:rgba(30,15,60,.88);color:#fff;font:800 12px/1 'Baloo 2',system-ui,sans-serif;cursor:pointer;touch-action:manipulation;box-shadow:0 3px 0 rgba(0,0,0,.35);white-space:nowrap;display:inline-flex;align-items:center;justify-content:center;gap:5px;";
  btnChon.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="#ffe066" stroke-width="2.4" stroke-linecap="round"><line x1="5" y1="18" x2="5" y2="11"/><line x1="10" y1="18" x2="10" y2="6"/><line x1="15" y1="18" x2="15" y2="9"/><line x1="20" y1="18" x2="20" y2="13"/></svg><span class="ll-jb-txt">Nhạc Studio</span>';

  function ve() {
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor"><path d="M9 17.5A2.5 2.5 0 1 1 7 15V5l12-2v11.5a2.5 2.5 0 1 1-2-2.45V7.2l-8 1.35z"/>' + (on ? "" : '<path d="M3 3l18 18" stroke="#ff6b6b" stroke-width="2.8" stroke-linecap="round"/>') + "</svg>";
    btn.title = on ? "Đang bật nhạc nền (chạm để tắt)" : "Đã tắt nhạc nền (chạm để bật)";
  }

  function moJukebox(e) {
    if (e) e.stopPropagation();
    var cu = document.getElementById("ll-jukebox-pop");
    if (cu) { cu.parentNode.removeChild(cu); return; }
    var pop = document.createElement("div");
    pop.id = "ll-jukebox-pop";
    pop.setAttribute("data-giu-icon", "");
    pop.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;z-index:99997;background:rgba(15,23,42,.76);display:flex;align-items:center;justify-content:center;padding:14px;font-family:'Baloo 2',system-ui,sans-serif;";
    var volBtns = [
      { id: "nho", ten: "🔈 Dịu nhẹ" },
      { id: "vua", ten: "🔉 Vừa tai" },
      { id: "to",  ten: "🔊 Sôi động" }
    ].map(function (v) {
      return '<button type="button" data-vol="' + v.id + '" style="flex:1;padding:7px;border-radius:11px;border:2px solid ' + (mucAm === v.id ? "#fde047" : "#334155") + ';background:' + (mucAm === v.id ? "#0284c7" : "#1e293b") + ';color:#fff;font:800 13px/1 inherit;cursor:pointer;">' + v.ten + '</button>';
    }).join("");
    var html = '<div style="background:#0f172a;color:#fff;max-width:480px;width:100%;border-radius:24px;padding:18px;border:3px solid #facc15;box-shadow:0 12px 0 rgba(0,0,0,.35);">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
        '<div style="font-size:20px;font-weight:900;color:#fde047;">🎵 Hộp Nhạc Hiện Đại Studio</div>' +
        '<button id="ll-jb-close" type="button" style="border:0;background:#ef4444;color:#fff;font-weight:800;border-radius:10px;padding:5px 12px;cursor:pointer;">Đóng</button>' +
      '</div>' +
      '<div style="display:flex;gap:8px;margin-bottom:12px;">' + volBtns + '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">';
    for (var i = 0; i < JUKEBOX.length; i++) {
      var it = JUKEBOX[i];
      var active = (it.ma === "auto" && uaThich === "auto") || (it.ma === uaThich);
      html += '<button type="button" data-jb="' + it.ma + '" style="text-align:left;padding:9px 11px;border-radius:14px;border:2px solid ' + (active ? "#fde047" : "#334155") + ';background:' + (active ? "#312e81" : "#1e293b") + ';color:#fff;font:800 13.5px/1.2 inherit;cursor:pointer;">' + it.icon + ' ' + it.ten + '</button>';
    }
    html += '</div><div style="margin-top:10px;font-size:12px;color:#94a3b8;text-align:center;">Studio Mastering EQ · Nhạc CC BY 4.0 (incompetech.com)</div></div>';
    pop.innerHTML = html;
    pop.onclick = function (ev) {
      if (ev.target === pop) { pop.parentNode.removeChild(pop); return; }
      var vl = ev.target && ev.target.getAttribute && ev.target.getAttribute("data-vol");
      if (vl) {
        mucAm = vl;
        try { localStorage.setItem("nhacNen_muc", mucAm); } catch (er) {}
        canh(true);
        moJukebox(); moJukebox();
        return;
      }
      var m = ev.target && ev.target.getAttribute && ev.target.getAttribute("data-jb");
      if (m) {
        if (!on) datBat(true);
        doiBai(m, true);
        if (pop.parentNode) pop.parentNode.removeChild(pop);
      }
    };
    document.body.appendChild(pop);
    var cl = document.getElementById("ll-jb-close");
    if (cl) cl.onclick = function () { if (pop.parentNode) pop.parentNode.removeChild(pop); };
  }

  btn.onclick = function (e) { e.stopPropagation(); datBat(!on); };
  btnChon.onclick = moJukebox;
  ve();
  box.appendChild(btn);
  box.appendChild(btnChon);

  function gan() { if (!NGOAI && document.body && !document.getElementById("ll-nhac-wrap")) document.body.appendChild(box); }
  if (document.body) gan(); else document.addEventListener("DOMContentLoaded", gan);

  function moKhoa() {
    if (window.__llMoKhoaAmThanh) try { window.__llMoKhoaAmThanh(); } catch (e) {}
    if (NGOAI) {
      if (!daGoi) { daGoi = true; setTimeout(function () { try { window.batDauNhac && window.batDauNhac(); } catch (e) {} }, 60); }
      else if (muon && ctx && ctx.state !== "running") choi();
      return;
    }
    if (on && (!ctx || ctx.state !== "running" || !nguon)) choi();
  }
  ["pointerdown", "touchend", "click", "keydown"].forEach(function (ev) { document.addEventListener(ev, moKhoa, { capture: true, passive: true }); });
  if (d.chao !== "0" && !NGOAI && on) {
    if (document.readyState === "complete") setTimeout(choi, 300);
    else addEventListener("load", function () { setTimeout(choi, 300); });
  }
  document.addEventListener("visibilitychange", function () {
    if (document.hidden) dung(true);
    else if (on && muon) setTimeout(function () { if (!document.hidden) choi(); }, 150);
  });
})();
