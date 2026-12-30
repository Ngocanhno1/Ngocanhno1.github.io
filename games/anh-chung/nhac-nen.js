/* Nhạc nền BẢN 6 ULTIMATE (30/12/2026) — NHẠC GAME CỰC CUỐN MIỄN PHÍ BẢN QUYỀN (Kevin MacLeod, incompetech.com, CC BY 4.0)
   - Bổ sung 7 bản nhạc game sôi động nổi tiếng (8bit Dungeon Boss, Run Amok, Jaunty Gumption, Fuzzball Parade, Pixel Peeker Polka, Adventure Meme, Silly Fun)
     cùng cơ chế tự dự phòng mượt sang 21 bài cục bộ nếu thiếu tệp (không bao giờ mất nhạc!).
   - Bộ lọc âm thanh Warm TV EQ (tăng độ ấm cho loa Smart TV LG) + tự hạ âm êm ái khi cô Hoài My đọc câu hỏi.
   - Tích hợp Hộp Chọn Nhạc Nhanh (Jukebox Nhí) 1 chạm + Nhạc hiệu chiến thắng/nhận Huân Chương (NhacNen.chucMung()).
   - Sửa lỗi biểu tượng tắt tiếng (2 thẻ </svg>) ở bản cũ. Tuân thủ 100% ES5 cho Smart TV LG (Chrome 68). */
