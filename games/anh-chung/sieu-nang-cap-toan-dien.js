/* SIÊU NÂNG CẤP TOÀN DIỆN (31/12/2026) — Chạy mượt 60fps trên Smart TV LG (Chrome 68 / Thuần ES5)
   1. 🎨 5 Chủ Đề Sảnh Trang Chủ ("Đổi Cảnh Nền") cho Lucie & Lucas tự trang trí sảnh game TV/iPad.
   2. 🔥 FEVER MODE x2 XU: Đạt chuỗi 3+ câu đúng liên tiếp ở BẤT KỲ game nào -> bùng hào quang cầu vồng + thưởng nóng Xu CIECAS!
   3. 🎁 RƯƠNG KHO BÁU RƠI BẤT NGỜ 3D: Cứ mỗi 5 câu trả lời đúng -> rơi Rương Kho Báu, bấm/OK 3 lần đập mở nhận Xu + Tinh Thạch + EXP + Điểm Ấp Trứng! */
(function (root) {
  "use strict";
  if (root.SieuNangCap) return;

  function rdJson(k, fb) { try { var s = localStorage.getItem(k); return s ? JSON.parse(s) : fb; } catch (e) { return fb; } }
  function wrJson(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  /* ==================== 1. 5 CHỦ ĐỀ SẢNH TRANG CHỦ ==================== */
  var THEMES = [
    {
      id: "may", ten: "🌈 Mây Sáng",
      bg: "linear-gradient(170deg, #8fd3ff 0%, #c9ecff 42%, #ffe3f1 100%) fixed",
      ink: "#2b2140", sub: "#334155", headerBg: "transparent"
    },
    {
      id: "nganha", ten: "🌌 Ngân Hà",
      bg: "radial-gradient(circle at 20% 12%, #4c1d95 0%, #1e1b4b 46%, #020617 100%) fixed",
      ink: "#fef9c3", sub: "#bae6fd", headerBg: "rgba(15,23,42,.35)"
    },
    {
      id: "lehoi", ten: "🏮 Lễ Hội Xuân",
      bg: "radial-gradient(circle at 50% 8%, #fde047 0%, #dc2626 38%, #7f1d1d 100%) fixed",
      ink: "#fef08a", sub: "#ffedd5", headerBg: "rgba(127,29,29,.28)"
    },
    {
      id: "sanho", ten: "🌊 Đảo San Hô",
      bg: "linear-gradient(170deg, #06b6d4 0%, #0284c7 48%, #0f766e 100%) fixed",
      ink: "#ffffff", sub: "#e0f2fe", headerBg: "rgba(14,116,144,.25)"
    },
    {
      id: "cotich", ten: "🌲 Rừng Cổ Tích",
      bg: "radial-gradient(circle at 50% 10%, #4ade80 0%, #15803d 42%, #052e16 100%) fixed",
      ink: "#fef08a", sub: "#dcfce7", headerBg: "rgba(5,46,22,.28)"
    }
  ];

  function laTrangChu() {
    return (location.pathname === "/" || /\/index\.html$/i.test(location.pathname)) && location.pathname.indexOf("/games/") === -1;
  }

  function layThemeIdx() {
    var id = "";
    try { id = localStorage.getItem("ll_theme_home") || "may"; } catch (e) {}
    for (var i = 0; i < THEMES.length; i++) if (THEMES[i].id === id) return i;
    return 0;
  }

  function apDungTheme(idx) {
    if (!laTrangChu()) return;
    var th = THEMES[idx % THEMES.length] || THEMES[0];
    try { localStorage.setItem("ll_theme_home", th.id); } catch (e) {}
    document.body.style.background = th.bg;
    var stEl = document.getElementById("ll-theme-css");
    if (!stEl) {
      stEl = document.createElement("style");
      stEl.id = "ll-theme-css";
      document.head.appendChild(stEl);
    }
    if (th.id === "may") {
      stEl.textContent = "";
    } else {
      stEl.textContent =
        "header h1, header .sub, footer, footer a { color:" + th.ink + " !important; text-shadow:0 2px 6px rgba(0,0,0,.45); }" +
        "header .sub { color:" + th.sub + " !important; }" +
        ".filter-bar button { background:rgba(15,23,42,.72) !important; color:#fef9c3 !important; border-color:rgba(253,224,71,.5) !important; }" +
        ".filter-bar button.on { background:linear-gradient(135deg,#fde047,#f59e0b) !important; color:#1e1b4b !important; }";
    }
    var btn = document.getElementById("ll-home-theme-btn");
    if (btn) btn.innerHTML = "🎨 " + th.ten;
  }

  function ganNutThemeTrangChu() {
    if (!laTrangChu()) return;
    var dai = document.getElementById("ll-dai-linh-vat");
    if (!dai || !dai.lastElementChild) return;
    var idx = layThemeIdx();
    apDungTheme(idx);
    var btn = document.getElementById("ll-home-theme-btn");
    if (!btn) {
      btn = document.createElement("button");
      btn.id = "ll-home-theme-btn";
      btn.type = "button";
      btn.style.cssText = "border:0;border-radius:13px;padding:8px 11px;background:linear-gradient(135deg,#06b6d4,#7c3aed);color:#fff;font:900 13px/1.1 inherit;cursor:pointer;box-shadow:0 3px 0 #3b0764;";
      dai.lastElementChild.appendChild(btn);
    }
    btn.innerHTML = "🎨 " + THEMES[idx].ten;
    btn.onclick = function () {
      var next = (layThemeIdx() + 1) % THEMES.length;
      apDungTheme(next);
      try { if (root.HoiDap && root.HoiDap.tieng) root.HoiDap.tieng("lap-lanh"); } catch (e) {}
    };
  }

  /* ==================== 2. THANH FEVER x2 XU & RƯƠNG RƠI BẤT NGỜ 3D ==================== */
  var feverBanner = null;
  var feverTimer = null;
  var ruongDangMo = false;

  function hienFever(be, chuoi, xuCong) {
    var thanh = document.getElementById("track"); if (thanh && thanh.offsetWidth) return;   // Đua Xe đã tự báo chuỗi đúng, dải này che thanh đường đua
    if (!feverBanner) {
      feverBanner = document.createElement("div");
      feverBanner.id = "ll-fever-bar";
      feverBanner.setAttribute("data-giu-icon", "");
      feverBanner.style.cssText =
        "position:fixed;left:50%;top:10px;transform:translateX(-50%);z-index:2147483000;" +
        "padding:7px 18px;border-radius:999px;border:3px solid #fef08a;" +
        "background:linear-gradient(90deg,#f43f5e,#f59e0b,#10b981,#3b82f6,#a855f7);" +
        "color:#fff;font:900 16px/1.15 'Baloo 2',system-ui,sans-serif;text-shadow:0 2px 4px rgba(0,0,0,.45);" +
        "box-shadow:0 8px 24px rgba(0,0,0,.4);pointer-events:none;white-space:nowrap;display:none;";
      document.body.appendChild(feverBanner);
    }
    var tenBe = be === "lucas" ? "Lucas" : "Lucie";
    feverBanner.textContent = "🔥 SIÊU NHIỆT FEVER x2 XU! " + tenBe + " đúng " + chuoi + " câu liên tiếp (+" + xuCong + " Xu)!";
    feverBanner.style.display = "block";
    if (feverTimer) clearTimeout(feverTimer);
    feverTimer = setTimeout(function () {
      if (feverBanner) feverBanner.style.display = "none";
    }, 3400);
  }

  function moRuongBatNgo(be) {
    if (ruongDangMo) return;
    ruongDangMo = true;
    var b = be === "lucas" ? "lucas" : "lucie";
    var tenBe = b === "lucas" ? "Tường Minh (Lucas)" : "Tường San (Lucie)";
    var dap = 0;

    var wrap = document.createElement("div");
    wrap.id = "ll-ruong-ngau-nhien";
    wrap.setAttribute("data-giu-icon", "");
    wrap.style.cssText =
      "position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147483500;background:rgba(15,23,42,.82);" +
      "display:flex;align-items:center;justify-content:center;padding:16px;font-family:'Baloo 2',system-ui,sans-serif;";
    wrap.innerHTML =
      '<div style="background:linear-gradient(160deg,#312e81,#1e1b4b 60%,#78350f);border:4px solid #fde047;border-radius:26px;' +
      'padding:20px 24px;max-width:460px;width:100%;text-align:center;color:#fff;box-shadow:0 16px 48px rgba(0,0,0,.6);">' +
        '<div style="font-size:15px;font-weight:800;color:#7dd3fc;">✨ PHẦN THƯỞNG BẤT NGỜ CHO ' + tenBe.toUpperCase() + '!</div>' +
        '<div style="font-size:24px;font-weight:900;color:#fde047;margin:4px 0 10px;">🎁 RƯƠNG KHO BÁU RƠI!</div>' +
        '<div id="ll-rn-icon" style="font-size:84px;line-height:1.1;margin:6px 0 10px;transition:transform .12s;">🎁</div>' +
        '<div id="ll-rn-msg" style="font-size:15.5px;color:#fef9c3;font-weight:700;margin-bottom:14px;">Bấm nút hoặc nhấn OK 3 lần để đập mở kho báu bí mật!</div>' +
        '<button type="button" id="ll-rn-btn" style="width:100%;border:3px solid #fef08a;border-radius:16px;padding:12px 16px;' +
        'background:linear-gradient(135deg,#f59e0b,#ef4444);color:#fff;font:900 19px/1.1 inherit;cursor:pointer;box-shadow:0 5px 0 #991b1b;">🔨 ĐẬP MỞ RƯƠNG! (0/3)</button>' +
      '</div>';
    document.body.appendChild(wrap);

    var btn = document.getElementById("ll-rn-btn");
    var ico = document.getElementById("ll-rn-icon");
    var msg = document.getElementById("ll-rn-msg");
    if (btn) btn.focus();

    function dongRuong() {
      root.removeEventListener("keydown", onKey, true);
      if (wrap.parentNode) wrap.parentNode.removeChild(wrap);
      ruongDangMo = false;
    }

    function xuLyDap() {
      dap++;
      if (dap < 3) {
        try { if (root.HoiDap && root.HoiDap.tieng) root.HoiDap.tieng("nhay"); } catch (e) {}
        if (ico) {
          ico.style.transform = "scale(" + (1 + dap * 0.14) + ") rotate(" + (dap % 2 ? -10 : 10) + "deg)";
        }
        btn.textContent = "🔨 ĐẬP MẠNH LÊN! (" + dap + "/3)";
        return;
      }
      if (dap > 3) { dongRuong(); return; }
      var xu = 12 + Math.floor(Math.random() * 19); // 12 -> 30 Xu CIECAS!
      var tinhThach = 4 + Math.floor(Math.random() * 6);
      var exp = 20 + Math.floor(Math.random() * 16);
      try {
        if (root.ViSao && typeof root.ViSao.cong === "function") root.ViSao.cong(b, xu, "Rương Kho Báu Bất Ngờ");
        if (root.TrangBi3D && typeof root.TrangBi3D.congTinhThach === "function") root.TrangBi3D.congTinhThach(b, tinhThach);
        if (root.TienHoaNV && typeof root.TienHoaNV.congExp === "function") root.TienHoaNV.congExp(b, exp, 1);
        if (root.VuonTrung && typeof root.VuonTrung.congDiemAp === "function") root.VuonTrung.congDiemAp(b, 2);
        if (root.HoiDap && root.HoiDap.tieng) root.HoiDap.tieng("thang");
        if (root.HoiDap && root.HoiDap.noi) root.HoiDap.noi("Chúc mừng con mở được rương kho báu!");
      } catch (e) {}
      if (ico) { ico.textContent = "💎"; ico.style.transform = "scale(1.25)"; }
      if (msg) {
        msg.innerHTML =
          '<span style="color:#4ade80;font-size:18px;font-weight:900;">🪙 +' + xu + ' Xu CIECAS</span><br>' +
          '💎 +' + tinhThach + ' Mảnh Tinh Thạch · ⚡ +' + exp + ' EXP · 🥚 +2 Điểm Ấp Trứng!';
      }
      btn.textContent = "🎉 Nhận Quà & Chơi Tiếp!";
      btn.style.background = "linear-gradient(135deg,#22c55e,#16a34a)";
      btn.style.boxShadow = "0 5px 0 #14532d";
    }

    function onKey(e) {
      if (e.key === "Enter" || e.key === " " || e.keyCode === 13) {
        e.preventDefault(); e.stopImmediatePropagation();
        xuLyDap();
      } else if (e.key === "Escape" || e.key === "GoBack" || e.keyCode === 461) {
        e.preventDefault(); e.stopImmediatePropagation();
        dongRuong();
      } else { e.preventDefault(); e.stopImmediatePropagation(); }
    }
    root.addEventListener("keydown", onKey, true);
    btn.onclick = xuLyDap;
  }

  // Rương chỉ hiện lúc rảnh: không đè lên câu hỏi, trận boss hay lúc đang đua (bấm OK sẽ trả lời nhầm câu bị che).
  // Game báo bận bằng window.__dangBan = () => true/false. Thoát game khi chưa mở thì lần sau vào game mở tiếp.
  var henRuong = null;
  function choRoiMo() {
    if (henRuong) return;
    var ranh = 0;
    henRuong = setInterval(function () {
      var ban = false; try { ban = !!(root.__dangBan && root.__dangBan()); } catch (e) {}
      ranh = ban || ruongDangMo || document.hidden ? 0 : ranh + 1;
      if (ranh < 3) return;
      var be = ["lucie", "lucas"].filter(function (c) { return (rdJson("ll_snc_" + c, {}).choMo || 0) > 0; })[0];
      if (!be) { clearInterval(henRuong); henRuong = null; return; }
      var st = rdJson("ll_snc_" + be, {}); st.choMo--; wrJson("ll_snc_" + be, st);
      ranh = 0; moRuongBatNgo(be);
    }, 400);
  }

  /* ==================== 3. GHI NHẬN KHI TRẢ LỜI ĐÚNG Ở MỌI GAME ==================== */
  function khiTraLoiDung(be, chuoi) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var st = rdJson("ll_snc_" + b, { demDung: 0 });
    st.demDung = (st.demDung || 0) + 1;
    wrJson("ll_snc_" + b, st);

    var kq = { fever: false, xuThem: 0, roiRuong: false };
    if (chuoi >= 3) {
      kq.fever = true;
      kq.xuThem = Math.min(8, 2 + Math.floor(chuoi / 2));
      try {
        if (root.ViSao && typeof root.ViSao.cong === "function") {
          root.ViSao.cong(b, kq.xuThem, "Fever x2 chuỗi " + chuoi + " câu đúng");
        }
      } catch (e) {}
      hienFever(b, chuoi, kq.xuThem);
    }
    if (st.demDung % 5 === 0) {
      kq.roiRuong = true;
      st.choMo = Math.min(3, (st.choMo || 0) + 1); wrJson("ll_snc_" + b, st);
      choRoiMo();
    }
    return kq;
  }

  root.SieuNangCap = {
    THEMES: THEMES,
    apDungTheme: apDungTheme,
    ganNutThemeTrangChu: ganNutThemeTrangChu,
    khiTraLoiDung: khiTraLoiDung,
    moRuongBatNgo: moRuongBatNgo,
    hienFever: hienFever
  };

  function boot() {
    ganNutThemeTrangChu();
    setTimeout(ganNutThemeTrangChu, 850);
    if (root.__dangBan) setTimeout(choRoiMo, 3000);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  root.addEventListener("dongbo", ganNutThemeTrangChu);
})(window);
