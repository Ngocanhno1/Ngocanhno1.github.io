/* HỎI ĐÁP DÙNG CHUNG (23/12/2026) — game mới chỉ cần lo phần chơi, câu hỏi để tệp này lo.
   Ngân hàng: anh-chung/cau-hoi/lucie.json (1.000+ câu lớp 3), lucas.json (900+ câu lớp 1). Gộp lại bằng: node tools/gop_cau_hoi.js
   - HoiDap.chonBe({ten, moTa, hai, nut})     -> Promise "lucie" | "lucas" | "ca"   (màn mở đầu thống nhất, mặt thật hai bé)
   - HoiDap.hoi({be, game, mon, tieuDe})      -> Promise {dung, mon, chuoi}          (hộp câu hỏi; chạm, phím 1-4, mũi tên + OK)
   - HoiDap.noi("...")  đọc to;  HoiDap.tieng("dung"|"sai"|"xu"|"thang"|"nhay"|"bam")  hiệu ứng âm thanh
   - HoiDap.ketQua({be, sao, tieuDe, dong, nut}) -> Promise số nút đã bấm            (màn kết quả)
   - HoiDap.dangMo  true khi đang có hộp thoại: game phải tạm dừng.
   Tự lo: không lặp câu vừa hỏi, câu sai sẽ gặp lại tới khi đúng, tự tăng giảm độ khó, ưu tiên môn sắp thi, ghi nhật ký tính CIECAS. */
