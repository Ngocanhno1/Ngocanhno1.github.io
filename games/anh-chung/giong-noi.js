/* Giọng đọc đồng bộ cho mọi game & Sách Truyện Lucie & Lucas (Bản vá V25 — Tối ưu tuyệt đối TV LG webOS & iPhone/iPad Safari).
   - 100% ES5, không regex lookbehind.
   - Dùng DUY NHẤT 1 thẻ <audio> tái sử dụng (sharedAu) đã mở khóa ở chạm đầu tiên để iPhone/iPad/TV LG KHÔNG BAO GIỜ bị NotAllowedError giữa các câu hay khi tự lật trang truyện.
   - Tự cứu toàn bộ AudioContext trên iOS/iPadOS khi bị Safari chuyển sang trạng thái "interrupted" hoặc "suspended" (hết mất tiếng khi khóa màn hình / chuyển app / chồng thành phần).
   - Có watchdog chống treo MP3 & chống treo speechSynthesis để không bao giờ kẹt trạng thái đang đọc.
   - Ưu tiên tuyệt đối giọng Hoài My (danh-sach.json); dự phòng giong.json nếu câu chưa kịp sinh MP3 Hoài My.
*/
(function () {
  var me = document.currentScript;
  var ROOT_AC = me ? me.src.replace(/giong-noi\.js.*$/, "") : "/games/anh-chung/";
  var BASE = ROOT_AC + "giong/";
  var SILENT_WAV = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";

  // 0. Bộ cứu AudioContext toàn cục (vá triệt để lỗi "interrupted" trên iPhone/iPad Safari & LG TV cho mọi game)
  (function caiBoCuuAudioContext() {
    if (window.__llAudioGuard) return;
    window.__llAudioGuard = true;
    var ctxList = [];

    function dangKyCtx(c) {
      if (!c) return c;
      if (ctxList.indexOf(c) === -1) {
        ctxList.push(c);
        if (ctxList.length > 16) ctxList.shift();
      }
      return c;
    }

    function bocAC(name) {
      var Orig = window[name];
      if (!Orig || Orig.__llWrapped) return;
      function WrappedAC(opts) {
        var inst = arguments.length ? new Orig(opts) : new Orig();
        return dangKyCtx(inst);
      }
      WrappedAC.prototype = Orig.prototype;
      WrappedAC.__llWrapped = true;
      try { window[name] = WrappedAC; } catch (e) {}
    }
    bocAC("AudioContext");
    bocAC("webkitAudioContext");

    function khoiPhucTatCaCtx() {
      if (document.hidden) return;
      for (var i = ctxList.length - 1; i >= 0; i--) {
        var c = ctxList[i];
        if (!c || c.state === "closed") { ctxList.splice(i, 1); continue; }
        if (c.state !== "running" && typeof c.resume === "function") {
          try { var p = c.resume(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
        }
      }
    }

    window.__llKhoiPhucAmThanh = khoiPhucTatCaCtx;
    ["pointerdown", "touchstart", "touchend", "click", "keydown"].forEach(function (ev) {
      document.addEventListener(ev, khoiPhucTatCaCtx, { capture: true, passive: true });
    });
    document.addEventListener("visibilitychange", function () {
      if (!document.hidden) setTimeout(khoiPhucTatCaCtx, 120);
    });
    window.addEventListener("pageshow", function () {
      setTimeout(khoiPhucTatCaCtx, 120);
    });
  })();

  // Tự nạp CSS/JS tối ưu TV & Mobile (không nạp hoat-hinh-truyen.js ngoài Sách Truyện / Trường Kỹ Năng để tránh 404)
  (function napBoToiUu() {
    try {
      var head = document.head || document.documentElement;
      if (head && !document.querySelector('link[href*="toi-uu-tv-muot.css"]')) {
        var lk = document.createElement("link");
        lk.rel = "stylesheet";
        lk.href = ROOT_AC + "toi-uu-tv-muot.css?v=20261210";
        head.appendChild(lk);
      }
      if (head && !window.__toiUuTvMuot && !document.querySelector('script[src*="toi-uu-tv-muot.js"]')) {
        var sc1 = document.createElement("script");
        sc1.src = ROOT_AC + "toi-uu-tv-muot.js?v=20261210";
        sc1.defer = true;
        head.appendChild(sc1);
      }
      if (head && !window.AmThanhChung && !document.querySelector('script[src*="am-thanh-chung.js"]')) {
        var sc2 = document.createElement("script");
        sc2.src = ROOT_AC + "am-thanh-chung.js?v=20261210";
        sc2.defer = true;
        head.appendChild(sc2);
      }
      if (head && /sach-truyen/i.test(location.href) && !window.__danhDauTruyenDaDoc && !document.querySelector('script[src*="danh-dau-truyen-da-doc.js"]')) {
        var sc3 = document.createElement("script");
        sc3.src = ROOT_AC + "danh-dau-truyen-da-doc.js?v=20261210";
        sc3.defer = true;
        head.appendChild(sc3);
      }
      if (head && !window.__traiNghiemChung && !document.querySelector('script[src*="trai-nghiem-chung.js"]')) {
        var scUx = document.createElement("script");
        scUx.src = ROOT_AC + "trai-nghiem-chung.js?v=20261210";
        scUx.defer = true;
        head.appendChild(scUx);
      }
      if (head && /(sach-truyen|ky-nang)/i.test(location.href) && !window.__hoatHinhTruyenV6 && !document.querySelector('script[src*="hoat-hinh-truyen.js"]')) {
        var scHH = document.createElement("script");
        scHH.src = ROOT_AC + "hoat-hinh-truyen.js?v=20261210";
        scHH.defer = true;
        head.appendChild(scHH);
      }
    } catch (e) {}
  })();

  // Chuẩn hóa văn nói tiếng Việt (100% KHÔNG dùng lookbehind để chạy mượt trên mọi TV & iPhone)
  function chuanHoaVanNoi(text) {
    if (!text) return "";
    var s = String(text);
    if (s.normalize) s = s.normalize("NFC");
    s = s.replace(/(\d+)\s*[→➡]\s*(\d+)/g, "từ $1 đến $2");
    s = s.replace(/\s*[→➡]\s*/g, ", suy ra ");
    s = s.replace(/(\d+)\s*[–—]\s*(\d+)/g, "từ $1 đến $2");
    s = s.replace(/(\d+)\s*°\s*C\b/gi, "$1 độ xê");
    s = s.replace(/(\d+)\s*%/g, "$1 phần trăm");
    s = s.replace(/(\d+)\s*km\b/gi, "$1 ki lô mét");
    s = s.replace(/(\d+)\s*dm\b/gi, "$1 đề xi mét");
    s = s.replace(/(\d+)\s*cm\b/gi, "$1 xăng ti mét");
    s = s.replace(/(\d+)\s*mm\b/gi, "$1 mi li mét");
    s = s.replace(/(\d+)\s*kg\b/gi, "$1 ki lô gam");
    s = s.replace(/(\d+)\s*ml\b/gi, "$1 mi li lít");
    s = s.replace(/(\d+)\s*[×xX\*]\s*(\d+)/g, "$1 nhân $2");
    s = s.replace(/(\d+)\s*[÷:]\s*(\d+)/g, "$1 chia $2");
    s = s.replace(/(\d+)\s*\+\s*(\d+)/g, "$1 cộng $2");
    s = s.replace(/(\d+)\s*[\-−]\s*(\d+)/g, "$1 trừ $2");
    s = s.replace(/\s*=\s*\?/g, " bằng mấy?");
    s = s.replace(/\s*=\s*/g, " bằng ");
    s = s.replace(/\bLucie\b/gi, "Lu Xi");
    s = s.replace(/\bLucas\b/gi, "Lu Cát");
    s = s.replace(/\bCIECAS\b/gi, "Xi Cát");
    s = s.replace(/\bdo_kho\b/gi, "độ khó");
    s = s.replace(/\s+/g, " ").trim();
    return s;
  }
  window.chuanHoaVanNoi = chuanHoaVanNoi;

  var ss = window.speechSynthesis;
  if (!ss || window.__giongNoi) return;
  window.__giongNoi = true;
  window.GIONG_MOT = true;

  var CO = null, PHU = [], goc = { speak: ss.speak.bind(ss), cancel: ss.cancel.bind(ss) };
  var VN = /[àáâãèéêìíòóôõùúýăđĩũơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i;
  var CAT = /[.!?…;\n]+\s|\s[—–]\s/;

  // 1 thẻ Audio dùng chung duy nhất (tránh lỗi NotAllowedError trên iPhone/iPad Safari & giới hạn kênh TV LG)
  var sharedAu = window.__llSharedAudio || new Audio();
  try {
    sharedAu.preload = "auto";
    sharedAu.playsInline = true;
    sharedAu.setAttribute("playsinline", "");
    sharedAu.setAttribute("webkit-playsinline", "");
  } catch (e) {}
  window.__llSharedAudio = sharedAu;

  var daMoKhoaAudio = false;
  var dangMoKhoa = false;
  var choMoKhoa = null; // Lưu job bị chặn autoplay trước lần chạm đầu để tự phát ngay khi chạm

  function moKhoaSharedAudio() {
    if (window.__llKhoiPhucAmThanh) window.__llKhoiPhucAmThanh();
    if (choMoKhoa) {
      var pending = choMoKhoa;
      choMoKhoa = null;
      daMoKhoaAudio = true;
      if (hang === pending.job) {
        phatAudio(pending.job, pending.p, 1);
        return;
      }
    }
    if (daMoKhoaAudio || dangMoKhoa || dangDoc) return;
    dangMoKhoa = true;
    try {
      sharedAu.muted = true;
      sharedAu.src = SILENT_WAV;
      var pr = sharedAu.play();
      if (pr && pr.then) {
        pr.then(function () {
          try { if (!dangDoc) sharedAu.pause(); } catch (e) {}
          sharedAu.muted = false;
          daMoKhoaAudio = true;
          dangMoKhoa = false;
        }).catch(function () {
          sharedAu.muted = false;
          dangMoKhoa = false;
        });
      } else {
        sharedAu.muted = false;
        daMoKhoaAudio = true;
        dangMoKhoa = false;
      }
    } catch (e) {
      sharedAu.muted = false;
      dangMoKhoa = false;
    }
  }
  window.__llMoKhoaAmThanh = moKhoaSharedAudio;

  ["pointerdown", "touchstart", "touchend", "click", "keydown"].forEach(function (ev) {
    document.addEventListener(ev, moKhoaSharedAudio, { capture: true, passive: true });
  });

  // Ưu tiên 100% Hoài My (danh-sach.json); dự phòng cố định giong.json nếu câu chưa kịp sinh MP3 Hoài My
  var sanSang = Promise.all([
    fetch(BASE + "danh-sach.json?t=" + Math.floor(Date.now() / 300000), { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (a) { CO = {}; (a || []).forEach(function (k) { CO[k] = 1; }); })
      .catch(function () { CO = {}; }),
    fetch(BASE + "giong.json?t=" + Math.floor(Date.now() / 300000), { cache: "no-store" })
      .then(function (r) { return r.json(); })
      .then(function (o) {
        Object.keys(o || {}).forEach(function (thu) {
          var arr = (o[thu] && o[thu].co) || [];
          var m = {};
          arr.forEach(function (k) { m[k] = 1; });
          if (arr.length > 0) PHU.push({ thu: thu, co: m, n: arr.length });
        });
        PHU.sort(function (a, b) { return b.n - a.n; });
      })
      .catch(function () {})
  ]);

  function chuan(s) {
    if (s.normalize) s = s.normalize("NFC");
    return s.toLowerCase().replace(/["“”'‘’()\[\]«»*_]/g, "").replace(/\s+/g, " ")
      .replace(/^[\s.,!?…;:\-—–]+|[\s.,!?…;:\-—–]+$/g, "");
  }
  function ma(s) {
    var b = new TextEncoder().encode(s), h = 0x811c9dc5;
    for (var i = 0; i < b.length; i++) { h ^= b[i]; h = Math.imul(h, 0x01000193) >>> 0; }
    return ("00000000" + h.toString(16)).slice(-8);
  }
  function coChuSo(p) {
    return /[A-Za-z0-9àáâãèéêìíòóôõùúýăđĩũơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]/i.test(p);
  }

  function timFileChoCau(p) {
    var c1 = chuan(p), k1 = c1 ? ma(c1) : "";
    var p2 = chuanHoaVanNoi(p), c2 = chuan(p2), k2 = c2 ? ma(c2) : "";

    // 1. Ưu tiên tuyệt đối giọng chính Hoài My (danh-sach.json)
    if (k1 && CO && CO[k1]) return k1;
    if (k2 && CO && CO[k2]) return k2;

    // 2. Dự phòng cố định sang giong.json nếu câu chưa kịp sinh MP3 Hoài My (tránh mất tiếng)
    for (var i = 0; i < PHU.length; i++) {
      if (k1 && PHU[i].co[k1]) return PHU[i].thu + "/" + k1;
      if (k2 && PHU[i].co[k2]) return PHU[i].thu + "/" + k2;
    }
    return null;
  }

  var hang = null, dangDoc = false, dangPhat = null, luotCho = 0, henGio = null, henTre = null;
  function xoaHenGio() {
    if (henGio) { clearTimeout(henGio); henGio = null; }
    if (henTre) { clearTimeout(henTre); henTre = null; }
  }
  function goSuKienAudio() {
    try {
      sharedAu.onended = null;
      sharedAu.onerror = null;
      sharedAu.onplaying = null;
      sharedAu.ontimeupdate = null;
      sharedAu.onstalled = null;
    } catch (e) {}
  }
  function xong(job) {
    if (hang !== job) return;
    xoaHenGio();
    goSuKienAudio();
    choMoKhoa = null;
    hang = null; dangDoc = false; dangPhat = null;
    try { job.u.dispatchEvent(new Event("end")); } catch (e) {}
  }

  function phatAudio(job, p, thuLai) {
    if (hang !== job) return;
    xoaHenGio();
    goSuKienAudio();

    var au = sharedAu;
    dangPhat = au;
    var daXong = false;

    function datWatchdog(ms) {
      if (henGio) clearTimeout(henGio);
      henGio = setTimeout(function () {
        if (daXong || hang !== job) return;
        daXong = true;
        goSuKienAudio();
        try { au.pause(); } catch (e) {}
        if (thuLai > 0) {
          henTre = setTimeout(function () { phatAudio(job, p, thuLai - 1); }, 180);
        } else {
          doiMay(job, p.text);
        }
      }, ms);
    }

    au.muted = false;
    au.volume = job.u.volume == null ? 1 : job.u.volume;
    try { au.pause(); } catch (e) {}
    au.src = p.src;
    try { au.currentTime = 0; } catch (e) {}

    // Watchdog thông minh: 8 giây chờ bắt đầu phát, tự gia hạn mỗi khi tiến độ phát chạy
    datWatchdog(8000);

    au.onplaying = function () {
      if (daXong || hang !== job) return;
      daMoKhoaAudio = true;
      datWatchdog(10000);
    };
    au.ontimeupdate = function () {
      if (daXong || hang !== job) return;
      datWatchdog(8000);
    };
    au.onended = function () {
      if (daXong || hang !== job) return;
      daXong = true;
      goSuKienAudio();
      tiep(job);
    };
    au.onerror = function () {
      if (daXong || hang !== job) return;
      daXong = true;
      goSuKienAudio();
      if (thuLai > 0 && hang === job) {
        henTre = setTimeout(function () { phatAudio(job, p, thuLai - 1); }, 220);
      } else {
        doiMay(job, p.text);
      }
    };

    var pr;
    try { pr = au.play(); } catch (errSync) { pr = Promise.reject(errSync); }
    if (pr && pr.then) {
      pr.then(function () {
        daMoKhoaAudio = true;
      }).catch(function (err) {
        if (daXong || hang !== job) return;
        // Nếu trình duyệt chặn autoplay do người dùng chưa chạm màn hình lần nào: chờ cú chạm đầu tiên để phát giọng Hoài My
        if (err && err.name === "NotAllowedError" && !daMoKhoaAudio) {
          xoaHenGio();
          goSuKienAudio();
          choMoKhoa = { job: job, p: p };
          // Tự bỏ chờ sau 12s nếu không có thao tác để không kẹt trạng thái dangDoc
          henGio = setTimeout(function () {
            if (choMoKhoa && choMoKhoa.job === job) {
              choMoKhoa = null;
              xong(job);
            }
          }, 12000);
          return;
        }
        daXong = true;
        goSuKienAudio();
        if (thuLai > 0 && hang === job && (!err || err.name !== "NotAllowedError")) {
          henTre = setTimeout(function () { phatAudio(job, p, thuLai - 1); }, 220);
        } else {
          doiMay(job, p.text);
        }
      });
    }
  }

  function tiep(job) {
    if (hang !== job) return;
    xoaHenGio();
    if (!job.ds.length) return xong(job);
    var p = job.ds.shift();
    if (p.src) phatAudio(job, p, 2);
    else doiMay(job, p.text);
  }

  function doiMay(job, text) {
    if (hang !== job) return;
    xoaHenGio();
    var daQua = false;
    function boQua() {
      if (daQua || hang !== job) return;
      daQua = true;
      xoaHenGio();
      tiep(job);
    }
    // Watchdog chống treo cả đoạn nếu trình duyệt TV/iOS không bắn onend
    var ms = Math.max(3500, Math.min(16000, String(text || "").length * 130));
    henGio = setTimeout(boQua, ms);

    var u = new SpeechSynthesisUtterance(chuanHoaVanNoi(text)), o = job.u;
    u.lang = o.lang || "vi-VN";
    if (o.voice) u.voice = o.voice;
    else {
      try {
        var vs = ss.getVoices() || [];
        for (var vi = 0; vi < vs.length; vi++) {
          if (/hoai\s*my/i.test(vs[vi].name || "")) { u.voice = vs[vi]; break; }
        }
        if (!u.voice) {
          for (var vi2 = 0; vi2 < vs.length; vi2++) {
            if (/^vi/i.test(vs[vi2].lang)) { u.voice = vs[vi2]; break; }
          }
        }
      } catch (e) {}
    }
    u.rate = o.rate || 1;
    u.pitch = o.pitch || 1;
    u.volume = o.volume == null ? 1 : o.volume;
    u.onend = u.onerror = boQua;
    try { goc.speak(u); } catch (e) { boQua(); }
  }

  function thucHienDoc(u) {
    var raw = (u && u.text) || "", lang = (u && u.lang) || "";
    if (!CO || /^en/i.test(lang) || (!/^vi/i.test(lang) && !VN.test(raw))) return goc.speak(u);

    var ds = [], coFile = 0;
    raw.split(CAT).forEach(function (p) {
      p = p.trim();
      if (!p || !coChuSo(p)) return;
      var duongDan = timFileChoCau(p);
      if (duongDan) {
        /* TV_SINGLE_AUDIO_PATCH */ ds.push({ src: BASE + duongDan + ".mp3", text: p });
        coFile++;
      } else {
        ds.push({ text: p });
      }
    });

    if (!coFile) return goc.speak(u);
    ss.cancel();
    var job = { u: u, ds: ds }; hang = job; dangDoc = true;
    try { u.dispatchEvent(new Event("start")); } catch (e) {}
    tiep(job);
  }

  ss.speak = function (u) {
    var myLuot = ++luotCho;
    if (CO) return thucHienDoc(u);
    sanSang.then(function () {
      if (myLuot === luotCho) thucHienDoc(u);
    });
  };
  ss.cancel = function () {
    luotCho++;
    xoaHenGio();
    choMoKhoa = null;
    var j = hang; hang = null; dangDoc = false;
    goSuKienAudio();
    // Không xóa src + load() để giữ nguyên trạng thái đã mở khóa của sharedAu trên iPhone/iPad Safari
    try { if (dangPhat) { dangPhat.pause(); } } catch (e) {}
    dangPhat = null; goc.cancel();
    if (j) try { j.u.dispatchEvent(new Event("end")); } catch (e) {}
  };
  try {
    Object.defineProperty(ss, "speaking", {
      configurable: true,
      get: function () { return dangDoc || Object.getPrototypeOf(ss).__lookupGetter__("speaking").call(ss); }
    });
  } catch (e) {}

  // Khi quay lại tab từ màn hình khóa iPhone/iPad: nếu không còn phát thì giải phóng cờ dangDoc tránh kẹt
  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && dangDoc && dangPhat && dangPhat.paused && !choMoKhoa) {
      try {
        var pr = dangPhat.play();
        if (pr && pr.catch) pr.catch(function () { if (hang) xong(hang); });
      } catch (e) { if (hang) xong(hang); }
    }
  });
})();
