/* Nhạc nền BẢN 8 (31/12/2026): mỗi game một bộ 2-3 bài riêng, nhạc thật thu sẵn, cắt vòng lặp khớp nhịp, cân âm lượng đều nhau.
   - Tự đổi bài mỗi lần vào game và sau khoảng 4 phút chơi, để không nghe mãi một bài.
   - Nguồn: FreePD.com (CC0) và Kevin MacLeod, incompetech.com (CC BY 4.0). Xem nhac/nguon.html. Công thức cắt: tools/lam_vong_nhac.py.
   - Tieng.phat("ten"): tiếng động thật trong tieng/*.mp3, chung một AudioContext với nhạc (iPhone, TV LG chỉ chịu được ít AudioContext).
   - Trong game chỉ còn 1 nút nhạc nhỏ, tự mờ và tự né nút bấm. Chạy được trên Chrome 68 (TV LG): không dùng cú pháp mới. */
(function () {
  if (window.__nhacNen) return; window.__nhacNen = true;
  var me = document.currentScript, d = (me && me.dataset) || {}, GOC = (me && me.src ? me.src.replace(/nhac-nen\.js.*$/, "") : "/games/anh-chung/") + "nhac/";

  // độ dài vòng lặp (giây). Tệp mp3 có 0,2 giây đệm trước và 0,35 giây đệm sau vòng lặp.
  var VONG = {
    // FreePD, CC0
    "aquarium": 49.103, "bananas": 66.4615, "barnville": 63.9839, "bechillin": 57.2856, "blacksmith": 64.0, "bollywood": 96.0, "cumbish": 64.0167,
    "epicboss": 55.9392, "funshine": 100.0158, "groovin": 96.0, "heroic": 91.9846, "hillbilly": 52.966, "hitnsmash": 44.3077, "inn": 50.6315,
    "jungle": 83.9966, "justlikethat": 46.4516, "kalimba": 66.5251, "koi": 35.9928, "limit70": 46.7624, "mischief": 71.9632, "rasta": 88.8145,
    "rush": 76.8002, "shenzhen": 90.108, "sillyboy": 54.8572, "taketheride": 95.2018, "tarantella": 46.3449, "ukesong": 42.6515, "ukulele": 44.3081,
    // Kevin MacLeod, CC BY 4.0
    "8bitboss": 85.9702, "adventure": 67.403, "blippy": 57.6019, "electrocabello": 90.2566, "fuzzball": 78.3673, "jaunty": 46.0269, "laserpack": 97.5012,
    "neonlaser": 85.5, "pixelpolka": 92.6702, "retrofuture": 73.8462, "runamok": 45.4053, "sillyfun": 69.3545, "voxel": 62.9503,
    "beach": 96.0, "boss": 57.3134, "bossa": 82.2868, "carefree": 60.0003, "cheery": 65.8807,
    "easylemon": 99.5122, "elevator": 81.9512, "gameshow": 95.9999, "gocart": 50.1058, "guzheng": 79.7028,
    "jingle": 64.0, "monkeys": 126.6667, "pixelland": 58.4361, "riley": 98.8263, "scurvy": 96.0009,
    "shenyang": 88.6154, "sneaky": 66.2069, "sunny": 41.8722, "upbeat": 76.0975, "wallpaper": 82.5806, "winner": 96.0
  };
  // bù âm lượng cho các bài cũ để mọi bài to bằng nhau
  var BU = { "beach": 1.16, "boss": 1.19, "bossa": 1.15, "carefree": 1.2, "cheery": 1.17, "easylemon": 1.11, "elevator": 1.19, "gameshow": 1.11, "gocart": 0.94, "guzheng": 1.06,
    "jingle": 1.17, "monkeys": 1.02, "pixelland": 1.16, "riley": 1.24, "scurvy": 1.22, "shenyang": 1.19, "sneaky": 1.16, "sunny": 1.2, "upbeat": 1.16, "wallpaper": 1.17, "winner": 1.2 };

  // Mỗi game một không khí riêng
  var BO = {
    "trang-chu": ["ukulele", "carefree", "funshine"],
    "thu-thanh": ["heroic", "neonlaser", "epicboss"],
    "boss-cuoi-tuan": ["epicboss", "hitnsmash"],
    "dua-xe": ["limit70", "taketheride", "laserpack"],
    "lucas-racing": ["taketheride", "limit70"],
    "tho-mo-nhi": ["jungle", "blacksmith", "voxel"],
    "phat-den": ["cumbish", "bollywood", "electrocabello"],
    "nong-trai": ["barnville", "hillbilly"],
    "phat-qua": ["rush", "bananas"],
    "dua-thuyen": ["scurvy", "rasta"],
    "dao-kho-bau-toan-hoc": ["beach", "scurvy", "rasta"],
    "hoi-cho-tet": ["shenyang", "shenzhen", "koi"],
    "hoi-lang-ca-dao": ["guzheng", "koi"],
    "pho-cho-nhi": ["tarantella", "cumbish", "bossa"],
    "lucie-lucas": ["jaunty", "rush", "funshine"],
    "rung-chuong-vang": ["gameshow", "groovin"],
    "duoi-hinh-bat-chu": ["monkeys", "sneaky", "mischief"],
    "on-thi-hk1": ["bechillin", "wallpaper"],
    "fun-for-flyers": ["justlikethat", "cheery"],
    "ky-nang": ["ukesong", "sunny"],
    "cua-hang": ["bossa", "elevator"],
    "sach-truyen": ["guzheng"]
  };

  var JUKEBOX = [
    { ma: "auto",        ten: "Tự chọn hợp từng game", icon: "✨" },
    { ma: "ukulele",     ten: "Huýt sáo Ukulele",     icon: "🎶" },
    { ma: "limit70",     ten: "Đua xe tốc độ",        icon: "🏎️" },
    { ma: "epicboss",    ten: "Đại chiến Boss",       icon: "⚔️" },
    { ma: "heroic",      ten: "Anh hùng lên đường",   icon: "🛡️" },
    { ma: "cumbish",     ten: "Lễ hội sôi động",      icon: "🎉" },
    { ma: "barnville",   ten: "Nông trại vui vẻ",     icon: "🌻" },
    { ma: "monkeys",     ten: "Đàn khỉ tinh nghịch",  icon: "🐵" },
    { ma: "shenyang",    ten: "Hội xuân ngày Tết",    icon: "🏮" },
    { ma: "voxel",       ten: "Điện tử hiện đại",     icon: "🚀" }
  ];

  var nay = new Date(), th = nay.getMonth() + 1, game = (/\/games\/([^\/]+)\//.exec(location.pathname) || [])[1];
  var noel = th === 12 && nay.getDate() >= 15 && nay.getDate() <= 26;
  var danhSach = (BO[game || "trang-chu"] || [d.bai || "carefree", "ukulele"]).slice();
  if (noel && (!game || game === "phat-qua")) danhSach.unshift("jingle");
  var luot = 0; try { luot = (+localStorage.getItem("nhacNen_luot_" + (game || "nha")) || 0); localStorage.setItem("nhacNen_luot_" + (game || "nha"), String((luot + 1) % 60)); } catch (e) {}
  var viTriBai = luot % danhSach.length, baiMacDinh = danhSach[viTriBai], tuBatDau = 0;

  var uaThich = "auto";
  var mucAm = "vua"; // nho | vua | to
  try {
    uaThich = localStorage.getItem("nhacNen_bai") || "auto";
    mucAm = localStorage.getItem("nhacNen_muc") || "vua";
  } catch (e) {}
  var bai = (uaThich && uaThich !== "auto" && VONG[uaThich] !== undefined) ? uaThich : baiMacDinh;

  var NGOAI = d.ngoai === "1";
  var heSo = 1;
  function tinhAmGoc() {
    var base = (game === "sach-truyen" ? 0.2 : 0.42) * heSo;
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
      kho[ma] = fetch(GOC + ma + ".mp3?v=8", { cache: "force-cache" }).then(function (r) {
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
      var dp = ma === "carefree" ? "monkeys" : "carefree";
      return taiMot(dp).then(function (b2) { return b2 ? { buf: b2, maThuc: dp } : null; });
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
    var g = coGiong();
    if (!g && nguon && uaThich === "auto" && danhSach.length > 1 && Date.now() - tuBatDau > 240000) { viTriBai = (viTriBai + 1) % danhSach.length; bai = danhSach[viTriBai]; tuBatDau = Date.now(); phatBai(); }
    if (!ep && g === nho) return; nho = g;
    out.gain.cancelScheduledValues(ctx.currentTime);
    out.gain.setTargetAtTime((g ? NHO : tinhAmGoc()) * (BU[nguon && nguon.maThuc] || 1), ctx.currentTime, g ? 0.08 : 0.45);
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
      if (nguon) try { nguon.stop(); nguon.disconnect(); } catch (e) {}
      var b = kq.buf, maThuc = kq.maThuc;
      nguon = ctx.createBufferSource();
      nguon.ma = ma; nguon.maThuc = maThuc; tuBatDau = Date.now();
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
    if (tamThoi) { if (ctx && ctx.state === "running") try { var p = ctx.suspend(); if (p && p.catch) p.catch(function () {}); } catch (e) {} }   // rời trang: im hẳn
    else if (nguon) { try { nguon.stop(); nguon.disconnect(); } catch (e) {} nguon = null; }                                                       // tắt nhạc: tiếng động vẫn kêu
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

<<<<<<< Updated upstream
  // ===== Tiếng động thật (tieng/*.mp3) =====
  var TG = GOC.replace(/nhac\/$/, "tieng/"), TB = {}, TD = {}, TL = {}, dangKeu = 0, tRa = null;
  var NHIEU = { kiem: 2, "quai-dau": 3, "quai-cuoi": 2, phao: 3, vut: 2, sut: 2 }, DAI = { thang: 1, gioi: 1, "len-cap": 1, "co-len": 1, "reo-to": 1, chuong: 1 };
  function banCua(k) { var a = [], i; if (!NHIEU[k]) return [k]; for (i = 1; i <= NHIEU[k]; i++) a.push(k + "-" + i); return a; }
  function taiTieng(t) {
    if (TB[t]) return Promise.resolve(TB[t]);
    if (!TD[t]) TD[t] = fetch(TG + t + ".mp3").then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (b) {
      return new Promise(function (ok, loi) { if (!taoAudioCtx()) return loi(); var p = ctx.decodeAudioData(b, ok, loi); if (p && p.catch) p.catch(loi); });
    }).then(function (b) { TB[t] = b; delete TD[t]; return b; }, function () { delete TD[t]; return null; });
    return TD[t];
=======
  // Nhạc hiệu kèn + chuông pha lê hiện đại chuẩn Nintendo/Pixar!
  function chucMung() {
    try {
      if (!taoAudioCtx()) return;
      if (ctx.state !== "running" && ctx.resume) ctx.resume().catch(function () {});
      var now = ctx.currentTime + 0.02;
      var notes = [523.25, 659.25, 783.99, 1046.5, 1318.51, 1567.98];
      for (var i = 0; i < notes.length; i++) {
        (function (freq, t0, dur) {
          var o1 = ctx.createOscillator(), o2 = ctx.createOscillator(), g = ctx.createGain();
          o1.type = "triangle"; o2.type = "sine";
          o1.frequency.setValueAtTime(freq, t0);
          o2.frequency.setValueAtTime(freq * 2, t0);
          g.gain.setValueAtTime(0.001, t0);
          g.gain.linearRampToValueAtTime(0.18, t0 + 0.015);
          g.gain.exponentialRampToValueAtTime(0.001, t0 + dur);
          o1.connect(g); o2.connect(g); g.connect(ctx.destination);
          o1.onended = function () { try { o1.disconnect(); o2.disconnect(); g.disconnect(); } catch (e) {} };
          o1.start(t0); o2.start(t0);
          o1.stop(t0 + dur + 0.03); o2.stop(t0 + dur + 0.03);
        })(notes[i], now + i * 0.075, i === notes.length - 1 ? 0.65 : 0.24);
      }
    } catch (e) {}
>>>>>>> Stashed changes
  }
  function keu(b, o) {
    if (!b || dangKeu > 9 || !taoAudioCtx()) return;
    if (!tRa) { tRa = ctx.createGain(); tRa.connect(ctx.destination); }
    var x = ctx.createBufferSource(), g = ctx.createGain();
    x.buffer = b; x.playbackRate.value = o.toc || 1; g.gain.value = (o.to == null ? 1 : o.to) * (coGiong() ? 0.5 : 1);
    x.connect(g); g.connect(tRa); dangKeu++; x.onended = function () { dangKeu--; try { g.disconnect(); } catch (e) {} };
    x.start(ctx.currentTime + (o.sau || 0));
  }
  window.Tieng = {
    phat: function (k, o) {
      try {
        o = o || {}; var gio = Date.now(); if (TL[k] && gio - TL[k] < (DAI[k] ? 1500 : 45)) return; TL[k] = gio;
        if (!taoAudioCtx()) return;
        if (ctx.state !== "running" && ctx.resume) { var p = ctx.resume(); if (p && p.catch) p.catch(function () {}); }
        var b = banCua(k), t = b[Math.floor(Math.random() * b.length)];
        if (TB[t]) keu(TB[t], o); else taiTieng(t).then(function (x) { if (x && Date.now() - gio < 500) keu(x, o); });
      } catch (e) {}
    },
    nap: function (ds) { var q = []; ds.forEach(function (k) { q = q.concat(banCua(k)); }); (function ke() { var t = q.shift(); if (t) taiTieng(t).then(function () { setTimeout(ke, 30); }); })(); },
    buf: function (k) { return taiTieng(k); }
  };
  function chucMung() { window.Tieng.phat("len-cap"); }

  window.NhacNen = {
    choi: choi, dung: dung, bat: datBat,
    dangBat: function () { return on; },
    doi: function (ma) { doiBai(ma, false); },
    datDanhSach: function (ds) { danhSach = ds.filter(function (m) { return VONG[m] !== undefined; }); if (!danhSach.length) return; viTriBai = 0; baiMacDinh = danhSach[0]; if (uaThich === "auto" && bai !== baiMacDinh) { bai = baiMacDinh; if (muon && on) phatBai(); } },
    datNho: function (v) { heSo = v; nho = null; canh(true); },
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
    var html = '<div style="background:#0f172a;color:#fff;max-width:480px;width:100%;max-height:94vh;overflow:auto;-webkit-overflow-scrolling:touch;border-radius:24px;padding:16px;border:3px solid #facc15;box-shadow:0 12px 0 rgba(0,0,0,.35);">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
        '<div style="font-size:20px;font-weight:900;color:#fde047;">🎵 Chọn nhạc nền</div>' +
        '<button id="ll-jb-close" type="button" style="border:0;background:#ef4444;color:#fff;font-weight:800;border-radius:10px;padding:5px 12px;cursor:pointer;">Đóng</button>' +
      '</div>' +
      '<button type="button" data-tat="1" style="width:100%;margin-bottom:10px;padding:11px;border-radius:14px;border:2px solid #fff;background:' + (on ? "#b91c1c" : "#15803d") + ';color:#fff;font:800 17px/1.2 inherit;cursor:pointer;">' + (on ? "🔇 Tắt nhạc" : "🎵 Bật nhạc") + '</button>' +
      '<div style="display:flex;gap:8px;margin-bottom:12px;">' + volBtns + '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">';
    for (var i = 0; i < JUKEBOX.length; i++) {
      var it = JUKEBOX[i];
      var active = (it.ma === "auto" && uaThich === "auto") || (it.ma === uaThich);
      html += '<button type="button" data-jb="' + it.ma + '" style="text-align:left;padding:9px 11px;border-radius:14px;border:2px solid ' + (active ? "#fde047" : "#334155") + ';background:' + (active ? "#312e81" : "#1e293b") + ';color:#fff;font:800 15px/1.2 inherit;cursor:pointer;">' + it.icon + ' ' + it.ten + '</button>';
    }
    html += '</div><div style="margin-top:10px;font-size:12px;color:#94a3b8;text-align:center;">Nhạc: FreePD.com (CC0) · Kevin MacLeod, incompetech.com (CC BY 4.0)</div></div>';
    pop.innerHTML = html;
    pop.onclick = function (ev) {
      if (ev.target === pop) { pop.parentNode.removeChild(pop); return; }
      if (ev.target.getAttribute && ev.target.getAttribute("data-tat")) { datBat(!on); pop.parentNode.removeChild(pop); return; }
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

  btn.onclick = function (e) { e.stopPropagation(); if (game || DT) moJukebox(e); else datBat(!on); };
  btnChon.onclick = moJukebox;
  ve();
  box.appendChild(btn);
  var DT = /iPhone|iPod|Android.*Mobile/.test(navigator.userAgent || "");
  if (!game && !DT) box.appendChild(btnChon);
  else if (d.an === "1") box.style.display = "none";

  // Nút nhạc trong game: tự né nút bấm khác, để yên thì mờ đi
  var GOC_DAT = ["right:10px;top:10px", "left:10px;bottom:10px", "right:10px;bottom:10px", "right:10px;top:38%", "left:10px;top:38%", "left:10px;top:10px"];
  function deLen(css) {
    box.style.cssText = "position:fixed;" + css + ";z-index:9980;display:flex;align-items:center;gap:6px;";
    var r = box.getBoundingClientRect(), n = 0, ds = document.querySelectorAll("button,a[href],input,[role=button],[data-ne]");
    for (var i = 0; i < ds.length; i++) {
      var e = ds[i]; if (box.contains(e)) continue;
      var q = e.getBoundingClientRect(); if (q.width < 8 || q.height < 8 || q.width > innerWidth * 0.95 && q.height > innerHeight * 0.8) continue;
      if (q.left < r.right + 3 && q.right > r.left - 3 && q.top < r.bottom + 3 && q.bottom > r.top - 3 && getComputedStyle(e).visibility !== "hidden") n++;
    }
    return n;
  }
  var datTai = null;
  function ne() {
    if (!game || document.hidden || !box.parentNode || box.style.display === "none" || document.getElementById("ll-jukebox-pop") || document.querySelector(".hdNen")) return;
    if (document.activeElement === btn) return;
    if (datTai && deLen(datTai) === 0) return;
    var ds = [viTri].concat(GOC_DAT), it = 99, chon = ds[0];
    for (var i = 0; i < ds.length; i++) { var n = deLen(ds[i]); if (n < it) { it = n; chon = ds[i]; if (!n) break; } }
    datTai = chon; deLen(chon);
  }
  if (!game && DT) btn.style.opacity = "0.8";
  if (game) { btn.style.transition = "opacity .5s"; setInterval(ne, 2500); setTimeout(ne, 1200); setTimeout(function () { btn.style.opacity = "0.55"; }, 8000);
    btn.addEventListener("focus", function () { btn.style.opacity = "1"; }); btn.addEventListener("blur", function () { btn.style.opacity = "0.55"; }); }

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
