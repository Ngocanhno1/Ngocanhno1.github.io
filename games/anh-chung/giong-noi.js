/* Giọng đọc đồng bộ cho mọi game & Sách Truyện Lucie & Lucas (Bản vá V26 — Giải quyết triệt để lỗi mất tiếng khi phát video trên TV LG webOS & iPhone/iPad).
   - 100% ES5, không regex lookbehind.
   - TV LG webOS chỉ có 1 luồng media phần cứng (UMS) dùng chung cho <video> và <audio>: khi clip hoạt hình MP4 chạy/lặp, thẻ <audio> bị TV ngắt tiếng.
   - Bản V26 phát MP3 giọng Hoài My bằng Web Audio API (fetch -> decodeAudioData -> AudioBufferSourceNode) trên TV LG và các trang có clip hoạt hình (Sách Truyện, Trường Kỹ Năng): tách hoàn toàn khỏi luồng <video>, phát song song 100% ổn định, tải sẵn câu kế không bị hở khoảng lặng.
   - Dự phòng tự động sang 1 thẻ <audio> duy nhất (sharedAu) và speechSynthesis nếu cần.
   - Tự cứu toàn bộ AudioContext trên iPhone/iPad khi Safari chuyển sang "interrupted" / "suspended".
*/
(function () {
  var me = document.currentScript;
  var ROOT_AC = me ? me.src.replace(/giong-noi\.js.*$/, "") : "/games/anh-chung/";
  var BASE = ROOT_AC + "giong/";
  var SILENT_WAV = "data:audio/wav;base64,UklGRigAAABXQVZFZm10IBIAAAABAAEARKwAAIhYAQACABAAAABkYXRhAgAAAAEA";

  var UA = navigator.userAgent || "";
  var LA_TV = !!window.webOSSystem ||
    /Web0S|webOS|SmartTV|SMART-TV|Tizen|NetCast|BRAVIA|HbbTV|AFT|CrKey|Android TV|LG Browser/i.test(UA) ||
    /[?&]tv=1\b/i.test(location.search);
  var CO_VIDEO_TRUYEN = /(sach-truyen|ky-nang)/i.test(location.href);
  var DUNG_WEBAUDIO = !!(window.AudioContext || window.webkitAudioContext) && (LA_TV || CO_VIDEO_TRUYEN);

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

  // Tự nạp CSS/JS tối ưu TV & Mobile (chỉ nạp hoat-hinh-truyen.js trên Sách Truyện / Trường Kỹ Năng)
  (function napBoToiUu() {
    try {
      var head = document.head || document.documentElement;
      if (head && !document.querySelector('link[href*="toi-uu-tv-muot.css"]')) {
        var lk = document.createElement("link");
        lk.rel = "stylesheet";
        lk.href = ROOT_AC + "toi-uu-tv-muot.css?v=20270101v15";
        head.appendChild(lk);
      }
      if (head && !window.__toiUuTvMuot && !document.querySelector('script[src*="toi-uu-tv-muot.js"]')) {
        var sc1 = document.createElement("script");
        sc1.src = ROOT_AC + "toi-uu-tv-muot.js?v=20270101v15";
        sc1.defer = true;
        head.appendChild(sc1);
      }
      if (head && !window.AmThanhChung && !document.querySelector('script[src*="am-thanh-chung.js"]')) {
        var sc2 = document.createElement("script");
        sc2.src = ROOT_AC + "am-thanh-chung.js?v=20261216";
        sc2.defer = true;
        head.appendChild(sc2);
      }
      if (head && /sach-truyen/i.test(location.href) && !window.__danhDauTruyenDaDoc && !document.querySelector('script[src*="danh-dau-truyen-da-doc.js"]')) {
        var sc3 = document.createElement("script");
        sc3.src = ROOT_AC + "danh-dau-truyen-da-doc.js?v=20270101";
        sc3.defer = true;
        head.appendChild(sc3);
      }
      if (head && !window.__traiNghiemChung && !document.querySelector('script[src*="trai-nghiem-chung.js"]')) {
        var scUx = document.createElement("script");
        scUx.src = ROOT_AC + "trai-nghiem-chung.js?v=20270101v17";
        scUx.defer = true;
        head.appendChild(scUx);
      }
      if (head && CO_VIDEO_TRUYEN && !window.__hoatHinhTruyenV8 && !document.querySelector('script[src*="hoat-hinh-truyen.js"]')) {
        var scHH = document.createElement("script");
        scHH.src = ROOT_AC + "hoat-hinh-truyen.js?v=20270101";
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
  var CAT_VE = /:\s+/;

  // --- Kênh 1: Web Audio API cho TV LG & trang có Video (KHÔNG tranh luồng UMS với <video>) ---
  var voiceCtx = null;
  var voiceOut = null;
  var activeSrc = null;
  var activeGain = null;
  var bufCache = {};
  var bufKeys = [];
  var rawCache = {};
  var MAX_BUF = LA_TV ? 10 : 20;

  function layVoiceCtx() {
    if (!DUNG_WEBAUDIO) return null;
    if (!voiceCtx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return null;
      try {
        voiceCtx = new AC();
        // Tạo 1 chuỗi lọc EQ DUY NHẤT dùng chung suốt phiên (tránh rò rỉ BiquadFilterNode trên TV LG!)
        if (voiceCtx.createBiquadFilter) {
          var hp = voiceCtx.createBiquadFilter();
          hp.type = "highpass"; hp.frequency.value = 85;
          var pres = voiceCtx.createBiquadFilter();
          pres.type = "peaking"; pres.frequency.value = 2800; pres.Q.value = 1.1; pres.gain.value = 3.0;
          hp.connect(pres); pres.connect(voiceCtx.destination);
          voiceOut = hp;
        } else {
          voiceOut = voiceCtx.destination;
        }
      } catch (e) { return null; }
    }
    if (voiceCtx && voiceCtx.state !== "running" && voiceCtx.state !== "closed") {
      try { var p = voiceCtx.resume(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
    }
    return voiceCtx;
  }

  function decodeBuf(ctx, ab) {
    return new Promise(function (resolve, reject) {
      try {
        // Bản sao tránh detached ArrayBuffer trên một số WebKit cũ
        var copy = ab.slice ? ab.slice(0) : ab;
        var p = ctx.decodeAudioData(copy, resolve, reject);
        if (p && typeof p.then === "function") p.then(resolve, reject);
      } catch (e) { reject(e); }
    });
  }

  function taiVaGiaiMa(url) {
    if (bufCache[url]) return Promise.resolve(bufCache[url]);
    var ctx = layVoiceCtx();
    if (!ctx) return Promise.reject(new Error("no-webaudio"));
    var rawP = rawCache[url];
    if (!rawP) {
      rawP = fetch(url).then(function (r) {
        if (!r.ok) throw new Error("HTTP " + r.status);
        return r.arrayBuffer();
      });
      rawCache[url] = rawP;
    }
    return rawP.then(function (ab) {
      return decodeBuf(ctx, ab);
    }).then(function (audioBuf) {
      delete rawCache[url];
      bufCache[url] = audioBuf;
      bufKeys.push(url);
      if (bufKeys.length > MAX_BUF) {
        var oldK = bufKeys.shift();
        delete bufCache[oldK];
      }
      return audioBuf;
    }, function (err) {
      delete rawCache[url];
      throw err;
    });
  }

  function taiTruocCauKe(job) {
    if (!DUNG_WEBAUDIO || !job || !job.ds || !job.ds.length) return;
    var nextP = job.ds[0];
    if (nextP && nextP.src && !bufCache[nextP.src] && !rawCache[nextP.src]) {
      taiVaGiaiMa(nextP.src).catch(function () {});
    }
  }

  function dungWebAudio() {
    if (activeSrc) {
      try { activeSrc.onended = null; activeSrc.stop(0); } catch (e) {}
      try { activeSrc.disconnect(); } catch (e) {}
      activeSrc = null;
    }
    if (activeGain) {
      try { activeGain.disconnect(); } catch (e) {}
      activeGain = null;
    }
  }

  // --- Kênh 2: 1 thẻ Audio dùng chung duy nhất (dự phòng & cho game không có video) ---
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
  var choMoKhoa = null;

  function moKhoaSharedAudio() {
    if (window.__llKhoiPhucAmThanh) window.__llKhoiPhucAmThanh();
    if (DUNG_WEBAUDIO) layVoiceCtx();
    if (choMoKhoa) {
      var pending = choMoKhoa;
      choMoKhoa = null;
      daMoKhoaAudio = true;
      if (hang === pending.job) {
        if (pending.webAudio) phatWebAudio(pending.job, pending.p, 1);
        else phatAudio(pending.job, pending.p, 1);
        return;
      }
    }
    // Trên TV LG có video truyện, KHÔNG chạm vào sharedAu (<audio>) khi đã dùng Web Audio để tránh tranh luồng UMS
    if (DUNG_WEBAUDIO && LA_TV) { daMoKhoaAudio = true; return; }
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

    if (k1 && CO && CO[k1]) return k1;
    if (k2 && CO && CO[k2]) return k2;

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
    dungWebAudio();
    choMoKhoa = null;
    hang = null; dangDoc = false; window.__dangDocGiong = false; dangPhat = null;
    try { job.u.dispatchEvent(new Event("end")); } catch (e) {}
  }

  // Phát MP3 qua Web Audio API (tách hoàn toàn khỏi bộ giải mã <video> trên TV LG!)
  function phatWebAudio(job, p, thuLai) {
    if (hang !== job) return;
    xoaHenGio();
    dungWebAudio();

    var ctx = layVoiceCtx();
    if (!ctx) { phatAudio(job, p, thuLai); return; }

    var daXong = false;
    // Watchdog 9s chờ tải + giải mã
    henGio = setTimeout(function () {
      if (daXong || hang !== job) return;
      daXong = true;
      dungWebAudio();
      if (thuLai > 0) {
        henTre = setTimeout(function () { phatWebAudio(job, p, thuLai - 1); }, 200);
      } else {
        phatAudio(job, p, 1);
      }
    }, 9000);

    taiVaGiaiMa(p.src).then(function (audioBuf) {
      if (daXong || hang !== job) return;
      var resumeP = (ctx.state !== "running" && ctx.resume) ? ctx.resume().catch(function () {}) : Promise.resolve();
      return resumeP.then(function () {
        if (daXong || hang !== job) return;
        if (ctx.state !== "running" && !daMoKhoaAudio) {
          // Trình duyệt chưa mở khóa AudioContext trước lần chạm đầu -> chờ cú chạm đầu
          xoaHenGio();
          choMoKhoa = { job: job, p: p, webAudio: true };
          henGio = setTimeout(function () {
            if (choMoKhoa && choMoKhoa.job === job) { choMoKhoa = null; xong(job); }
          }, 12000);
          return;
        }
        daMoKhoaAudio = true;
        var src = ctx.createBufferSource();
        var gain = ctx.createGain();
        src.buffer = audioBuf;
        gain.gain.value = job.u.volume == null ? 1 : job.u.volume;
        src.connect(gain);
        gain.connect(voiceOut || ctx.destination);
        activeSrc = src;
        activeGain = gain;

        // Tải trước & giải mã sẵn câu kế tiếp trong lúc câu này đang đọc -> nối câu mượt tức thì
        taiTruocCauKe(job);

        // Watchdog chuẩn xác theo đúng độ dài bản ghi âm + 3 giây dự phòng
        var durMs = Math.max(2500, Math.round((audioBuf.duration || 4) * 1000) + 3000);
        if (henGio) clearTimeout(henGio);
        henGio = setTimeout(function () {
          if (daXong || hang !== job) return;
          daXong = true;
          dungWebAudio();
          tiep(job);
        }, durMs);

        src.onended = function () {
          if (daXong || hang !== job) return;
          daXong = true;
          xoaHenGio();
          dungWebAudio();
          tiep(job);
        };
        src.start(0);
      });
    }).catch(function () {
      if (daXong || hang !== job) return;
      daXong = true;
      xoaHenGio();
      dungWebAudio();
      if (thuLai > 0 && hang === job) {
        henTre = setTimeout(function () { phatWebAudio(job, p, thuLai - 1); }, 200);
      } else {
        // Dự phòng sang <audio> rồi sang speechSynthesis nếu Web Audio lỗi
        phatAudio(job, p, 1);
      }
    });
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
        if (err && err.name === "NotAllowedError" && !daMoKhoaAudio) {
          xoaHenGio();
          goSuKienAudio();
          choMoKhoa = { job: job, p: p, webAudio: false };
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
    if (p.src) {
      if (DUNG_WEBAUDIO) phatWebAudio(job, p, 2);
      else phatAudio(job, p, 2);
    } else {
      doiMay(job, p.text, p.en);
    }
  }

  function doiMay(job, text, forceEn) {
    if (hang !== job) return;
    xoaHenGio();
    var daQua = false;
    function boQua() {
      if (daQua || hang !== job) return;
      daQua = true;
      xoaHenGio();
      tiep(job);
    }
    var ms = Math.max(3500, Math.min(16000, String(text || "").length * 130));
    henGio = setTimeout(boQua, ms);

    var laEn = !!forceEn || /^en/i.test((job.u && job.u.lang) || "");
    var u = new SpeechSynthesisUtterance(laEn ? String(text || "") : chuanHoaVanNoi(text)), o = job.u;
    u.lang = laEn ? "en-US" : (o.lang || "vi-VN");
    if (o.voice && !laEn) u.voice = o.voice;
    else {
      try {
        var vs = ss.getVoices() || [];
        if (laEn) {
          for (var ve0 = 0; ve0 < vs.length; ve0++) {
            if (/jenny|samantha|aria|google us english/i.test(vs[ve0].name || "")) { u.voice = vs[ve0]; break; }
          }
          if (!u.voice) {
            for (var ve1 = 0; ve1 < vs.length; ve1++) {
              if (/^en[-_]US/i.test(vs[ve1].lang)) { u.voice = vs[ve1]; break; }
            }
          }
        } else {
          for (var vi = 0; vi < vs.length; vi++) {
            if (/hoai\s*my/i.test(vs[vi].name || "")) { u.voice = vs[vi]; break; }
          }
          if (!u.voice) {
            for (var vi2 = 0; vi2 < vs.length; vi2++) {
              if (/^vi/i.test(vs[vi2].lang)) { u.voice = vs[vi2]; break; }
            }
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

  // Doc trang thai Tu Doc Toan Bo Chu tu cau hinh Bo Me (mac dinh BAT = true!)
  function docCaiDatTuDoc() {
    try {
      var cfg = JSON.parse(localStorage.getItem("ll_bome_cfg") || "null");
      if (cfg && cfg.tuDocChu === false) return false;
    } catch (e) {}
    return true;
  }
  window.__llTuDocChu = docCaiDatTuDoc();

  var cachedViVoice = null, cachedEnVoice = null;
  function capNhatKhoGiong() {
    try {
      var vs = ss.getVoices ? (ss.getVoices() || []) : [];
      var i;
      cachedViVoice = null; cachedEnVoice = null;
      for (i = 0; i < vs.length; i++) {
        if (/hoai\s*my/i.test(vs[i].name || "")) { cachedViVoice = vs[i]; break; }
      }
      if (!cachedViVoice) {
        for (i = 0; i < vs.length; i++) {
          if (/google.*tiếng việt|nam\s*minh|an\s*online/i.test(vs[i].name || "")) { cachedViVoice = vs[i]; break; }
        }
      }
      if (!cachedViVoice) {
        for (i = 0; i < vs.length; i++) {
          if (/^vi/i.test(vs[i].lang || "")) { cachedViVoice = vs[i]; break; }
        }
      }
      for (i = 0; i < vs.length; i++) {
        if (/jenny|samantha|aria|google us english/i.test(vs[i].name || "")) { cachedEnVoice = vs[i]; break; }
      }
      if (!cachedEnVoice) {
        for (i = 0; i < vs.length; i++) {
          if (/^en[-_]US/i.test(vs[i].lang || "")) { cachedEnVoice = vs[i]; break; }
        }
      }
    } catch (e) {}
  }
  capNhatKhoGiong();
  try {
    if (ss.addEventListener) ss.addEventListener("voiceschanged", capNhatKhoGiong);
    else ss.onvoiceschanged = capNhatKhoGiong;
  } catch (e) {}

  function chuanBiGiongMay(u, forceEn) {
    if (!u) return u;
    var laEn = !!forceEn || /^en/i.test(u.lang || "");
    if (!cachedViVoice && !cachedEnVoice) capNhatKhoGiong();
    u.lang = laEn ? "en-US" : "vi-VN";
    if (!laEn && u.text) {
      try { u.text = chuanHoaVanNoi(u.text); } catch (e) {}
    }
    if (laEn) {
      if (cachedEnVoice) u.voice = cachedEnVoice;
    } else {
      if (cachedViVoice) u.voice = cachedViVoice;
    }
    return u;
  }

  function thucHienDoc(u) {
    var raw = (u && u.text) || "", lang = (u && u.lang) || "";
    var isEnLang = /^en/i.test(lang);
    if (!CO) { chuanBiGiongMay(u, isEnLang); return goc.speak(u); }

    var ds = [], coFile = 0;
    function themManh(p, laTiengAnh) {
      p = String(p || "").trim();
      if (!p || !coChuSo(p)) return;
      var duongDan = timFileChoCau(p);
      if (duongDan) {
        /* TV_SINGLE_AUDIO_PATCH */ ds.push({ src: BASE + duongDan + ".mp3", text: p, en: !!laTiengAnh });
        coFile++;
        return;
      }
      // Tach theo dau hai cham hoac trich dan Tieng Anh de ghep MP3 Hoai My + Jenny Neural (khong im tieng tren TV LG!)
      var ve = p.split(CAT_VE).filter(coChuSo);
      if (ve.length > 1) {
        var vt = ve.map(timFileChoCau);
        if (vt.some(Boolean)) {
          ve.forEach(function (vStr, vi) {
            if (vt[vi]) { ds.push({ src: BASE + vt[vi] + ".mp3", text: vStr }); coFile++; }
            else ds.push({ text: vStr, en: !!laTiengAnh });
          });
          return;
        }
      }
      // Tach doan trich dan Tieng Anh trong ngoac kep/ngoac don (vd: Tu 'elephant' nghia la gi?)
      var mQ = p.match(/^(.*?)['"“]([A-Za-z][A-Za-z0-9\s\-!?.,']{1,45})['"”](.*)$/);
      if (mQ) {
        var truoc = mQ[1].trim(), giua = mQ[2].trim(), sau = mQ[3].trim();
        var kTruoc = truoc ? timFileChoCau(truoc) : null;
        var kGiua = giua ? timFileChoCau(giua) : null;
        var kSau = sau ? timFileChoCau(sau) : null;
        if (kTruoc || kGiua || kSau) {
          if (truoc) { if (kTruoc) { ds.push({ src: BASE + kTruoc + ".mp3", text: truoc }); coFile++; } else ds.push({ text: truoc, en: false }); }
          if (giua) { if (kGiua) { ds.push({ src: BASE + kGiua + ".mp3", text: giua, en: true }); coFile++; } else ds.push({ text: giua, en: true }); }
          if (sau) { if (kSau) { ds.push({ src: BASE + kSau + ".mp3", text: sau }); coFile++; } else ds.push({ text: sau, en: false }); }
          return;
        }
      }
      // Không bao giờ tự chuyển câu tiếng Việt sang giọng auto/Anh nếu không phải môn Tiếng Anh!
      ds.push({ text: p, en: !!laTiengAnh });
    }

    raw.split(CAT).forEach(function (p) { themManh(p, isEnLang); });

    if (!coFile) { chuanBiGiongMay(u, isEnLang); return goc.speak(u); }
    ss.cancel();
    var job = { u: u, ds: ds }; hang = job; dangDoc = true; window.__dangDocGiong = true;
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
    var j = hang; hang = null; dangDoc = false; window.__dangDocGiong = false;
    goSuKienAudio();
    dungWebAudio();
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

  document.addEventListener("visibilitychange", function () {
    if (!document.hidden && dangDoc && !choMoKhoa) {
      if (voiceCtx && voiceCtx.state !== "running" && voiceCtx.state !== "closed") {
        try { var pv = voiceCtx.resume(); if (pv && pv.catch) pv.catch(function () {}); } catch (e) {}
      }
      if (dangPhat && dangPhat.paused && !activeSrc) {
        try {
          var pr = dangPhat.play();
          if (pr && pr.catch) pr.catch(function () { if (hang) xong(hang); });
        } catch (e) { if (hang) xong(hang); }
      }
    }
  });
})();