(function () {
  if (window.HoiDap) return;
  var me = document.currentScript, GOC = me ? me.src.replace(/hoi-dap\.js.*$/, "") : "/games/anh-chung/";
  var TEN = { lucie: "Tường San", lucas: "Tường Minh" }, kho = {}, chuoi = { lucie: 0, lucas: 0 };
  function rd(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function wr(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function mat(c) { return GOC.replace(/games\/anh-chung\/$/, "") + "img/" + c + "-3d.jpg"; }
  function tron(a) { for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function tai(be) {
    if (!kho[be]) kho[be] = fetch(GOC + "cau-hoi/" + be + ".json").then(function (r) { if (!r.ok) throw 0; return r.json(); })
      .catch(function () { delete kho[be]; return null; });
    return kho[be];
  }
  function duPhong(be) {           // mất mạng: tự sinh phép tính, game không bao giờ đứng
    var n = be === "lucie" ? 400 : 8, a = 1 + Math.floor(Math.random() * n), b = 1 + Math.floor(Math.random() * (be === "lucie" ? n : 10 - a)), s = a + b;
    return ["Toán", 1, "Tính: " + a + " + " + b + " = ?", "" + s, "" + (s + 1), "" + Math.max(0, s - 1), "" + (s + 2), a + " + " + b + " = " + s + ".", ""];
  }
  function ngay(d) { return d.getFullYear() + "-" + ("0" + (d.getMonth() + 1)).slice(-2) + "-" + ("0" + d.getDate()).slice(-2); }
  function chon(be, ds, mon) {
    if (!ds) return duPhong(be);
    var st = rd("hoidap_" + be, {}), xem = st.xem || [], sai = st.sai || [], muc = st.muc || 1, nay = ngay(new Date()), het = ngay(new Date(Date.now() + 8 * 864e5));
    if (mon) { var m = ds.filter(function (q) { return q[0] === mon; }); if (m.length) ds = m; }
    if (sai.length && Math.random() < 0.3) {      // ôn lại câu từng sai (không phải câu vừa sai xong)
      var cu = ds.filter(function (q) { return sai.indexOf(q[2]) >= 0 && xem.slice(-6).indexOf(q[2]) < 0; });
      if (cu.length) return cu[Math.floor(Math.random() * cu.length)];
    }
    var moi = ds.filter(function (q) { return xem.indexOf(q[2]) < 0; }); if (moi.length < 5) moi = ds;
    var thi = moi.filter(function (q) { return q[8] && q[8] >= nay && q[8] <= het; });
    var monBoMe = "";
    try { var cfgBM = JSON.parse(localStorage.getItem("ll_bome_cfg") || "null"); if (cfgBM && cfgBM.monUuTien) monBoMe = cfgBM.monUuTien; } catch (e) {}
    if (!mon && monBoMe && monBoMe !== "can_bang" && Math.random() < 0.65) {
      var uu = moi.filter(function (q) { return q[0] === monBoMe; });
      if (uu.length) moi = uu;
    } else if (thi.length && Math.random() < 0.4) moi = thi;
    else {
      // chia đều các môn (kho Toán nhiều gấp mấy lần môn khác) rồi mới xét độ khó
      var ten = {}; moi.forEach(function (q) { ten[q[0]] = 1; });
      var nhom = Object.keys(ten).filter(function (x) { return /Toán|Tiếng Việt|Tiếng Anh/.test(x); }); if (!nhom.length || Math.random() < 0.12) nhom = Object.keys(ten);
      var c = nhom[Math.floor(Math.random() * nhom.length)];
      moi = moi.filter(function (q) { return q[0] === c; });
      var vua = moi.filter(function (q) { return q[1] <= muc; }); if (vua.length >= 4) moi = vua;
    }
    return moi[Math.floor(Math.random() * moi.length)];
  }
  function ghi(be, game, q, ok) {
    var st = rd("hoidap_" + be, {}); st.xem = (st.xem || []); st.xem.push(q[2]); if (st.xem.length > 260) st.xem = st.xem.slice(-260);
    st.sai = (st.sai || []).filter(function (x) { return x !== q[2]; }); if (!ok) st.sai.push(q[2]); if (st.sai.length > 60) st.sai = st.sai.slice(-60);
    st.gan = (st.gan || []); st.gan.push(ok ? 1 : 0); if (st.gan.length > 10) st.gan = st.gan.slice(-10);
    var d = st.gan.reduce(function (a, b) { return a + b; }, 0);
    if (st.gan.length >= 8) { if (d >= 9 && (st.muc || 1) < 3) { st.muc = (st.muc || 1) + 1; st.gan = []; } else if (d <= 4 && (st.muc || 1) > 1) { st.muc--; st.gan = []; } }
    wr("hoidap_" + be, st);
    var a = rd("giaDinh_nhatKy", []); if (!Array.isArray(a)) a = [];
    a.push({ t: Date.now(), g: game || "game", c: be, s: q[0], q: q[2], ok: !!ok }); wr("giaDinh_nhatKy", a.slice(-6000));
    chuoi[be] = ok ? chuoi[be] + 1 : 0;
    if (window.ViSao) try { ViSao.dongBo(); } catch (e) {}
  }
  function noi(cau, en) {
    try { speechSynthesis.cancel(); var u = new SpeechSynthesisUtterance(cau); u.lang = en ? "en-US" : "vi-VN"; speechSynthesis.speak(u); } catch (e) {}
  }
  var choNoi = 0;
  function noiChuoi(danhSach, msDau) {  // đọc lần lượt câu hỏi + 4 đáp án (hoặc câu + giải thích), tự dừng ngay khi bé bấm chọn!
    var luot = ++choNoi;
    var qList = danhSach.slice();
    function buoc() {
      if (luot !== choNoi || !qList.length) return;
      var item = qList.shift();
      var txt = typeof item === "string" ? item : item.text;
      var isEn = typeof item === "object" && !!item.en;
      if (!txt) { buoc(); return; }
      var daXong = false;
      function tiep() { if (daXong || luot !== choNoi) return; daXong = true; setTimeout(buoc, 180); }
      try {
        speechSynthesis.cancel();
        var u = new SpeechSynthesisUtterance(txt);
        u.lang = isEn ? "en-US" : "vi-VN";
        u.onend = tiep; u.onerror = tiep;
        u.addEventListener && u.addEventListener("end", tiep);
        speechSynthesis.speak(u);
        setTimeout(tiep, Math.max(2200, Math.min(9500, txt.length * 130 + 1200)));
      } catch (e) { tiep(); }
    }
    setTimeout(buoc, msDau || 0);
  }
  function noiSau(cau, ms) {            // đọc sau khi câu đang đọc (nếu có) đã xong, không cắt ngang
    var luot = ++choNoi, han = Date.now() + 7000;
    setTimeout(function xem() {
      if (luot !== choNoi) return;
      if (dangNoi() && Date.now() < han) { setTimeout(xem, 160); return; }
      noi(cau, laAnh(cau));
    }, ms || 0);
  }
  function batTuDoc() {
    try {
      var cfg = JSON.parse(localStorage.getItem("ll_bome_cfg") || "null");
      if (cfg && cfg.tuDocChu === false) return false;
    } catch (e) {}
    return window.__llTuDocChu !== false;
  }
  /* ===== Tiếng động: bản ghi thật trong tieng/*.mp3 (nguồn: tieng/nguon.html), phát bằng Web Audio để chạy được trên TV LG.
     tieng("ten")            phát một tiếng;  tieng("ten", {to: 0.6, toc: 1.1, sau: 0.2})  chỉnh to nhỏ, tốc độ, trễ (giây)
     nap(["ten", ...])       game gọi lúc mở trang để tải sẵn các tiếng riêng của mình. Tự nhỏ xuống khi đang có giọng đọc. */
  var ac, ra, BUF = {}, DANG = {}, LAN = {}, soTieng = 0;
  var NHIEU = { kiem: 2, "quai-dau": 3, "quai-cuoi": 2, phao: 3, vut: 2, sut: 2 };          // tiếng có nhiều bản, mỗi lần chọn một bản khác
  var DAI = { thang: 1, gioi: 1, "len-cap": 1, "co-len": 1, "reo-to": 1 };                    // khúc nhạc ngắn: không chồng lên nhau
  function moAm() {
    if (ac) { if (ac.state !== "running" && ac.resume) try { var p = ac.resume(); if (p && p.catch) p.catch(function () {}); } catch (e) {} return ac; }
    var AC = window.AudioContext || window.webkitAudioContext; if (!AC) return null;
    try { ac = new AC(); ra = ac.createGain(); ra.connect(ac.destination); } catch (e) { ac = null; } return ac;
  }
  function taiTep(t) {
    if (BUF[t] || DANG[t]) return DANG[t] || Promise.resolve(BUF[t]);
    DANG[t] = fetch(GOC + "tieng/" + t + ".mp3").then(function (r) { if (!r.ok) throw 0; return r.arrayBuffer(); }).then(function (b) {
      return new Promise(function (ok, loi) { if (!moAm()) return loi(); ac.decodeAudioData(b, ok, loi); });
    }).then(function (b) { BUF[t] = b; delete DANG[t]; return b; }, function () { delete DANG[t]; return null; });
    return DANG[t];
  }
  function cacBan(k) { var a = []; if (!NHIEU[k]) return [k]; for (var i = 1; i <= NHIEU[k]; i++) a.push(k + "-" + i); return a; }
  function nap(ds) {                    // tải lần lượt từng tiếng để không làm khựng hình trên TV
    var q = []; ds.forEach(function (k) { q = q.concat(cacBan(k)); });
    (function ke() { var t = q.shift(); if (t) taiTep(t).then(function () { setTimeout(ke, 30); }); })();
  }
  function tieng(k, o) {
    try {
      o = o || {}; var gio = Date.now(); if (LAN[k] && gio - LAN[k] < (DAI[k] ? 1500 : 45)) return; LAN[k] = gio;
      var b = cacBan(k), t = b[Math.floor(Math.random() * b.length)]; if (!moAm()) return;
      if (BUF[t]) phat(BUF[t], o); else taiTep(t).then(function (x) { if (x && Date.now() - gio < 450) phat(x, o); });
    } catch (e) {}
  }
  function phat(b, o) {
    if (soTieng > 9) return;
    var s = ac.createBufferSource(), g = ac.createGain(); s.buffer = b; s.playbackRate.value = o.toc || 1; g.gain.value = o.to == null ? 1 : o.to;
    ra.gain.setTargetAtTime(dangNoi() ? 0.5 : 1, ac.currentTime, 0.03);
    s.connect(g); g.connect(ra); soTieng++; s.onended = function () { soTieng--; try { g.disconnect(); } catch (e) {} }; s.start(ac.currentTime + (o.sau || 0));
  }
  function dangNoi() { try { return !!(window.__dangDocGiong || speechSynthesis.speaking); } catch (e) { return false; } }
  setInterval(function () { if (soTieng > 0 && ac) ra.gain.setTargetAtTime(dangNoi() ? 0.5 : 1, ac.currentTime, 0.08); }, 200);
  setTimeout(function () { nap(["bam", "mo-hoi", "dung", "sai", "xu", "nhay", "thang", "gioi", "co-len"]); }, 600);
  function css() {
    if (document.getElementById("hdCss")) return;
    var s = document.createElement("style"); s.id = "hdCss";
    s.textContent = ".hdNen{position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147482000;background:rgba(20,14,50,.62);display:flex;align-items:center;justify-content:center;padding:14px;font-family:'Baloo 2',system-ui,sans-serif;overflow:auto}" +
      ".hdHop{background:#fffdf5;color:#2b2340;border-radius:28px;max-width:940px;width:100%;margin:auto;padding:clamp(14px,2.4vw,28px);box-shadow:0 18px 60px rgba(0,0,0,.45);animation:hdVao .28s cubic-bezier(.2,1.4,.5,1)}@keyframes hdVao{from{transform:scale(.8);opacity:0}}" +
      ".hdDau{display:flex;align-items:center;gap:12px;font-weight:800;font-size:clamp(16px,2vw,22px);color:#6b4bd6}.hdDau img{width:52px;height:52px;border-radius:50%;object-fit:cover;border:4px solid #ff8fc4}.hdDau.lucas img{border-color:#4aa8ff}.hdDau .g{flex:1}" +
      ".hdCau{font-size:clamp(22px,3.4vw,38px);font-weight:800;line-height:1.3;margin:12px 0 16px;text-align:center;overflow-wrap:anywhere}" +
      ".hdDs{display:grid;grid-template-columns:1fr 1fr;gap:12px}.hdHop button{font:inherit;font-weight:800;cursor:pointer;border:0;border-radius:20px;touch-action:manipulation}" +
      ".hdDs button{display:flex;align-items:center;gap:12px;text-align:left;min-height:72px;padding:10px 16px;font-size:clamp(18px,2.4vw,28px);line-height:1.2;color:#2b2340;background:#efeaff;box-shadow:0 5px 0 #cfc3f7}" +
      ".hdDs b{flex:none;width:40px;height:40px;border-radius:50%;background:#7c4dff;color:#fff;display:flex;align-items:center;justify-content:center;font-size:22px}" +
      ".hdHop button:focus{outline:6px solid #ffb703;outline-offset:3px}.hdDs button.dung{background:#c8f7d4;box-shadow:0 5px 0 #6fcf8a}.hdDs button.dung b{background:#1f9d4d}.hdDs button.sai{background:#ffd9d3;box-shadow:0 5px 0 #f0a096}.hdDs button.sai b{background:#d64532}.hdDs button.mo{opacity:.45}" +
      ".hdLoi{min-height:34px;margin-top:14px;text-align:center;font-weight:700;font-size:clamp(17px,2.2vw,25px)}.hdNut{background:#ff8a00;color:#fff;box-shadow:0 5px 0 #c96a00;padding:10px 26px;font-size:clamp(18px,2.2vw,25px);margin:8px 6px 4px}.hdDoc{background:#e2f1ff;color:#0b62b5;padding:8px 14px;font-size:18px}" +
      ".hdBe{display:flex;gap:18px;justify-content:center;flex-wrap:wrap;margin:18px 0 6px}.hdBe button{width:min(230px,42vw);padding:16px 10px;background:#ffe3f0;color:#2b2340;box-shadow:0 7px 0 #ffb2d3;font-size:clamp(20px,2.6vw,28px)}.hdBe button.lucas{background:#dceeff;box-shadow:0 7px 0 #a5d0ff}.hdBe button.ca{background:#fff0c2;box-shadow:0 7px 0 #f5cf66}" +
      ".hdBe img{display:block;width:min(130px,24vw);height:min(130px,24vw);border-radius:50%;object-fit:cover;margin:0 auto 8px;border:6px solid #ff8fc4}.hdBe .lucas img{border-color:#4aa8ff}.hdBe .ca span{display:flex;justify-content:center;margin-bottom:8px}.hdBe .ca img{width:min(92px,17vw);height:min(92px,17vw);margin:min(19px,3.5vw) -8px}.hdBe small{display:block;font-size:17px;font-weight:700;opacity:.75}" +
      ".hdTua{text-align:center;margin:0;font-size:clamp(30px,5.6vw,60px);line-height:1.1;color:#e0357f;font-weight:800}.hdMo{text-align:center;font-size:clamp(17px,2.2vw,25px);margin:8px auto 0;max-width:760px;font-weight:600}" +
      ".hdSao{text-align:center;font-size:clamp(46px,8vw,84px);line-height:1;letter-spacing:8px;color:#ffb703}.hdSao i{font-style:normal;color:#ddd6ef}.hdGiua{text-align:center}" +
      "@media(max-width:620px){.hdDs{grid-template-columns:1fr;gap:10px}.hdDs button{min-height:58px}}@media(max-height:560px){.hdCau{margin:6px 0 10px}.hdDs button{min-height:52px}.hdBe img{width:80px;height:80px}}";
    s.textContent = ".hdNen{position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147482000;background:rgba(15,12,41,.76);display:flex;align-items:center;justify-content:center;padding:14px;font-family:'Baloo 2',system-ui,sans-serif;overflow:auto}" +
      ".hdHop{background:#fffdf8;color:#1e1b4b;border-radius:30px;border:3px solid #fde68a;border-top:8px solid #f59e0b;max-width:960px;width:100%;margin:auto;padding:clamp(16px,2.4vw,28px);box-shadow:0 12px 0 rgba(30,27,75,.28),0 22px 48px rgba(0,0,0,.45);animation:hdVao .22s ease-out}@keyframes hdVao{from{transform:scale(.92);opacity:0}}" +
      ".hdDau{display:flex;align-items:center;gap:12px;font-weight:800;font-size:clamp(16px,2vw,22px);color:#5b21b6;background:#f5f3ff;border:2px solid #ddd6fe;border-radius:999px;padding:6px 14px 6px 8px}.hdDau img{width:50px;height:50px;border-radius:50%;object-fit:cover;border:4px solid #ec4899;box-shadow:0 2px 0 #9d174d}.hdDau.lucas img{border-color:#2563eb;box-shadow:0 2px 0 #1e3a8a}.hdDau .g{flex:1}" +
      ".hdCau{font-size:clamp(22px,3.4vw,38px);font-weight:800;line-height:1.3;margin:14px 0 18px;text-align:center;color:#1e1b4b;overflow-wrap:anywhere}" +
      ".hdDs{display:grid;grid-template-columns:1fr 1fr;gap:14px}.hdHop button{font:inherit;font-weight:800;cursor:pointer;border:0;border-radius:22px;touch-action:manipulation;transition:transform .09s ease}" +
      ".hdDs button{display:flex;align-items:center;gap:12px;text-align:left;min-height:76px;padding:12px 18px;font-size:clamp(18px,2.4vw,28px);line-height:1.2;color:#1e1b4b;background:linear-gradient(180deg,#ffffff,#f3efff);border:2px solid #d8ccff;box-shadow:0 6px 0 #c4b5fd}.hdDs button:active{transform:translateY(3px);box-shadow:0 3px 0 #c4b5fd}" +
      ".hdDs b{flex:none;width:44px;height:44px;border-radius:50%;background:linear-gradient(180deg,#8b5cf6,#6d28d9);color:#fff;display:flex;align-items:center;justify-content:center;font-size:22px;box-shadow:0 3px 0 #4c1d95}" +
      ".hdHop button:focus{outline:6px solid #f59e0b;outline-offset:3px;box-shadow:0 0 0 10px rgba(245,158,11,.28)}.hdDs button.dung{background:linear-gradient(180deg,#dcfce7,#bbf7d0);border-color:#4ade80;box-shadow:0 6px 0 #22c55e}.hdDs button.dung b{background:#16a34a;box-shadow:0 3px 0 #14532d}.hdDs button.sai{background:linear-gradient(180deg,#fee2e2,#fecaca);border-color:#f87171;box-shadow:0 6px 0 #ef4444}.hdDs button.sai b{background:#dc2626;box-shadow:0 3px 0 #7f1d1d}.hdDs button.mo{opacity:.42}" +
      ".hdLoi{min-height:34px;margin-top:14px;text-align:center;font-weight:800;font-size:clamp(18px,2.2vw,25px);color:#4338ca}.hdNut{background:linear-gradient(180deg,#fb923c,#ea580c);color:#fff;border:2px solid #fed7aa;box-shadow:0 6px 0 #9a3412;padding:10px 28px;font-size:clamp(18px,2.2vw,25px);margin:8px 6px 4px}.hdDoc{background:#e0f2fe;color:#0369a1;border:2px solid #bae6fd;padding:8px 14px;font-size:18px;box-shadow:0 3px 0 #7dd3fc}" +
      ".hdBe{display:flex;gap:18px;justify-content:center;flex-wrap:wrap;margin:18px 0 6px}.hdBe button{width:min(236px,42vw);padding:16px 12px;background:linear-gradient(180deg,#fff1f7,#ffe0ee);color:#1e1b4b;border:3px solid #f9a8d4;box-shadow:0 7px 0 #ec4899;font-size:clamp(20px,2.6vw,28px)}.hdBe button.lucas{background:linear-gradient(180deg,#eff6ff,#dbeafe);border-color:#93c5fd;box-shadow:0 7px 0 #2563eb}.hdBe button.ca{background:linear-gradient(180deg,#fefce8,#fef08a);border-color:#facc15;box-shadow:0 7px 0 #d97706}" +
      ".hdBe img{display:block;width:min(130px,24vw);height:min(130px,24vw);border-radius:50%;object-fit:cover;margin:0 auto 10px;border:6px solid #ec4899;box-shadow:0 4px 0 rgba(0,0,0,.15)}.hdBe .lucas img{border-color:#2563eb}.hdBe .ca span{display:flex;justify-content:center;margin-bottom:8px}.hdBe .ca img{width:min(92px,17vw);height:min(92px,17vw);margin:min(19px,3.5vw) -8px;border-color:#f59e0b}.hdBe small{display:block;font-size:17px;font-weight:700;opacity:.78}" +
      ".hdTua{text-align:center;margin:0;font-size:clamp(30px,5.6vw,58px);line-height:1.1;color:#db2777;font-weight:800}.hdMo{text-align:center;font-size:clamp(17px,2.2vw,25px);margin:8px auto 0;max-width:760px;font-weight:600;color:#334155}" +
      ".hdSao{text-align:center;font-size:clamp(46px,8vw,84px);line-height:1;letter-spacing:8px;color:#f59e0b}.hdSao i{font-style:normal;color:#e2e8f0}.hdGiua{text-align:center}" +
      "@media(max-width:620px){.hdDs{grid-template-columns:1fr;gap:10px}.hdDs button{min-height:58px}}@media(max-height:560px){.hdCau{margin:6px 0 10px}.hdDs button{min-height:52px}.hdBe img{width:80px;height:80px}}";
    // 31/12/2026: nút Chơi tiếp không đè lời giải; điện thoại dọc: đầu hộp gọn 1 hàng, 3 bạn chọn nằm ngang; điện thoại ngang: vừa đúng một màn
    s.textContent += ".hdLoi .hdNut{display:block;margin:16px auto 6px}.hdLoi>div{line-height:1.35}" +
      "@media(max-width:620px){.hdNen{padding:8px}.hdHop{padding:12px 12px 14px;border-radius:24px}.hdDau{gap:6px;font-size:14px;line-height:1.2;border-radius:18px;padding:6px 8px;flex-wrap:wrap}.hdDau img{width:36px;height:36px;border-width:3px}.hdDau .g{flex:1 1 140px;min-width:0}.hdDoc{padding:6px 10px;font-size:15px}" +
      ".hdCau{font-size:22px;margin:10px 0 12px}.hdDs button{min-height:56px;padding:8px 12px;font-size:19px}.hdDs b{width:34px;height:34px;font-size:18px}.hdBe{flex-wrap:nowrap;gap:8px;margin:14px 0 4px}.hdBe button{flex:1 1 0;width:auto;min-width:0;padding:10px 4px;font-size:16px;border-radius:18px;line-height:1.15}.hdBe img{width:70px;height:70px;border-width:4px;margin-bottom:6px}.hdBe .ca img{width:44px;height:44px;margin:13px -7px}.hdBe small{font-size:13px}.hdTua{font-size:28px}.hdMo{font-size:16px;margin-top:4px}}" +
      "@media(max-height:480px) and (orientation:landscape){.hdNen{padding:6px 10px}.hdHop{padding:10px 16px;border-top-width:5px;border-radius:22px}.hdDau{padding:2px 10px 2px 4px;font-size:15px}.hdDau img{width:32px;height:32px;border-width:3px}.hdDoc{padding:4px 10px;font-size:15px}.hdCau{font-size:21px;margin:6px 0 8px;line-height:1.2}.hdDs{grid-template-columns:1fr 1fr;gap:9px}.hdDs button{min-height:44px;padding:5px 12px;font-size:18px}.hdDs b{width:30px;height:30px;font-size:16px}.hdLoi{min-height:0;margin-top:8px;font-size:16px}.hdLoi .hdNut{margin:8px auto 4px;padding:6px 26px}" +
      ".hdTua{font-size:28px}.hdMo{font-size:15px;margin-top:2px}.hdBe{margin:8px 0 2px;gap:12px}.hdBe button{padding:8px;font-size:19px}.hdBe img{width:74px;height:74px;border-width:4px;margin-bottom:4px}.hdBe .ca img{width:56px;height:56px;margin:9px -7px}.hdBe small{font-size:13px}.hdNut{margin-top:4px;padding:6px 20px}}";
    document.head.appendChild(s);
  }
  function mo(html, dieuKhien) {     // hộp thoại: giữ phím mũi tên / OK / số cho riêng nó
    css(); var n = document.createElement("div"); n.className = "hdNen"; n.setAttribute("data-giu-icon", ""); n.innerHTML = '<div class="hdHop" role="dialog" aria-modal="true">' + html + "</div>";
    document.body.appendChild(n); HoiDap.dangMo = true;
    function nut() { return [].slice.call(n.querySelectorAll("button,a[href]")).filter(function (b) { return !b.disabled && b.offsetParent; }); }
    function phim(e) {
      if (document.getElementById("dgMan")) return;             // màn hết giờ chơi của bố mẹ đang mở
      if (e.keyCode === 461 || e.keyCode === 10009 || e.key === "Escape" || e.key === "GoBack") return;      // nút Quay lại: để dieu-khien-tv.js lo
      var k = e.key, c = e.keyCode, ds = nut(), cu = document.activeElement, i = ds.indexOf(cu);
      if (dieuKhien && dieuKhien(e) === true) { e.preventDefault(); e.stopImmediatePropagation(); return; }
      var h = { 37: [-1, 0], 38: [0, -1], 39: [1, 0], 40: [0, 1] }[c] || { ArrowLeft: [-1, 0], ArrowUp: [0, -1], ArrowRight: [1, 0], ArrowDown: [0, 1] }[k];
      if (h) {
        e.preventDefault(); if (i < 0) { if (ds[0]) ds[0].focus(); }
        else {
          var r = cu.getBoundingClientRect(), x = r.left + r.width / 2, y = r.top + r.height / 2, tot = null, it = 1e9;
          ds.forEach(function (b) { if (b === cu) return; var q = b.getBoundingClientRect(), dx = q.left + q.width / 2 - x, dy = q.top + q.height / 2 - y, t = dx * h[0] + dy * h[1]; if (t < 8) return; var d = t + 2.5 * Math.abs(h[0] ? dy : dx); if (d < it) { it = d; tot = b; } });
          if (tot) tot.focus();
        }
      } else if (c === 13 || k === "Enter" || k === " ") { e.preventDefault(); if (!e.repeat) (i >= 0 ? cu : ds[0]).click(); }
      e.stopImmediatePropagation();
    }
    function chan(e) { e.stopImmediatePropagation(); }
    addEventListener("keydown", phim, true); addEventListener("keyup", chan, true);
    ["pointerdown", "touchstart", "mousedown", "click"].forEach(function (ev) { n.addEventListener(ev, function (e) { e.stopPropagation(); }); });
    return { n: n, dong: function () { removeEventListener("keydown", phim, true); removeEventListener("keyup", chan, true); n.remove(); HoiDap.dangMo = false; } };
  }
  function laAnh(s, mon) {
    if (mon && !/anh|english|flyer/i.test(String(mon))) return false;
    var t = String(s || "").trim();
    if (!t || /^(lucie|lucas|ciecas|level|combo|boss|ok|top|vip|mini|game)\b/i.test(t)) return false;
    return /[a-z]{2}/i.test(t) && !/[ăâđêôơưáàảãạấầẩẫậắằẳẵặéèẻẽẹếềểễệíìỉĩịóòỏõọốồổỗộớờởỡợúùủũụứừửữựýỳỷỹỵ]/i.test(t);
  }

  function hoi(o) {
    var be = o.be === "lucas" ? "lucas" : "lucie";
    return tai(be).then(function (ds) {
      var q = chon(be, ds, o.mon), dap = tron([q[3], q[4], q[5], q[6]].filter(Boolean)), xong = false, luc = Date.now(), daGoiY = false;
      var lvInfo = (window.LinhVat && typeof LinhVat.thongTinBuff === "function") ? LinhVat.thongTinBuff(be) : null;
      var lvHead = "";
      if (lvInfo) {
        var btnGy = lvInfo.sanGoiY
          ? '<button type="button" class="hdGoiY" style="background:linear-gradient(135deg,#fde047,#f59e0b);color:#1e1b4b;border:2px solid #fff;padding:6px 12px;font-size:15px;border-radius:999px;box-shadow:0 3px 0 #b45309;white-space:nowrap;">⚡ Gợi ý 50/50</button>'
          : '<span style="background:#1e1b4b;color:#fde047;padding:5px 10px;border-radius:999px;font-size:13px;font-weight:800;white-space:nowrap;">⚡ Nộ ' + lvInfo.no + '/' + lvInfo.noMax + '</span>';
        lvHead = '<span style="display:inline-flex;align-items:center;gap:6px;">' + LinhVat.veHtml(lvInfo.lv, lvInfo.cap, 38) + btnGy + '</span>';
      }
      return new Promise(function (tra) {
        var h = mo('<div class="hdDau ' + be + '"><img src="' + mat(be) + '" alt=""><span class="g">' + esc(o.tieuDe || TEN[be]) + " · " + esc(q[0]) + (chuoi[be] > 1 ? " · Chuỗi đúng " + chuoi[be] : "") + '</span>' + lvHead + '<button type="button" class="hdDoc">🔊 Đọc</button></div><div class="hdCau">' + esc(q[2]) + '</div><div class="hdDs">' +
          dap.map(function (d, i) { return '<button type="button" data-i="' + i + '"><b>' + (i + 1) + "</b><span>" + esc(d) + "</span></button>"; }).join("") + '</div><div class="hdLoi" aria-live="polite"></div>', function (e) {
            var m = /^[1-4]$/.exec(e.key) || (e.keyCode >= 49 && e.keyCode <= 52 ? [String(e.keyCode - 48)] : null);
            if (m && !xong && nut[+m[0] - 1] && !nut[+m[0] - 1].disabled) { dapAn(+m[0] - 1); return true; }
            if ((e.key === "5" || e.key === "g" || e.key === "G") && !xong && !daGoiY) { kichGoiY(); return true; }
          });
        var nut = [].slice.call(h.n.querySelectorAll(".hdDs button")), loi = h.n.querySelector(".hdLoi");
        function kichGoiY() {
          if (xong || daGoiY || !window.LinhVat || typeof LinhVat.dungGoiY !== "function") return;
          var rGy = LinhVat.dungGoiY(be);
          if (!rGy || !rGy.ok) return;
          daGoiY = true;
          tieng("gioi");
          var saiIdx = [];
          for (var k = 0; k < dap.length; k++) if (dap[k] !== q[3]) saiIdx.push(k);
          tron(saiIdx);
          var bo = saiIdx.slice(0, Math.min(2, saiIdx.length - 1));
          for (var b0 = 0; b0 < bo.length; b0++) {
            nut[bo[b0]].disabled = true;
            nut[bo[b0]].classList.add("mo");
            nut[bo[b0]].style.textDecoration = "line-through";
          }
          var gyBtn = h.n.querySelector(".hdGoiY");
          if (gyBtn) { gyBtn.disabled = true; gyBtn.style.opacity = "0.5"; gyBtn.textContent = "⚡ Đã kích hoạt!"; }
          loi.innerHTML = '<div style="color:#d97706;">⚡ <b>' + esc(rGy.ten) + '</b> vừa phóng tia sét gạch bỏ 2 đáp án sai!</div>';
          for (var f0 = 0; f0 < nut.length; f0++) if (!nut[f0].disabled) { nut[f0].focus(); break; }
        }
        var gyEl = h.n.querySelector(".hdGoiY");
        if (gyEl) gyEl.onclick = kichGoiY;
        function docHet() {
          var dsDoc = [{ text: q[2], en: laAnh(q[2], q[0]) }];
          for (var di = 0; di < dap.length; di++) {
            dsDoc.push({ text: "Đáp án " + (di + 1), en: false });
            dsDoc.push({ text: dap[di], en: laAnh(dap[di], q[0]) });
          }
          noiChuoi(dsDoc, 180);
        }
        function doc() { docHet(); }
        function dapAn(i) {
          if (xong || Date.now() - luc < 350) return; xong = true; choNoi++;      // chống bấm nhầm khi hộp vừa hiện
          var ok = dap[i] === q[3];
          var chuoiTruoc = chuoi[be] || 0;
          ghi(be, o.game, q, ok);
          var lvMsg = "";
          if (window.LinhVat && typeof LinhVat.khiTraLoi === "function") {
            var lvKq = LinhVat.khiTraLoi(be, ok, q[0]);
            if (lvKq) {
              if (lvKq.khienCuu) {
                chuoi[be] = chuoiTruoc;
                lvMsg = '<div style="color:#0284c7;font-size:.88em;margin-top:4px;">❄️ Khiên Hộ Mệnh của ' + esc(lvKq.lv.ten) + ' đã bảo vệ chuỗi Combo!</div>';
              } else {
                var bits = [];
                if (ok && chuoi[be] >= 10) bits.push("👑 BẤT BẠI x" + chuoi[be] + "!");
                else if (ok && chuoi[be] >= 5) bits.push("⚡ THẦN TỐC x" + chuoi[be] + "!");
                else if (ok && chuoi[be] >= 3) bits.push("🔥 SIÊU COMBO x" + chuoi[be] + "!");
                if (lvKq.lenCap) bits.push("🌟 " + esc(lvKq.lv.ten) + " TIẾN HÓA CẤP " + lvKq.capMoi + "!");
                if (lvKq.lenCapPhu && lvKq.lvPhu) bits.push("🛡️ " + esc(lvKq.lvPhu.ten) + " lên CẤP " + lvKq.capMoiPhu + "!");
                if (lvKq.hoiTim) bits.push("💖 Thần Thú hồi +1 Tim bảo vệ!");
                if (lvKq.xuThuong > 0) bits.push("💎 Thưởng nóng +" + lvKq.xuThuong + " xu CIECAS!");
                if (lvKq.trung && lvKq.trung.vuaSanSang) bits.push("🥚 TRỨNG THẦN BÍ VỪA NỨT VỎ! Về Trang Chủ đập trứng ngay!");
                if (bits.length) lvMsg = '<div style="color:#d97706;font-size:.88em;margin-top:4px;">' + bits.join(" · ") + '</div>';
              }
            }
          }
          if (ok && window.TienHoaNV && typeof TienHoaNV.congExp === "function") {
            var ngocBonus = (chuoi[be] > 0 && chuoi[be] % 5 === 0) ? 1 : 0;
            var thKq = TienHoaNV.congExp(be, 15 + Math.min(20, (chuoi[be] || 0) * 2), ngocBonus);
            if (typeof TienHoaNV.napNo === "function") TienHoaNV.napNo(be, 1);
            if (thKq) {
              var thBits = [];
              if (thKq.lenBac) thBits.push("👑 ANH HÙNG TIẾN HÓA BẬC " + thKq.bacMoi + ": " + esc(thKq.tenBac) + "! (+" + thKq.xuThuong + " xu)");
              else if (thKq.lenCap) thBits.push("⬆️ Anh Hùng lên Cấp " + thKq.lvMoi + "! (+1 Ngọc Tiến Hóa)");
              if (ngocBonus > 0 && !thKq.lenCap) thBits.push("🔮 Nhặt +1 Ngọc Tiến Hóa (chuỗi " + chuoi[be] + ")!");
              if (thBits.length) lvMsg += '<div style="color:#7c3aed;font-size:.9em;font-weight:900;margin-top:4px;">' + thBits.join(" · ") + '</div>';
            }
          }
          if (ok && window.TrangBi3D && typeof TrangBi3D.khiTraLoiDung === "function") {
            var tbKq = TrangBi3D.khiTraLoiDung(be, q[0], chuoi[be]);
            if (tbKq) {
              var tbBits = [];
              if (tbKq.tamMonMoi) tbBits.push("🌈 HỘI TỤ TAM MÔN (+45% Công · +30% Xu · +5💎 · +20 xu)!");
              if (tbKq.lenCapMon) tbBits.push("🎓 Vũ khí Học Viện lên Lv." + tbKq.capMonMoi + "!");
              if (tbKq.manhCong > 0) tbBits.push("💎 Nhặt +" + tbKq.manhCong + " Mảnh Tinh Thạch rèn đồ!");
              if (tbBits.length) lvMsg += '<div style="color:#0284c7;font-size:.88em;font-weight:900;margin-top:4px;">' + tbBits.join(" · ") + '</div>';
            }
          }
          var klRes = (ok && window.KhungKyLuc && typeof KhungKyLuc.capNhatKyLucChuoi === "function") ? KhungKyLuc.capNhatKyLucChuoi(be, chuoi[be]) : null;
          if (ok && window.SieuNangCap && typeof SieuNangCap.khiTraLoiDung === "function") {
            var sncKq = SieuNangCap.khiTraLoiDung(be, chuoi[be]);
            if (sncKq && sncKq.fever) lvMsg += '<div style="color:#ea580c;font-size:.9em;font-weight:900;margin-top:4px;">🔥 FEVER x2 XU! Thưởng nóng +' + sncKq.xuThem + ' Xu CIECAS!</div>';
          }
          if (klRes && klRes.pha) {
            lvMsg = '<div style="color:#db2777;font-size:.95em;font-weight:900;margin-top:4px;">🏆 PHÁ KỶ LỤC GIA ĐÌNH! ' + esc(klRes.ten) + ' đạt chuỗi ' + klRes.chuoi + ' câu đúng liên tiếp!</div>' + lvMsg;
          }
          tieng(ok ? "dung" : "sai", ok ? { toc: 1 + 0.05 * Math.min(5, chuoi[be] - 1) } : null);   // đúng liên tiếp: tiếng cao dần
          nut.forEach(function (b, j) { b.disabled = true; b.classList.add(dap[j] === q[3] ? "dung" : j === i ? "sai" : "mo"); });
          var khen = (ok && klRes && klRes.pha)
            ? (klRes.ten + " vừa phá kỷ lục mới, xuất sắc quá!")
            : ((ok && chuoi[be] >= 2 && window.KhungKyLuc && typeof KhungKyLuc.cauKhenDichDanh === "function")
                ? KhungKyLuc.cauKhenDichDanh(be, chuoi[be])
                : ["Đúng rồi, giỏi quá!", "Chính xác!", "Tuyệt vời!", "Con làm tốt lắm!"][Math.floor(Math.random() * 4)]);
          loi.innerHTML = "<div>" + (ok ? "🎉 " + khen : "Đáp án đúng là: <b>" + esc(q[3]) + "</b>") + (q[7] && !ok ? "<br>" + esc(q[7]) : "") + "</div>" + lvMsg + '<button type="button" class="hdNut">Chơi tiếp</button>';
          var b = loi.querySelector("button"), het = false; b.focus();
          if (ok) {
            noi(khen);
          } else {
            var dsSai = [{ text: "Đáp án đúng là", en: false }, { text: q[3], en: laAnh(q[3], q[0]) }];
            if (q[7]) dsSai.push({ text: q[7], en: laAnh(q[7], q[0]) });
            noiChuoi(dsSai, 60);
          }
          function tiep() { if (het) return; het = true; choNoi++; try { speechSynthesis.cancel(); } catch (e) {} clearTimeout(hen); h.dong(); tra({ dung: ok, mon: q[0], chuoi: chuoi[be], cau: q[2] }); }
          var hen = setTimeout(tiep, ok ? (lvMsg ? 2700 : 1800) : (q[7] ? 8500 : 6500)); b.onclick = tiep;
        }
        nut.forEach(function (b, i) { b.onclick = function () { dapAn(i); }; });
        h.n.querySelector(".hdDoc").onclick = doc; nut[0].focus(); tieng("mo-hoi");
        if (batTuDoc() || be === "lucas" || o.doc) docHet();
      });
    });
  }
  function chonBe(o) {
    tai("lucie"); tai("lucas");
    return new Promise(function (tra) {
      var h = mo('<h1 class="hdTua">' + esc(o.ten) + '</h1><p class="hdMo">' + esc(o.moTa || "") + '</p><div class="hdBe"><button type="button" data-c="lucie"><img src="' + mat("lucie") + '" alt="">' + TEN.lucie + '<small>' + esc((o.phu || {}).lucie || "Lớp 3") + '</small></button><button type="button" class="lucas" data-c="lucas"><img src="' + mat("lucas") + '" alt="">' + TEN.lucas + "<small>" + esc((o.phu || {}).lucas || "Lớp 1") + "</small></button>" +
        (o.hai ? '<button type="button" class="ca" data-c="ca"><span><img src="' + mat("lucie") + '" alt=""><img src="' + mat("lucas") + '" alt=""></span>Hai chị em<small>' + esc(o.hai === true ? "Chơi cùng nhau" : o.hai) + "</small></button>" : "") + '</div><div class="hdGiua"><button type="button" class="hdNut" data-c="ve" style="background:#6b7280;box-shadow:0 5px 0 #4b5563">Trang chủ</button></div>', function (e) {
          var i = ["1", "2", "3"].indexOf(e.key); if (i >= 0) { var b = h.n.querySelectorAll(".hdBe button")[i]; if (b) b.click(); return true; }
        });
      h.n.querySelectorAll("[data-c]").forEach(function (b) { b.onclick = function () { var c = b.getAttribute("data-c"); choNoi++; try { speechSynthesis.cancel(); } catch (e) {} tieng("bam"); if (c === "ve") { location.href = GOC.replace(/games\/anh-chung\/$/, ""); return; } h.dong(); tra(c); }; });
      h.n.querySelector("[data-c]").focus();
      if (batTuDoc() && o.ten) noiSau(o.ten + (o.moTa ? ". " + o.moTa : ""), 350);
    });
  }
  function ketQua(o) {
    return new Promise(function (tra) {
      var ds = o.nut || ["Chơi lại", "Trang chủ"], s = o.sao == null ? null : Math.max(0, Math.min(3, o.sao));
      tieng(s === 0 ? "co-len" : "thang");
      if (o.noi) noiSau(o.noi, 850);
      else if (batTuDoc()) noiSau((o.tieuDe || "Hoàn thành!") + (o.dong && o.dong.length ? ". " + o.dong.join(". ") : ""), 850);
      var h = mo('<div class="hdGiua">' + (o.be && o.be !== "ca" ? '<img src="' + mat(o.be) + '" alt="" style="width:110px;height:110px;border-radius:50%;object-fit:cover;border:6px solid #ffb703">' : "") + '<h1 class="hdTua">' + esc(o.tieuDe || "Hoàn thành!") + "</h1>" + (s == null ? "" : '<div class="hdSao">' + "★★★".slice(0, s) + "<i>" + "★★★".slice(s) + "</i></div>") + '<p class="hdMo">' + (o.dong || []).map(esc).join("<br>") + "</p><div>" + ds.map(function (x, i) { return '<button type="button" class="hdNut" data-i="' + i + '">' + esc(x) + "</button>"; }).join("") + "</div></div>");
      h.n.querySelectorAll("[data-i]").forEach(function (b) { b.onclick = function () { var i = +b.getAttribute("data-i"); if (ds[i] === "Trang chủ") { location.href = GOC.replace(/games\/anh-chung\/$/, ""); return; } h.dong(); tra(i); }; });
      var n0 = h.n.querySelector("[data-i]"); if (n0) setTimeout(function () { n0.focus(); }, 500);
    });
  }
  window.HoiDap = { hoi: hoi, chonBe: chonBe, ketQua: ketQua, noi: noi, noiSau: noiSau, tieng: tieng, nap: nap, tai: tai, mat: mat, TEN: TEN, dangMo: false, moHop: mo };
})();