(function () {
  if (window.__nhacNen) return; window.__nhacNen = true;
  var me = document.currentScript, d = (me && me.dataset) || {}, GOC = (me && me.src ? me.src.replace(/nhac-nen\.js.*$/, "") : "/games/anh-chung/") + "nhac/";

  // Thời lượng vòng lặp cho 21 bài cắt sẵn (0 = lặp trọn bài liền mạch cho 7 bài mới full-track)
  var VONG = {
    "8bitboss": 0, "runamok": 0, "jaunty": 0, "fuzzball": 0, "pixelpolka": 0, "adventure": 0, "sillyfun": 0,
    "beach": 96.0, "boss": 57.3134, "bossa": 82.2868, "carefree": 60.0003, "cheery": 65.8807,
    "easylemon": 99.5122, "elevator": 81.9512, "gameshow": 95.9999, "gocart": 50.1058, "guzheng": 79.7028,
    "jingle": 64.0, "monkeys": 126.6667, "pixelland": 58.4361, "riley": 98.8263, "scurvy": 96.0009,
    "shenyang": 88.6154, "sneaky": 66.2069, "sunny": 41.8722, "upbeat": 76.0975, "wallpaper": 82.5806, "winner": 96.0
  };

  // Dự phòng tự động nếu 1 trong 7 bản nhạc mới chưa kịp tải về kho
  var DU_PHONG = {
    "8bitboss": "boss", "runamok": "winner", "jaunty": "monkeys",
    "fuzzball": "riley", "pixelpolka": "carefree", "adventure": "wallpaper", "sillyfun": "sneaky"
  };

  // Phân phối nhạc sôi động, hợp không khí từng trò chơi
  var BAI = {
    "boss-cuoi-tuan": "8bitboss",
    "phat-den": "runamok",
    "dua-xe": "runamok",
    "lucas-racing": "upbeat",
    "dua-thuyen": "scurvy",
    "lucie-lucas": "jaunty",
    "tho-mo-nhi": "jaunty",
    "nong-trai": "fuzzball",
    "phat-qua": "pixelpolka",
    "pho-cho-nhi": "pixelpolka",
    "dao-kho-bau-toan-hoc": "adventure",
    "on-thi-hk1": "adventure",
    "duoi-hinh-bat-chu": "sillyfun",
    "ky-nang": "sillyfun",
    "fun-for-flyers": "cheery",
    "rung-chuong-vang": "gameshow",
    "sach-truyen": "sunny",
    "cua-hang": "fuzzball",
    "hoi-lang-ca-dao": "guzheng",
    "hoi-cho-tet": "shenyang"
  };

  // Danh sách tuyển chọn trong Hộp Nhạc Jukebox Nhí
  var JUKEBOX = [
    { ma: "auto", ten: "Tự động theo game", icon: "✨" },
    { ma: "jaunty", ten: "Phiêu Lưu Nintendo", icon: "🍄" },
    { ma: "8bitboss", ten: "Đánh Boss Siêu Ngầu", icon: "⚔️" },
    { ma: "runamok", ten: "Rượt Đuổi Vui Nhộn", icon: "⚽" },
    { ma: "fuzzball", ten: "Nông Trại & Thú Cưng", icon: "🐾" },
    { ma: "pixelpolka", ten: "Lễ Hội Sôi Động", icon: "🎪" },
    { ma: "adventure", ten: "Chinh Phục Kho Báu", icon: "💎" },
    { ma: "sillyfun", ten: "Học Vui Nhí Nhảnh", icon: "🎉" },
    { ma: "shenyang", ten: "Hội Xuân Tết Việt", icon: "🏮" },
    { ma: "jingle", ten: "Đêm Đông Giáng Sinh", icon: "🎄" }
  ];

  var nay = new Date(), th = nay.getMonth() + 1, game = (/\/games\/([^\/]+)\//.exec(location.pathname) || [])[1];
  var baiMacDinh = d.bai || BAI[game] || (th === 12 && nay.getDate() >= 18 && nay.getDate() <= 26 ? "jingle" : "jaunty");
  if (game === "phat-qua") {
    if (th === 12) baiMacDinh = "jingle";
    else if (th <= 2) baiMacDinh = "shenyang";
    else baiMacDinh = "pixelpolka";
  }

  var uaThich = "auto";
  try { uaThich = localStorage.getItem("nhacNen_bai") || "auto"; } catch (e) {}
  var bai = (uaThich && uaThich !== "auto" && VONG[uaThich] !== undefined) ? uaThich : baiMacDinh;

  var NGOAI = d.ngoai === "1";
  var AM = game === "sach-truyen" ? 0.19 : 0.40;
  var NHO = game === "sach-truyen" ? 0.05 : 0.09;
  var TV = window.CHE_DO_TV || /Web0S|webOS|SmartTV|SMART-TV|Tizen|NetCast|BRAVIA|HbbTV/i.test(navigator.userAgent || "");
  var ctx, out, eq, nguon = null, kho = {}, on = true, muon = false, hen = null, nho = null, daGoi = false;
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

  function canh() {
    if (!ctx || !out || document.hidden || ctx.state !== "running") return;
    var g = coGiong(); if (g === nho) return; nho = g;
    out.gain.cancelScheduledValues(ctx.currentTime);
    out.gain.setTargetAtTime(g ? NHO : AM, ctx.currentTime, g ? 0.07 : 0.35);
  }

  function taoAudioCtx() {
    if (ctx) return true;
    var AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return false;
    ctx = new AC();
    out = ctx.createGain();
    out.gain.value = 0.0001;
    // Bộ lọc làm ấm loa Smart TV LG (nâng nhẹ âm trầm 160Hz, nghe đầy đặn hơn rõ rệt)
    if (ctx.createBiquadFilter) {
      eq = ctx.createBiquadFilter();
      eq.type = "lowshelf";
      eq.frequency.value = 160;
      eq.gain.value = 2.6;
      out.connect(eq);
      eq.connect(ctx.destination);
    } else {
      out.connect(ctx.destination);
    }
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
        nguon.loopStart = 0.2;
        nguon.loopEnd = 0.2 + vLen;
        nguon.start(0, 0.25);
      } else {
        nguon.loopStart = 0;
        nguon.loopEnd = b.duration;
        nguon.start(0, 0);
      }
      nguon.connect(out);
      out.gain.cancelScheduledValues(ctx.currentTime);
      out.gain.setValueAtTime(0.0001, ctx.currentTime);
      nho = null; canh();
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

  // Nhạc hiệu kèn + chuông vàng ăn mừng thắng màn / mở Huân Huy Chương!
  function chucMung() {
    try {
      if (!taoAudioCtx()) return;
      if (ctx.state !== "running" && ctx.resume) ctx.resume().catch(function () {});
      var now = ctx.currentTime + 0.02;
      var notes = [523.25, 659.25, 783.99, 1046.5, 1318.51];
      for (var i = 0; i < notes.length; i++) {
        var osc = ctx.createOscillator();
        var g = ctx.createGain();
        osc.type = i === notes.length - 1 ? "triangle" : "sine";
        osc.frequency.setValueAtTime(notes[i], now + i * 0.085);
        g.gain.setValueAtTime(0.001, now + i * 0.085);
        g.gain.linearRampToValueAtTime(0.22, now + i * 0.085 + 0.02);
        g.gain.exponentialRampToValueAtTime(0.001, now + i * 0.085 + (i === notes.length - 1 ? 0.55 : 0.24));
        osc.connect(g);
        g.connect(ctx.destination);
        osc.start(now + i * 0.085);
        osc.stop(now + i * 0.085 + 0.6);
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

  // Cụm nút Nhạc + Đổi bài Jukebox Nhí gọn đẹp, không đè đồng hồ
  var viTri = d.vitri || "left:14px;bottom:14px";
  if (/right\s*:/i.test(viTri) && /bottom\s*:\s*1\dpx/i.test(viTri) && game) viTri = viTri.replace(/bottom\s*:\s*\d+px/i, "bottom:58px");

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
  btnChon.title = "Đổi bài nhạc cực cuốn";
  btnChon.setAttribute("aria-label", "Đổi bài nhạc nền");
  btnChon.style.cssText = "height:34px;padding:0 10px;border-radius:999px;border:2px solid #f7c948;background:rgba(30,15,60,.88);color:#fff;font:800 12px/1 'Baloo 2',system-ui,sans-serif;cursor:pointer;touch-action:manipulation;box-shadow:0 3px 0 rgba(0,0,0,.35);";
  btnChon.textContent = "🎵 Đổi nhạc";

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
    pop.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;z-index:99997;background:rgba(15,23,42,.72);display:flex;align-items:center;justify-content:center;padding:14px;font-family:'Baloo 2',system-ui,sans-serif;";
    var html = '<div style="background:#0f172a;color:#fff;max-width:460px;width:100%;border-radius:24px;padding:18px;border:3px solid #facc15;box-shadow:0 12px 0 rgba(0,0,0,.35);">' +
      '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">' +
        '<div style="font-size:20px;font-weight:900;color:#fde047;">🎵 Hộp Nhạc Cực Cuốn</div>' +
        '<button id="ll-jb-close" type="button" style="border:0;background:#ef4444;color:#fff;font-weight:800;border-radius:10px;padding:5px 12px;cursor:pointer;">Đóng</button>' +
      '</div>' +
      '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">';
    for (var i = 0; i < JUKEBOX.length; i++) {
      var it = JUKEBOX[i];
      var active = (it.ma === "auto" && uaThich === "auto") || (it.ma === uaThich);
      html += '<button type="button" data-jb="' + it.ma + '" style="text-align:left;padding:9px 11px;border-radius:14px;border:2px solid ' + (active ? "#fde047" : "#334155") + ';background:' + (active ? "#312e81" : "#1e293b") + ';color:#fff;font:800 14px/1.2 inherit;cursor:pointer;">' + it.icon + ' ' + it.ten + '</button>';
    }
    html += '</div><div style="margin-top:10px;font-size:12px;color:#94a3b8;text-align:center;">Nhạc miễn phí bản quyền CC BY 4.0 — Kevin MacLeod (incompetech.com)</div></div>';
    pop.innerHTML = html;
    pop.onclick = function (ev) {
      if (ev.target === pop) { pop.parentNode.removeChild(pop); return; }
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
