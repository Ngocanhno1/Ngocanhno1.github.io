/* Nhạc Nền Cổ Tích Thay Đổi Tự Động Theo Tâm Trạng Cảnh (#4)
   Thuần Web Audio API · Thuần ES5 · An toàn 100% Smart TV LG (Chrome 68)
   - 5 bộ âm sắc: Sáo Trúc & Đàn Tranh (lang_que/tre_xanh/rung_xanh), Trống Trận Hào Hùng (chien_tran/anh_hung),
     Đàn Hạc Đại Dương (bien_song), Hội Làng Chuông Tiên (le_hoi/bau_troi), Hộp Nhạc Ru Ngủ (dem_trang / giờ ngủ).
   - Tự giảm âm lượng xuống 22% khi giọng Hoài My đang kể, rồi nâng êm lên khi ngắt câu. */
(function (root) {
  "use strict";

  var ac = null;
  var masterGain = null;
  var timer = null;
  var isOn = true;
  var curMood = "lang_que";
  var sleepMode = false;
  var step = 0;
  var unlocked = false;

  // Tần số nốt nhạc chuẩn (Hz)
  var N = {
    C3: 130.81, D3: 146.83, E3: 164.81, G3: 196.00, A3: 220.00,
    C4: 261.63, D4: 293.66, E4: 329.63, F4: 349.23, G4: 392.00, A4: 440.00, B4: 493.88,
    C5: 523.25, D5: 587.33, E5: 659.25, F5: 698.46, G5: 783.99, A5: 880.00, B5: 987.77,
    C6: 1046.50, D6: 1174.66, E6: 1318.51
  };

  var THEMES = {
    lang_que: {
      ten: "🎋 Sáo Trúc",
      ms: 520,
      wave: "sine",
      bassWave: "triangle",
      vol: 0.11,
      mel: [N.C5, N.D5, N.E5, N.G5, N.A5, N.G5, N.E5, N.D5, N.E5, N.G5, N.C6, N.A5, N.G5, N.E5, N.D5, N.C5],
      bass: [N.C3, 0, N.G3, 0, N.A3, 0, N.E3, 0, N.C3, 0, N.G3, 0, N.D3, 0, N.G3, 0]
    },
    chien_tran: {
      ten: "🥁 Hào Hùng",
      ms: 330,
      wave: "triangle",
      bassWave: "sawtooth",
      vol: 0.13,
      drum: true,
      mel: [N.D5, 0, N.A4, N.D5, N.F5, N.E5, N.D5, N.A4, N.D5, N.F5, N.A5, N.G5, N.F5, N.E5, N.D5, 0],
      bass: [N.D3, N.D3, N.A3, 0, N.D3, N.D3, N.A3, 0, N.D3, N.D3, N.G3, 0, N.A3, N.A3, N.D3, 0]
    },
    bien_song: {
      ten: "🌊 Đàn Hạc",
      ms: 420,
      wave: "sine",
      bassWave: "sine",
      vol: 0.11,
      harp: true,
      mel: [N.A4, N.C5, N.E5, N.A5, N.G5, N.E5, N.C5, N.E5, N.F4, N.A4, N.C5, N.F5, N.E5, N.C5, N.A4, N.G4],
      bass: [N.A3, 0, 0, 0, N.E3, 0, 0, 0, N.D3, 0, 0, 0, N.E3, 0, 0, 0]
    },
    le_hoi: {
      ten: "🏮 Hội Làng",
      ms: 380,
      wave: "triangle",
      bassWave: "sine",
      vol: 0.12,
      mel: [N.G4, N.B4, N.D5, N.G5, N.E5, N.G5, N.A5, N.G5, N.D5, N.E5, N.G5, N.B5, N.A5, N.G5, N.E5, N.D5],
      bass: [N.G3, 0, N.D3, 0, N.C3, 0, N.G3, 0, N.D3, 0, N.G3, 0, N.C3, 0, N.D3, 0]
    },
    dem_trang: {
      ten: "🌙 Ru Ngủ",
      ms: 680,
      wave: "sine",
      bassWave: "sine",
      vol: 0.085,
      lullaby: true,
      mel: [N.E5, N.G5, N.C6, N.G5, N.E5, 0, N.D5, N.G5, N.B5, N.G5, N.D5, 0, N.C5, N.E5, N.G5, N.C5],
      bass: [N.C3, 0, 0, 0, N.G3, 0, 0, 0, N.A3, 0, 0, 0, N.G3, 0, 0, 0]
    }
  };

  function mapMood(m) {
    if (sleepMode) return "dem_trang";
    if (m === "chien_tran" || m === "anh_hung") return "chien_tran";
    if (m === "bien_song") return "bien_song";
    if (m === "le_hoi" || m === "bau_troi") return "le_hoi";
    if (m === "dem_trang") return "dem_trang";
    return "lang_que";
  }

  function moCtx() {
    if (!ac) {
      var AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return null;
      try {
        ac = new AC();
        masterGain = ac.createGain();
        masterGain.gain.value = 0.001;
        masterGain.connect(ac.destination);
      } catch (e) { ac = null; return null; }
    }
    if (ac && ac.state !== "running" && ac.resume) {
      try { var p = ac.resume(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
    }
    return ac;
  }

  function dangDoc() {
    try {
      return !!(root.__dangDocGiong || (root.speechSynthesis && root.speechSynthesis.speaking));
    } catch (e) { return false; }
  }

  function choiNot(freq, type, dur, gainVal, detune) {
    if (!ac || !masterGain || !freq) return;
    try {
      var now = ac.currentTime;
      var osc = ac.createOscillator();
      var g = ac.createGain();
      osc.type = type || "sine";
      osc.frequency.setValueAtTime(freq, now);
      if (detune) osc.detune.setValueAtTime(detune, now);
      g.gain.setValueAtTime(0.0001, now);
      g.gain.linearRampToValueAtTime(gainVal, now + 0.03);
      g.gain.exponentialRampToValueAtTime(0.0001, now + dur);
      osc.connect(g);
      g.connect(masterGain);
      osc.start(now);
      osc.stop(now + dur + 0.04);
    } catch (e) {}
  }

  function choiTrong(gainVal) {
    if (!ac || !masterGain) return;
    try {
      var now = ac.currentTime;
      var osc = ac.createOscillator();
      var g = ac.createGain();
      osc.type = "sine";
      osc.frequency.setValueAtTime(118, now);
      osc.frequency.exponentialRampToValueAtTime(42, now + 0.18);
      g.gain.setValueAtTime(gainVal, now);
      g.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      osc.connect(g);
      g.connect(masterGain);
      osc.start(now);
      osc.stop(now + 0.25);
    } catch (e) {}
  }

  function nhipTiep() {
    if (!isOn || !unlocked) return;
    if (!moCtx() || ac.state !== "running") {
      timer = setTimeout(nhipTiep, 500);
      return;
    }
    var key = mapMood(curMood);
    var th = THEMES[key] || THEMES.lang_que;
    var duck = dangDoc() ? 0.24 : 1.0;
    try {
      masterGain.gain.setTargetAtTime(th.vol * duck, ac.currentTime, 0.12);
    } catch (e) {}

    var idx = step % th.mel.length;
    var mFreq = th.mel[idx];
    var bFreq = th.bass[idx];
    var durSec = (th.ms / 1000) * (th.lullaby ? 1.7 : (th.harp ? 1.45 : 1.15));

    if (mFreq) {
      choiNot(mFreq, th.wave, durSec, 0.85, 0);
      if (th.lullaby || th.harp) choiNot(mFreq * 2, "sine", durSec * 0.65, 0.18, 4);
    }
    if (bFreq) {
      choiNot(bFreq, th.bassWave, durSec * 1.1, 0.32, 0);
    }
    if (th.drum && (idx % 4 === 0 || idx % 4 === 2)) {
      choiTrong(idx % 4 === 0 ? 0.55 : 0.3);
    }

    step++;
    timer = setTimeout(nhipTiep, th.ms);
  }

  function batDau() {
    if (timer) { clearTimeout(timer); timer = null; }
    if (!isOn || !unlocked) return;
    moCtx();
    nhipTiep();
  }

  function moKhoa() {
    if (unlocked) {
      if (isOn && !timer) batDau();
      return;
    }
    unlocked = true;
    moCtx();
    if (isOn) batDau();
  }

  ["pointerdown", "touchstart", "click", "keydown"].forEach(function (ev) {
    document.addEventListener(ev, moKhoa, { capture: true, passive: true });
  });

  root.NhacCoTich = {
    datTamTrang: function (mood) {
      curMood = mood || "lang_que";
      if (isOn && unlocked && !timer) batDau();
      return this.tenHienTai();
    },
    datGioNgu: function (on) {
      sleepMode = !!on;
      return this.tenHienTai();
    },
    batTat: function (val) {
      isOn = (typeof val === "boolean") ? val : !isOn;
      if (!isOn) {
        if (timer) { clearTimeout(timer); timer = null; }
        if (masterGain && ac) {
          try { masterGain.gain.setTargetAtTime(0.0001, ac.currentTime, 0.08); } catch (e) {}
        }
      } else {
        unlocked = true;
        batDau();
      }
      return isOn;
    },
    dangBat: function () { return isOn; },
    tenHienTai: function () {
      var th = THEMES[mapMood(curMood)] || THEMES.lang_que;
      return th.ten;
    }
  };
})(window);
