/* Nhạc nền đa tầng tự tổng hợp (Web Audio V3 — Kích thích sáng tạo & hào hứng, tối ưu TV LG webOS & iPhone/iPad).
   - 3 lớp âm thanh hòa âm: Giai điệu chính (có chuyển đoạn A -> B tươi sáng) + Hợp âm rải I-V-vi-IV + Nhịp trống mềm.
   - 7 màu nhạc cụ: marimba, kalimba, xylophone, glock (êm dịu cho Sách Truyện), dantranh, piano (Ôn Thi / Tiếng Anh), arcade (Đua Xe).
   - Tự mở khóa âm thanh êm mượt ngay cú chạm/bấm remote đầu tiên, không màn che.
   - Tự nhỏ xuống 30% khi có giọng đọc (cả speechSynthesis lẫn giọng MP3 Hoài My), đọc xong to mượt lại.
   - Tự dừng khi ẩn tab / hết giờ nghỉ mắt (window.__nhacCtx) để tránh dồn nốt trên TV.
*/
(function () {
  if (window.__nhacNen) return; window.__nhacNen = true;
  var me = document.currentScript, d = (me && me.dataset) || {};
  var NGOAI = d.ngoai === "1";   // game đã có nhạc riêng: chỉ kích hoạt window.batDauNhac() ở cú chạm đầu
  var BPM = +d.bpm || 114, KIEU = d.kieu || "marimba", AM = +(d.am || 0.115);
  var NOTES = (d.not || "C5 D5 E5 G5 A5 G5 E5 D5 C5 E5 G5 A5 G5 E5 D5 C5").trim().split(/\s+/);
  var NAMES = { C: 0, D: 2, E: 4, F: 5, G: 7, A: 9, B: 11 };
  function freq(n) {
    var m = /^([A-G])(#|b)?(\d)$/.exec(n);
    if (!m) return 0;
    var s = NAMES[m[1]] + (m[2] === "#" ? 1 : m[2] === "b" ? -1 : 0) + (+m[3] + 1) * 12;
    return 440 * Math.pow(2, (s - 69) / 12);
  }
  function midiFreq(m) { return 440 * Math.pow(2, (m - 69) / 12); }
  var root = NAMES[(d.goc || NOTES[0] || "C")[0]] || 0;
  // Hợp âm chuẩn kích thích sáng tạo & vui tươi: I - V - vi - IV
  var CHORDS = [
    [0, 4, 7, 12],   // I (Major)
    [7, 11, 14, 19], // V (Major)
    [9, 12, 16, 21], // vi (Minor ấm áp)
    [5, 9, 12, 17]   // IV (Major tươi sáng)
  ];
  var BASS = [0, 7, 9, 5].map(function (s) { return midiFreq(root + s + 48); });
  var RHY = (KIEU === "arcade")
    ? [0.5, 0.5, 0.5, 0.5, 1, 0.5, 0.5, 1, 0.5, 0.5, 1, 1]
    : (KIEU === "glock")
      ? [1, 1, 1, 1, 1.5, 0.5, 1, 1]
      : [1, 0.5, 0.5, 1, 1, 0.5, 0.5, 1, 0.5, 0.5, 1, 1];
  var ctx, out, on = true, timer = null, nextT = 0, i = 0, beat = 0, pass = 0, daBatNgoai = false;
  try { on = localStorage.getItem("nhacNen") !== "tat"; } catch (e) {}

  function voice(t, f, dur, vol, kieuRieng) {
    if (!f || !ctx || !out) return;
    var k = kieuRieng || KIEU;
    var o = ctx.createOscillator(), g = ctx.createGain(), o2, g2;
    if (k === "dantranh") {
      o.type = "sawtooth";
      var lp = ctx.createBiquadFilter(); lp.type = "lowpass";
      lp.frequency.setValueAtTime(f * 5.5, t); lp.frequency.exponentialRampToValueAtTime(f * 1.4, t + 0.42);
      o.frequency.setValueAtTime(f * 1.012, t); o.frequency.exponentialRampToValueAtTime(f, t + 0.08);
      o.connect(lp); lp.connect(g);
    } else if (k === "arcade") {
      o.type = "square";
      var lpA = ctx.createBiquadFilter(); lpA.type = "lowpass"; lpA.frequency.setValueAtTime(f * 3.2, t);
      o.frequency.value = f;
      o.connect(lpA); lpA.connect(g);
    } else if (k === "piano") {
      o.type = "triangle";
      o.frequency.value = f;
      o.connect(g);
    } else {
      o.type = k === "glock" ? "sine" : "triangle";
      o.frequency.value = f;
      o.connect(g);
    }
    var dec = k === "glock" ? 1.25 : k === "piano" ? 0.95 : k === "kalimba" ? 0.9 : k === "arcade" ? 0.28 : 0.55;
    var hold = Math.max(dur, dec);
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(Math.max(0.0002, vol), t + (k === "piano" ? 0.012 : 0.008));
    g.gain.exponentialRampToValueAtTime(0.0001, t + hold);
    g.connect(out); o.start(t); o.stop(t + hold + 0.04);

    // Họa âm sáng lấp lánh
    o2 = ctx.createOscillator(); g2 = ctx.createGain(); o2.type = "sine";
    o2.frequency.value = f * (k === "glock" ? 2.76 : k === "piano" ? 2 : k === "xylophone" ? 3 : k === "arcade" ? 2 : 4);
    var hVol = k === "arcade" ? vol * 0.22 : k === "piano" ? vol * 0.28 : vol * 0.34;
    g2.gain.setValueAtTime(Math.max(0.0002, hVol), t);
    g2.gain.exponentialRampToValueAtTime(0.0001, t + (k === "piano" ? 0.26 : 0.13));
    o2.connect(g2); g2.connect(out); o2.start(t); o2.stop(t + 0.3);
  }

  function kick(t, v) {
    if (!ctx || !out) return;
    var o = ctx.createOscillator(), g = ctx.createGain();
    o.type = "sine";
    o.frequency.setValueAtTime(128, t);
    o.frequency.exponentialRampToValueAtTime(44, t + 0.11);
    g.gain.setValueAtTime(Math.max(0.0002, v), t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + 0.14);
    o.connect(g); g.connect(out); o.start(t); o.stop(t + 0.16);
  }

  var hatBuf = null;
  function hat(t, v) {
    if (!ctx || !out) return;
    if (!hatBuf) {
      hatBuf = ctx.createBuffer(1, Math.max(1, Math.floor(ctx.sampleRate * 0.045)), ctx.sampleRate);
      var a = hatBuf.getChannelData(0);
      for (var k = 0; k < a.length; k++) a[k] = (Math.random() * 2 - 1) * (1 - k / a.length);
    }
    var s = ctx.createBufferSource(), h = ctx.createBiquadFilter(), g = ctx.createGain();
    s.buffer = hatBuf; h.type = "highpass"; h.frequency.value = 6200; g.gain.value = v;
    s.connect(h); h.connect(g); g.connect(out); s.start(t);
  }

  function dangCoGiongDoc() {
    try {
      if (window.speechSynthesis && window.speechSynthesis.speaking) return true;
      if (window.__dangDocGiong) return true;
      var auds = document.querySelectorAll("audio");
      for (var k = 0; k < auds.length; k++) {
        if (!auds[k].paused && !auds[k].ended && auds[k].currentTime > 0) return true;
      }
    } catch (e) {}
    return false;
  }

  var hamTieng = null;
  function tick() {
    if (!ctx || !out || document.hidden || ctx.state !== "running") return;
    var spb = 60 / BPM;
    // Đang có giọng đọc (TTS hoặc MP3 Hoài My) thì nhạc nền tự nhỏ xuống 30% cho con nghe rõ lời
    try {
      var doc = dangCoGiongDoc();
      if (doc !== hamTieng && out) {
        hamTieng = doc;
        out.gain.setTargetAtTime(doc ? AM * 0.30 : AM, ctx.currentTime, doc ? 0.08 : 0.38);
      }
    } catch (e) {}
    // Chống dồn nốt sau khi TV/iPad bị khựng hoặc vừa mở lại màn hình
    if (nextT < ctx.currentTime - 0.15) nextT = ctx.currentTime + 0.06;
    while (nextT < ctx.currentTime + 0.25) {
      var stepLen = RHY[i % RHY.length];
      var len = stepLen * spb, n = NOTES[i % NOTES.length], f = freq(n);
      var laDoanB = (pass % 4 === 2 || pass % 4 === 3); // Đoạn B (điệp khúc tươi sáng, tránh lặp nhàm)
      if (laDoanB && i % 4 === 0) f *= 1.12246; // nâng quãng 2 trưởng lấp lánh
      else if (pass % 4 === 3 && i % 2 === 1) f *= 0.74915; // biến tấu hài hòa
      voice(nextT, f, len * 0.88, laDoanB ? 0.50 : 0.45);

      var b0 = Math.floor(beat), b1 = Math.floor(beat + stepLen);
      for (var b = b0; b < b1; b++) {
        var tb = nextT + (b - beat) * spb;
        var chordIdx = Math.floor(b / 4) % 4;
        var ch = CHORDS[chordIdx];
        // Bass êm ở đầu ô nhịp
        if (b % 4 === 0) voice(tb, BASS[chordIdx], spb * 2.8, 0.28, "piano");
        // Hợp âm rải (Arpeggio Pad) tạo không khí sáng tạo, đầy đặn
        var arpNote = ch[b % ch.length];
        voice(tb, midiFreq(root + arpNote + 60), spb * 0.85, KIEU === "glock" ? 0.14 : 0.19, "piano");
        // Nhịp trống mềm kích thích hứng thú (tắt ở chế độ Sách Truyện glock)
        if (KIEU !== "glock") {
          if (b % 2 === 0) kick(tb, KIEU === "arcade" ? 0.26 : 0.17);
          hat(tb + spb / 2, laDoanB ? 0.065 : 0.045);
        }
      }
      beat += stepLen; nextT += len; i++;
      if (i % NOTES.length === 0) { pass++; nextT += spb * 0.5; beat += 0.5; }
    }
  }
  function play() {
    if (NGOAI) {
      if (!daBatNgoai) {
        daBatNgoai = true;
        setTimeout(function () { try { window.batDauNhac && window.batDauNhac(); } catch (e) {} }, 60);
      }
      return;
    }
    if (!on || document.hidden) return;
    if (!ctx) {
      var AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      ctx = new AC();
      out = ctx.createGain();
      out.gain.value = AM;
      out.connect(ctx.destination);
      window.__nhacCtx = ctx;
    }
    if (ctx.state !== "running") {
      try { var p = ctx.resume(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
    }
    if (!timer) { nextT = ctx.currentTime + 0.1; timer = setInterval(tick, 60); }
  }
  function stop() {
    if (timer) { clearInterval(timer); timer = null; }
    if (ctx && ctx.state === "running") {
      try { var p = ctx.suspend(); if (p && p.catch) p.catch(function () {}); } catch (e) {}
    }
  }

  // Nút bật/tắt nhạc gọn gàng, tránh đè đồng hồ #demGio ở góc dưới phải
  var viTri = d.vitri || "left:14px;bottom:14px";
  if (/right\s*:/i.test(viTri) && /bottom\s*:\s*1\dpx/i.test(viTri) && location.pathname.indexOf("/games/") !== -1) {
    viTri = viTri.replace(/bottom\s*:\s*\d+px/i, "bottom:58px");
  }
  var btn = document.createElement("button");
  btn.id = "ll-nut-nhac";
  btn.type = "button";
  btn.setAttribute("aria-label", "Bật hoặc tắt nhạc nền");
  btn.setAttribute("data-giu-icon", "");
  btn.style.cssText = "position:fixed;" + viTri + ";z-index:9980;width:44px;height:44px;border-radius:50%;border:2.5px solid #f7c948;background:rgba(30,15,60,.82);color:#ffe066;display:grid;place-items:center;cursor:pointer;padding:0;opacity:.92;-webkit-tap-highlight-color:transparent;";
  function draw() {
    btn.innerHTML = '<svg viewBox="0 0 24 24" width="21" height="21" fill="currentColor"><path d="M9 17.5A2.5 2.5 0 1 1 7 15V5l12-2v11.5a2.5 2.5 0 1 1-2-2.45V7.2l-8 1.35z"/>' +
      (on ? "" : '<path d="M3 3l18 18" stroke="#ff6b6b" stroke-width="2.6"/>') + "</svg>";
    btn.title = on ? "Đang bật nhạc nền (chạm để tắt)" : "Đã tắt nhạc nền (chạm để bật)";
  }
  btn.onclick = function (e) {
    e.stopPropagation();
    on = !on;
    try { localStorage.setItem("nhacNen", on ? "bat" : "tat"); } catch (x) {}
    draw();
    on ? play() : stop();
  };
  draw();
  function mount() { if (!NGOAI && document.body && !document.getElementById("ll-nut-nhac")) document.body.appendChild(btn); }
  if (document.body) mount(); else document.addEventListener("DOMContentLoaded", mount);

  // Tự mở khóa & phục hồi mượt trên MỌI thao tác (touchend/click cho iPhone/iPad, keydown cho remote TV LG)
  function tuMoKhoa() {
    if (window.__llMoKhoaAmThanh) { try { window.__llMoKhoaAmThanh(); } catch (e) {} }
    if (NGOAI) { play(); return; }
    if (!on) return;
    if (!ctx || ctx.state !== "running" || !timer) play();
  }
  ["pointerdown", "touchstart", "touchend", "click", "keydown"].forEach(function (ev) {
    document.addEventListener(ev, tuMoKhoa, { capture: true, passive: true });
  });

  // Thử tự phát êm nếu trình duyệt (TV LG app / PWA) cho phép, KHÔNG hiện màn che chặn người dùng
  if (d.chao !== "0" && !NGOAI && on) {
    if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(play, 250); });
    else setTimeout(play, 250);
  }

  document.addEventListener("visibilitychange", function () {
    if (document.hidden) {
      stop();
    } else if (on && !NGOAI) {
      setTimeout(function () { if (!document.hidden && on) play(); }, 150);
    }
  });
})();
