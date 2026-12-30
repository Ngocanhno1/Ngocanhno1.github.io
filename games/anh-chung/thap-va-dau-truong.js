/* THÁP VÔ TẬN 100 TẦNG + ĐẤU TRƯỜNG THẦN THÚ CHỊ EM 3D (31/12/2026)
   - Tương thích 100% Smart TV LG (webOS 5 / Chrome 68 / ES5 thuần, 0 optional chaining, 0 inset, 0 backdrop-filter, 0 shadowBlur).
   - Không thêm thẻ game rác vào Trang Chủ — mở thẳng bằng 2 nút trên thanh tiện ích Trang Chủ!
   - 1. Tháp Vô Tận 100 Tầng: leo từ Tầng 1 -> 100 gặp quái có chiêu kết hợp (Giáp Băng, Phân Thân Ảo Ảnh, Phản Đòn Lôi Đình,
        Đại Ma Vương Hồi Máu), Bảng Vàng so tài Lucie & Lucas, Rương Mốc mỗi 5 tầng thưởng Xu + Mảnh Tinh Thạch + Ngọc Tiến Hóa!
   - 2. Đấu Trường Thần Thú Chị Em 3D: Lucie (lớp 3) vs Lucas (lớp 1) mang cặp Thần Thú Công/Thủ + Trang Bị 3D thi đấu giao hữu
        trên cùng 1 màn hình TV, cả hai đều được nhận Cúp / Huy Chương + Xu CIECAS + EXP! */
(function (root) {
  if (root.ThapVaDauTruong) return;

  var BOSS_THAP = [
    { ma: "1f409", ten: "Rồng Ngọc Lục Bảo", mau: "#10b981" },
    { ma: "1f996", ten: "Khủng Long Bạo Chúa", mau: "#84cc16" },
    { ma: "1f988", ten: "Cá Mập Băng Giá", mau: "#0ea5e9" },
    { ma: "1f98d", ten: "Vua Khỉ Đột Lôi Thần", mau: "#f59e0b" },
    { ma: "1f47e", ten: "Chúa Tể Tinh Vân", mau: "#a855f7" },
    { ma: "1f916", ten: "Golem Kim Cương 3D", mau: "#38bdf8" },
    { ma: "1f419", ten: "Đại Bạch Tuộc Hỗn Mang", mau: "#c084fc" },
    { ma: "1f432", ten: "Hỏa Long Cổ Đại", mau: "#ef4444" },
    { ma: "1f98f", ten: "Tê Giác Giáp Sắt", mau: "#6366f1" },
    { ma: "1f479", ten: "ĐẠI MA VƯƠNG THÁP TẦNG", mau: "#f43f5e" }
  ];

  var BE_CUR = (localStorage.getItem("ll_be_hien_tai") || "lucie").toLowerCase();
  if (BE_CUR !== "lucas") BE_CUR = "lucie";

  function rdJson(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function wrJson(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  function docThap(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var o = rdJson("ll_thap100_" + b, null);
    if (!o || typeof o !== "object") return { tang: 1, maxTang: 0, thang: 0 };
    return { tang: Math.min(100, Math.max(1, o.tang || 1)), maxTang: Math.min(100, o.maxTang || 0), thang: o.thang || 0 };
  }
  function luuThap(be, o) { wrJson("ll_thap100_" + (be === "lucas" ? "lucas" : "lucie"), o); }

  function damBaoScripts(cb) {
    var need = [];
    if (!root.HoiDap) need.push("/games/anh-chung/hoi-dap.js");
    if (!root.DoHoa) need.push("/games/anh-chung/do-hoa-cao-cap.js");
    if (!root.TienHoaNV) need.push("/games/anh-chung/tien-hoa-nhan-vat.js");
    if (!root.TrangBi3D) need.push("/games/anh-chung/trang-bi-va-hoc-vien.js");
    if (!need.length) return cb();
    var left = need.length;
    need.forEach(function (src) {
      var sc = document.createElement("script");
      sc.src = src;
      sc.onload = sc.onerror = function () { if (--left <= 0) cb(); };
      (document.head || document.documentElement).appendChild(sc);
    });
  }

  function thuongXu(be, so, lyDo) {
    try {
      if (root.ViSao && typeof root.ViSao.cong === "function") { root.ViSao.cong(be, so, lyDo); return; }
      if (root.ViSao && typeof root.ViSao.dieuChinhXu === "function") { root.ViSao.dieuChinhXu(be, so, lyDo); return; }
    } catch (e) {}
  }

  function chieuTang(tang) {
    if (tang >= 76) return { id: "tamchieu", ten: "👑 Tam Chiêu Đại Ma Vương (Giáp + Phản + Hồi)", giap: 2, phanThan: true, phanDon: true, hoiMau: true };
    if (tang >= 46) return { id: "phandon", ten: "⚡ Phản Đòn Lôi Đình & Giáp Sắt", giap: 2, phanThan: false, phanDon: true, hoiMau: false };
    if (tang >= 21) return { id: "phanthan", ten: "🌀 Phân Thân Ảo Ảnh & Giáp Băng", giap: 1, phanThan: true, phanDon: false, hoiMau: false };
    return { id: "giapbang", ten: "❄️ Giáp Băng Hộ Mệnh", giap: tang >= 5 ? 1 : 0, phanThan: false, phanDon: false, hoiMau: false };
  }

  function tongLucBe(be) {
    var th = (root.TienHoaNV && root.TienHoaNV.thongTin) ? root.TienHoaNV.thongTin(be) : { atkMult: 1, defShield: 0, critPct: 8, bac: 1, lv: 1, no: 2 };
    var lv = (root.LinhVat && root.LinhVat.thongTinBuff) ? root.LinhVat.thongTinBuff(be) : { dmgMult: 1, defPct: 10, critPct: 6, xuMult: 1, phanDon: 10, hoiTim: 0 };
    var tb = (root.TrangBi3D && root.TrangBi3D.thongTin) ? root.TrangBi3D.thongTin(be) : { atkMult: 1, defPct: 0, khienTB: 0, critPct: 0, xuMult: 1 };
    return { th: th, lv: lv, tb: tb, atk: th.atkMult * lv.dmgMult * tb.atkMult, crit: Math.min(85, (th.critPct || 0) + (lv.critPct || 0) + (tb.critPct || 0)), xuMult: lv.xuMult * tb.xuMult };
  }

  // ==================== 1. THÁP VÔ TẬN 100 TẦNG (LEO THÁP 3D) ====================
  function moThap(beMacDinh) {
    if (beMacDinh === "lucie" || beMacDinh === "lucas") {
      BE_CUR = beMacDinh;
      localStorage.setItem("ll_be_hien_tai", BE_CUR);
    }
    damBaoScripts(function () {
      var old = document.getElementById("ll-modal-thap");
      if (old && old.parentNode) old.parentNode.removeChild(old);

      var be = BE_CUR;
      var stL = docThap("lucie"), stM = docThap("lucas");
      var sv = docThap(be);
      var tang = sv.tang;
      if (root.LinhVat && root.LinhVat.resetTran) root.LinhVat.resetTran(be);
      if (root.TienHoaNV && root.TienHoaNV.resetTran) root.TienHoaNV.resetTran(be);

      var wrap = document.createElement("div");
      wrap.id = "ll-modal-thap";
      wrap.setAttribute("data-giu-icon", "");
      wrap.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147481000;background:rgba(9,13,34,.95);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10px;font-family:'Baloo 2',system-ui,sans-serif;color:#fff;";
      wrap.innerHTML =
        '<div style="max-width:1040px;width:100%;background:#0f172a;border:3px solid #f97316;border-radius:24px;padding:12px 14px;display:flex;flex-direction:column;gap:8px;max-height:96vh;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
            '<div><h3 style="margin:0;color:#fde047;font-size:20px;">🗼 THÁP VÔ TẬN 100 TẦNG · <span id="thap-tang-lbl">Tầng ' + tang + '/100</span></h3>' +
            '<div style="font-size:12.5px;color:#38bdf8;font-weight:800;">🏆 Bảng Vàng: 👧 Lucie Tầng <b>' + stL.maxTang + '</b> · 👦 Lucas Tầng <b>' + stM.maxTang + '</b> · <span id="thap-chieu-lbl" style="color:#fda4af;"></span></div></div>' +
            '<div style="display:flex;gap:6px;align-items:center;">' +
              '<button type="button" id="thap-sw-lucie" style="border:2px solid ' + (be === "lucie" ? "#fde047" : "#475569") + ';background:#db2777;color:#fff;font:800 13px inherit;border-radius:10px;padding:5px 10px;cursor:pointer;">👧 Lucie</button>' +
              '<button type="button" id="thap-sw-lucas" style="border:2px solid ' + (be === "lucas" ? "#fde047" : "#475569") + ';background:#0284c7;color:#fff;font:800 13px inherit;border-radius:10px;padding:5px 10px;cursor:pointer;">👦 Lucas</button>' +
              '<button type="button" id="thap-close" style="border:0;background:#ef4444;color:#fff;font:900 14px inherit;border-radius:10px;padding:6px 13px;cursor:pointer;">Đóng</button>' +
            '</div>' +
          '</div>' +
          '<canvas id="thap-cv" width="960" height="430" style="width:100%;height:auto;max-height:58vh;border-radius:18px;border:2px solid #334155;background:#111827;display:block;"></canvas>' +
          '<div id="thap-log" style="text-align:center;font-size:14.5px;font-weight:800;color:#fef08a;min-height:22px;">Chọn hành động bên dưới để chinh phục Tầng ' + tang + '!</div>' +
          '<div style="display:flex;gap:8px;justify-content:center;flex-wrap:wrap;">' +
            '<button type="button" id="thap-atk" style="flex:1;min-width:190px;padding:11px 14px;border:2px solid #fff;border-radius:16px;background:linear-gradient(135deg,#22c55e,#15803d);color:#fff;font:900 16px inherit;cursor:pointer;box-shadow:0 4px 0 #14532d;">⚔️ Trả lời Tấn Công (1)</button>' +
            '<button type="button" id="thap-skill" style="flex:1;min-width:190px;padding:11px 14px;border:2px solid #e9d5ff;border-radius:16px;background:linear-gradient(135deg,#a855f7,#7c3aed);color:#fff;font:900 16px inherit;cursor:pointer;box-shadow:0 4px 0 #4c1d95;">✨ Kỹ Năng Anh Hùng (2)</button>' +
            '<button type="button" id="thap-fusion" style="flex:1;min-width:210px;padding:11px 14px;border:2px solid #fde047;border-radius:16px;background:linear-gradient(135deg,#f97316,#ec4899);color:#fff;font:900 16px inherit;cursor:pointer;box-shadow:0 4px 0 #9d174d;">🔥 HỢP THỂ SONG THÚ (3)</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(wrap);

      var cv = document.getElementById("thap-cv"), ctx = cv.getContext("2d");
      var alive = true, busy = false, t = 0, atkAnim = 0, bossHurt = 0, heroHurt = 0;
      var skillFx = null, fusionFx = null, floats = [];
      var boss, ch, bossHp, bossMax, bossGiap, daHoi, heroHp, heroMax;

      function lapTang(soT) {
        tang = Math.min(100, Math.max(1, soT));
        boss = BOSS_THAP[(tang - 1) % BOSS_THAP.length];
        ch = chieuTang(tang);
        var luc = tongLucBe(be);
        bossMax = Math.round(95 + tang * 22 + (tang % 5 === 0 ? 70 : 0));
        bossHp = bossMax; bossGiap = ch.giap; daHoi = false;
        heroMax = 120 + (luc.th.defShield || 0) * 20 + (luc.tb.khienTB || 0) * 20;
        heroHp = heroMax;
        document.getElementById("thap-tang-lbl").textContent = "Tầng " + tang + "/100 · " + boss.ten + (tang % 5 === 0 ? " (RƯƠNG MỐC!)" : "");
        document.getElementById("thap-chieu-lbl").textContent = ch.ten;
        capNut();
      }

      function themBay(txt, x, y, mau) { floats.push({ txt: txt, x: x, y: y, mau: mau || "#fde047", life: 1.4 }); }
      function setLog(s) { var el = document.getElementById("thap-log"); if (el) el.textContent = s; }

      function capNut() {
        var bSk = document.getElementById("thap-skill");
        var bFu = document.getElementById("thap-fusion");
        var th = (root.TienHoaNV && root.TienHoaNV.thongTin) ? root.TienHoaNV.thongTin(be) : { no: 0 };
        var ht = (root.LinhVat && root.LinhVat.thongTinHopThe) ? root.LinhVat.thongTinHopThe(be) : { no: 0, noCan: 3, sanSang: false, ten: "Hợp Thể" };
        if (bSk) { bSk.disabled = th.no < 2; bSk.style.opacity = th.no < 2 ? "0.5" : "1"; bSk.textContent = "✨ Skill Anh Hùng (" + th.no + "/2 Nộ) [2]"; }
        if (bFu) { bFu.disabled = !ht.sanSang; bFu.style.opacity = ht.sanSang ? "1" : "0.5"; bFu.textContent = "🔥 " + (ht.sanSang ? ht.ten : ("Hợp Thể (" + ht.no + "/" + ht.noCan + ")")) + " [3]"; }
      }

      function kiemTraThang() {
        if (bossHp > 0) return false;
        var luc = tongLucBe(be);
        var laMoc = tang % 5 === 0;
        var xu = Math.round((laMoc ? (18 + tang * 0.6) : 5) * luc.xuMult);
        var manh = laMoc ? 5 : 2;
        var ngoc = laMoc ? 2 : 0;
        thuongXu(be, xu, "Vượt Tháp Vô Tận Tầng " + tang);
        if (root.TrangBi3D) root.TrangBi3D.congTinhThach(be, manh);
        if (root.TienHoaNV) root.TienHoaNV.congExp(be, laMoc ? 90 : 35, ngoc);
        sv.maxTang = Math.max(sv.maxTang, tang);
        sv.tang = Math.min(100, tang + 1);
        sv.thang = (sv.thang || 0) + 1;
        luuThap(be, sv);
        if (root.HoiDap && root.HoiDap.tieng) root.HoiDap.tieng("thang");
        if (laMoc && root.NhacNen && root.NhacNen.chucMung) root.NhacNen.chucMung();
        themBay("🎉 VƯỢT TẦNG " + tang + "! +" + xu + "xu +" + manh + "💎", 480, 170, "#4ade80");
        setLog("🎉 CHIẾN THẮNG TẦNG " + tang + "! Nhận +" + xu + " xu, +" + manh + " Mảnh Tinh Thạch" + (ngoc ? " & +" + ngoc + " Ngọc Tiến Hóa!" : "! Đang lên Tầng " + sv.tang + "..."));
        setTimeout(function () { if (alive) lapTang(sv.tang); }, 1500);
        return true;
      }

      function quaiDanh() {
        var luc = tongLucBe(be);
        var hKh = (root.TienHoaNV && root.TienHoaNV.dungKhienHero) ? root.TienHoaNV.dungKhienHero(be) : { ok: false };
        var lKh = (!hKh.ok && root.LinhVat && root.LinhVat.dungKhien) ? root.LinhVat.dungKhien(be) : { ok: false };
        if (hKh.ok || (lKh && lKh.ok)) {
          themBay(hKh.ok ? "🛡️ GIÁP ANH HÙNG CHẮN ĐÒN!" : "❄️ KHIÊN THẦN THÚ CHẮN ĐÒN!", 240, 170, "#38bdf8");
          setLog("Khiên bảo vệ đã đỡ trọn đòn phản công của " + boss.ten + "!");
          return;
        }
        var dmgQ = Math.max(12, Math.round((24 + tang * 0.45) * (1 - Math.min(0.65, (luc.lv.defPct + luc.tb.defPct) / 100))));
        heroHp = Math.max(0, heroHp - dmgQ);
        heroHurt = 1;
        themBay("-" + dmgQ + " HP", 240, 180, "#f87171");
        if (heroHp <= 0) {
          setLog("Hết máu ở Tầng " + tang + "! Hãy rèn thêm Trang Bị 3D & nâng cấp Anh Hùng rồi leo tiếp nhé!");
          setTimeout(function () { if (alive) lapTang(tang); }, 1900);
        }
      }

      function gaySatThuong(goc, xuyenGiap, nhan) {
        var dmg = Math.round(goc);
        if (!xuyenGiap && ch.phanThan && Math.random() < 0.22) {
          themBay("🌀 PHÂN THÂN NÉ ĐÒN! (Dùng Skill/Hợp Thể để phá!)", 680, 150, "#c084fc");
          setLog(boss.ten + " dùng Phân Thân Ảo Ảnh né được! Dùng Skill hoặc Hợp Thể Song Thú nhé!");
          return;
        }
        if (bossGiap > 0) {
          if (xuyenGiap) { bossGiap = 0; themBay("💥 XÉ TAN GIÁP!", 700, 140, "#e879f9"); }
          else { bossGiap--; dmg = Math.round(dmg * 0.52); themBay("🛡️ GIÁP GIẢM ST", 700, 140, "#cbd5e1"); }
        }
        bossHp = Math.max(0, bossHp - dmg);
        bossHurt = 1;
        themBay((nhan || "") + "-" + dmg, 700, 185, "#fde047");
        if (ch.hoiMau && !daHoi && bossHp > 0 && bossHp < bossMax * 0.35) {
          daHoi = true;
          var hoi = Math.round(bossMax * 0.22);
          bossHp = Math.min(bossMax, bossHp + hoi);
          bossGiap = 1;
          themBay("👑 ĐẠI MA VƯƠNG HỒI +" + hoi + " HP!", 700, 120, "#f43f5e");
        }
        kiemTraThang();
      }

      document.getElementById("thap-atk").onclick = function () {
        if (busy || !alive || (root.HoiDap && root.HoiDap.dangMo)) return;
        busy = true;
        root.HoiDap.hoi({ be: be, game: "thap100", tieuDe: "Tháp Tầng " + tang + " · " + boss.ten }).then(function (kq) {
          busy = false;
          if (!alive) return;
          if (kq && kq.dung) {
            var luc = tongLucBe(be);
            var crit = Math.random() * 100 < luc.crit;
            atkAnim = 1;
            var dmg = (42 + tang * 4) * luc.atk * (crit ? 1.85 : 1);
            setLog((crit ? "💥 CHÍ MẠNG! " : "⚔️ Tấn công trúng đích! ") + boss.ten + " trúng đòn cực mạnh!");
            gaySatThuong(dmg, crit, crit ? "💥 " : "⚔️ ");
          } else {
            quaiDanh();
          }
          capNut();
        });
      };

      document.getElementById("thap-skill").onclick = function () {
        if (busy || !alive || !root.TienHoaNV) return;
        var r = root.TienHoaNV.dungSkill(be, 0);
        if (!r || !r.ok) { themBay("⚡ Cần 2 Nộ!", 260, 150, "#fbbf24"); return; }
        var luc = tongLucBe(be);
        skillFx = { loai: r.skill.loai, be: be, t: 1.4, maxT: 1.4 };
        setLog(r.skill.ic + " Tung tuyệt chiêu " + r.skill.ten + " XUYÊN GIÁP!");
        gaySatThuong((62 + tang * 5) * (r.mult || 2) * luc.atk, true, r.skill.ic + " ");
        capNut();
      };

      document.getElementById("thap-fusion").onclick = function () {
        if (busy || !alive || !root.LinhVat || !root.LinhVat.dungHopThe) return;
        var rf = root.LinhVat.dungHopThe(be);
        if (!rf || !rf.ok) { themBay("🔥 Cần đủ 3 Nộ Hợp Thể!", 260, 150, "#fb923c"); return; }
        var luc = tongLucBe(be);
        fusionFx = { mau1: rf.mau1, mau2: rf.mau2, dir: 1, t: 1.6, maxT: 1.6 };
        heroHp = Math.min(heroMax, heroHp + Math.round(heroMax * 0.25));
        setLog("🔥 HỢP THỂ SONG THẦN THÚ: " + rf.ten.toUpperCase() + " (x" + rf.mult + ")!");
        gaySatThuong((80 + tang * 6) * rf.mult * luc.atk, true, "🔥 ");
        capNut();
      };

      function dong() { alive = false; root.removeEventListener("keydown", onKey); if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }
      document.getElementById("thap-close").onclick = dong;
      document.getElementById("thap-sw-lucie").onclick = function () { dong(); moThap("lucie"); };
      document.getElementById("thap-sw-lucas").onclick = function () { dong(); moThap("lucas"); };
      function onKey(e) {
        if (!alive || (root.HoiDap && root.HoiDap.dangMo)) return;
        if (e.key === "1") document.getElementById("thap-atk").click();
        else if (e.key === "2") document.getElementById("thap-skill").click();
        else if (e.key === "3") document.getElementById("thap-fusion").click();
        else if (e.key === "Escape") dong();
      }
      root.addEventListener("keydown", onKey);

      lapTang(tang);
      var lastMs = Date.now();
      function frame() {
        if (!alive) return;
        var now = Date.now(), dt = Math.min(0.05, (now - lastMs) / 1000); lastMs = now;
        t += dt;
        if (atkAnim > 0) atkAnim = Math.max(0, atkAnim - dt * 2.2);
        if (bossHurt > 0) bossHurt = Math.max(0, bossHurt - dt * 2.5);
        if (heroHurt > 0) heroHurt = Math.max(0, heroHurt - dt * 2.5);
        if (skillFx) { skillFx.t -= dt; if (skillFx.t <= 0) skillFx = null; }
        if (fusionFx) { fusionFx.t -= dt; if (fusionFx.t <= 0) fusionFx = null; }

        // Ve nen thap co tich 3D
        var g = ctx.createLinearGradient(0, 0, 0, 430);
        g.addColorStop(0, "#1e1b4b"); g.addColorStop(0.65, "#312e81"); g.addColorStop(1, "#0f172a");
        ctx.fillStyle = g; ctx.fillRect(0, 0, 960, 430);
        ctx.fillStyle = "#1e293b"; ctx.fillRect(0, 325, 960, 105);
        ctx.strokeStyle = "#f97316"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 325); ctx.lineTo(960, 325); ctx.stroke();

        // Thanh HP Hero (trai) & Boss (phai)
        function veBar(x, y, w, hp, mx, col, lbl) {
          ctx.fillStyle = "rgba(15,23,42,.88)"; ctx.fillRect(x, y, w, 26);
          ctx.fillStyle = col; ctx.fillRect(x + 2, y + 2, Math.max(0, (w - 4) * (hp / Math.max(1, mx))), 22);
          ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2; ctx.strokeRect(x, y, w, 26);
          ctx.fillStyle = "#fff"; ctx.font = "900 13px 'Baloo 2',system-ui"; ctx.textAlign = "center";
          ctx.fillText(lbl + " (" + hp + "/" + mx + ")", x + w / 2, y + 17);
        }
        veBar(28, 18, 340, heroHp, heroMax, "#22c55e", (be === "lucie" ? "👧 Chị Lucie" : "👦 Em Lucas"));
        veBar(592, 18, 340, bossHp, bossMax, boss.mau, boss.ten + (bossGiap > 0 ? " · 🛡️x" + bossGiap : ""));

        // Ve Hero + 2 Than Thu ben trai & Boss Thap ben phai
        if (root.LinhVat && root.LinhVat.veTrongGame) {
          root.LinhVat.veTrongGame(ctx, { be: be, x: 165, y: 185, co: 52, t: t, attackT: atkAnim });
        }
        if (root.DoHoa && root.DoHoa.veHiepSi) {
          root.DoHoa.veHiepSi(ctx, { be: be, x: 265 + atkAnim * 65, y: 260, co: 138, t: t, giut: heroHurt, phase: atkAnim > 0 ? "lunge" : "idle", attackT: atkAnim });
        }
        if (root.DoHoa && root.DoHoa.veBossCaoCap) {
          if (ch.phanThan) {
            ctx.save(); ctx.globalAlpha = 0.35;
            root.DoHoa.veBossCaoCap(ctx, { ma: boss.ma, x: 760 + Math.sin(t * 4) * 28, y: 235, co: 145, t: t + 1, cap: Math.min(2, Math.floor(tang / 25)), giut: 0, flash: 0 });
            ctx.restore();
          }
          root.DoHoa.veBossCaoCap(ctx, { ma: boss.ma, x: 705, y: 245, co: 175, t: t, cap: Math.min(2, Math.floor(tang / 20)), giut: bossHurt, flash: bossHurt });
        }
        if (bossGiap > 0) {
          ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = 4;
          ctx.beginPath(); ctx.arc(705, 240, 102, 0, Math.PI * 2); ctx.stroke();
        }
        if (skillFx && root.TienHoaNV && root.TienHoaNV.veHieuUngSkill3D) root.TienHoaNV.veHieuUngSkill3D(ctx, skillFx, 960, 430);
        if (fusionFx && root.LinhVat && root.LinhVat.veHopThe3D) root.LinhVat.veHopThe3D(ctx, fusionFx, 960, 430);

        for (var i = floats.length - 1; i >= 0; i--) {
          var f = floats[i]; f.y -= 38 * dt; f.life -= dt;
          ctx.globalAlpha = Math.max(0, Math.min(1, f.life));
          ctx.font = "900 22px 'Baloo 2',system-ui"; ctx.textAlign = "center";
          ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 5; ctx.strokeText(f.txt, f.x, f.y);
          ctx.fillStyle = f.mau; ctx.fillText(f.txt, f.x, f.y);
          if (f.life <= 0) floats.splice(i, 1);
        }
        ctx.globalAlpha = 1;
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }

  // ==================== 2. ĐẤU TRƯỜNG THẦN THÚ CHỊ EM 3D (LUCIE VS LUCAS GIAO HỮU) ====================
  function moDauTruong() {
    damBaoScripts(function () {
      var old = document.getElementById("ll-modal-dautruong");
      if (old && old.parentNode) old.parentNode.removeChild(old);

      if (root.LinhVat && root.LinhVat.resetTran) { root.LinhVat.resetTran("lucie"); root.LinhVat.resetTran("lucas"); }
      if (root.TienHoaNV && root.TienHoaNV.resetTran) { root.TienHoaNV.resetTran("lucie"); root.TienHoaNV.resetTran("lucas"); }

      var wrap = document.createElement("div");
      wrap.id = "ll-modal-dautruong";
      wrap.setAttribute("data-giu-icon", "");
      wrap.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147481000;background:rgba(9,13,34,.95);display:flex;flex-direction:column;align-items:center;justify-content:center;padding:10px;font-family:'Baloo 2',system-ui,sans-serif;color:#fff;";
      wrap.innerHTML =
        '<div style="max-width:1040px;width:100%;background:#0f172a;border:3px solid #10b981;border-radius:24px;padding:12px 14px;display:flex;flex-direction:column;gap:8px;max-height:96vh;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;">' +
            '<div><h3 style="margin:0;color:#fde047;font-size:20px;">⚔️ ĐẤU TRƯỜNG THẦN THÚ CHỊ EM 3D · <span id="dt-luot">Hiệp 1/6 · Lượt Chị Lucie (Lớp 3)</span></h3>' +
            '<div style="font-size:12.5px;color:#6ee7b7;font-weight:800;">Thi đấu giao hữu công bằng: Chị câu Lớp 3, Em câu Lớp 1 · Cả hai chị em đều nhận Xu, Mảnh Tinh Thạch &amp; EXP!</div></div>' +
            '<button type="button" id="dt-close" style="border:0;background:#ef4444;color:#fff;font:900 14px inherit;border-radius:10px;padding:6px 14px;cursor:pointer;">Đóng</button>' +
          '</div>' +
          '<canvas id="dt-cv" width="960" height="430" style="width:100%;height:auto;max-height:58vh;border-radius:18px;border:2px solid #334155;background:#111827;display:block;"></canvas>' +
          '<div id="dt-log" style="text-align:center;font-size:15px;font-weight:800;color:#fde047;min-height:22px;">Đến lượt Chị Lucie ra lệnh cho Cặp Thần Thú!</div>' +
          '<div style="display:flex;gap:10px;justify-content:center;flex-wrap:wrap;">' +
            '<button type="button" id="dt-atk" style="flex:1;min-width:220px;padding:12px 16px;border:2px solid #fff;border-radius:16px;background:linear-gradient(135deg,#ec4899,#7c3aed);color:#fff;font:900 16px inherit;cursor:pointer;box-shadow:0 4px 0 #701a75;">⚔️ Trả lời lệnh Thần Thú Tấn Công! (OK)</button>' +
            '<button type="button" id="dt-fusion" style="flex:1;min-width:220px;padding:12px 16px;border:2px solid #fde047;border-radius:16px;background:linear-gradient(135deg,#f97316,#eab308);color:#1e1b4b;font:900 16px inherit;cursor:pointer;box-shadow:0 4px 0 #b45309;">🔥 HỢP THỂ SONG THÚ! (Phím 2)</button>' +
          '</div>' +
        '</div>';
      document.body.appendChild(wrap);

      var cv = document.getElementById("dt-cv"), ctx = cv.getContext("2d");
      var alive = true, busy = false, ended = false, t = 0;
      var luot = 1, maxLuot = 6, curBe = "lucie";
      var hp = { lucie: 260, lucas: 260 }, hpMax = { lucie: 260, lucas: 260 };
      var anim = { lucie: 0, lucas: 0 }, hurt = { lucie: 0, lucas: 0 };
      var fusionFx = null, floats = [];

      function themBay(txt, x, y, mau) { floats.push({ txt: txt, x: x, y: y, mau: mau || "#fde047", life: 1.5 }); }
      function setLog(s) { var el = document.getElementById("dt-log"); if (el) el.textContent = s; }

      function capUI() {
        var isL = curBe === "lucie";
        var lbl = document.getElementById("dt-luot");
        if (lbl) lbl.textContent = ended ? "🏆 KẾT THÚC TRẬN GIAO HỮU!" : ("Hiệp " + luot + "/" + maxLuot + " · Lượt " + (isL ? "👧 Chị Lucie (Lớp 3)" : "👦 Em Lucas (Lớp 1)"));
        var bA = document.getElementById("dt-atk"), bF = document.getElementById("dt-fusion");
        if (bA) {
          bA.textContent = ended ? "🔄 Đấu lại trận mới!" : ("⚔️ " + (isL ? "Chị Lucie" : "Em Lucas") + " Tấn Công! (OK)");
          bA.style.background = isL ? "linear-gradient(135deg,#ec4899,#9333ea)" : "linear-gradient(135deg,#0284c7,#2563eb)";
        }
        var ht = (root.LinhVat && root.LinhVat.thongTinHopThe) ? root.LinhVat.thongTinHopThe(curBe) : { sanSang: false, no: 0, noCan: 3, ten: "Hợp Thể" };
        if (bF) {
          bF.disabled = ended || !ht.sanSang;
          bF.style.opacity = (!ended && ht.sanSang) ? "1" : "0.48";
          bF.textContent = "🔥 " + (ht.sanSang ? ht.ten : ("Hợp Thể (" + ht.no + "/" + ht.noCan + ")")) + " [2]";
        }
      }

      function ketThucTran() {
        ended = true;
        var win = hp.lucie > hp.lucas ? "lucie" : (hp.lucas > hp.lucie ? "lucas" : "hoa");
        var xuL = win === "lucie" || win === "hoa" ? 30 : 20;
        var xuM = win === "lucas" || win === "hoa" ? 30 : 20;
        thuongXu("lucie", xuL, "Đấu Trường Thần Thú Giao Hữu");
        thuongXu("lucas", xuM, "Đấu Trường Thần Thú Giao Hữu");
        if (root.TrangBi3D) { root.TrangBi3D.congTinhThach("lucie", 4); root.TrangBi3D.congTinhThach("lucas", 4); }
        if (root.TienHoaNV) { root.TienHoaNV.congExp("lucie", 70, 1); root.TienHoaNV.congExp("lucas", 70, 1); }
        if (root.NhacNen && root.NhacNen.chucMung) root.NhacNen.chucMung();
        var msg = win === "hoa"
          ? "🤝 HÒA KỊCH TÍNH! Cả Lucie & Lucas đều nhận +30 xu, +4 Mảnh Tinh Thạch & +1 Ngọc!"
          : ("🏆 " + (win === "lucie" ? "Chị Lucie đoạt Cúp Giao Hữu (+30 xu) & Em Lucas nhận Huy Chương Dũng Cảm (+20 xu)!" : "Em Lucas đoạt Cúp Giao Hữu (+30 xu) & Chị Lucie nhận Huy Chương Dũng Cảm (+20 xu)!") + " Cả hai đều có +4💎 & +1🔮!");
        setLog(msg);
        if (root.HoiDap && root.HoiDap.noi) root.HoiDap.noi(win === "hoa" ? "Hai chị em hòa nhau quá tuyệt vời! Cả hai đều nhận phần thưởng lớn!" : ("Chúc mừng " + (win === "lucie" ? "Chị Tường San" : "Em Tường Minh") + " thắng trận giao hữu! Cả hai chị em đều quá giỏi!"));
        capUI();
      }

      function doiLuot() {
        if (hp.lucie <= 0 || hp.lucas <= 0 || luot >= maxLuot) { ketThucTran(); return; }
        luot++;
        curBe = curBe === "lucie" ? "lucas" : "lucie";
        capUI();
      }

      function tanCong(be, laFusion, fInfo) {
        var opp = be === "lucie" ? "lucas" : "lucie";
        var lucA = tongLucBe(be), lucD = tongLucBe(opp);
        // Cân bằng khéo léo giữa sức mạnh nâng cấp & yếu tố trả lời đúng để trận đấu luôn kịch tính!
        var base = laFusion ? (78 * (fInfo.mult / 2.6)) : 46;
        var crit = !laFusion && Math.random() * 100 < Math.min(45, lucA.crit);
        var multRel = Math.max(0.75, Math.min(1.65, lucA.atk / Math.max(0.8, 1 + (lucD.lv.defPct + lucD.tb.defPct) / 160)));
        var dmg = Math.round(base * multRel * (crit ? 1.45 : 1));
        anim[be] = 1; hurt[opp] = 1;
        hp[opp] = Math.max(0, hp[opp] - dmg);
        var tx = opp === "lucas" ? 720 : 240;
        themBay((laFusion ? "🔥 " : (crit ? "💥 CHÍ MẠNG " : "⚔️ ")) + "-" + dmg, tx, 175, laFusion ? "#fde047" : "#fb7185");
        setLog((be === "lucie" ? "👧 Chị Lucie" : "👦 Em Lucas") + (laFusion ? (" tung HỢP THỂ " + fInfo.ten) : " cùng Thần Thú tấn công") + " gây " + dmg + " sát thương!");
        setTimeout(function () { if (alive) doiLuot(); }, 1150);
      }

      document.getElementById("dt-atk").onclick = function () {
        if (ended) { dong(); moDauTruong(); return; }
        if (busy || !alive || (root.HoiDap && root.HoiDap.dangMo)) return;
        busy = true;
        root.HoiDap.hoi({ be: curBe, game: "dautruong", tieuDe: "Đấu Trường Hiệp " + luot + " · " + (curBe === "lucie" ? "Chị Lucie" : "Em Lucas") }).then(function (kq) {
          busy = false;
          if (!alive) return;
          if (kq && kq.dung) {
            tanCong(curBe, false, null);
          } else {
            var sx = curBe === "lucie" ? 240 : 720;
            themBay("💨 Hụt đòn rồi!", sx, 175, "#94a3b8");
            setLog((curBe === "lucie" ? "Chị Lucie" : "Em Lucas") + " chưa trúng câu hỏi, chuyển lượt ngay!");
            setTimeout(function () { if (alive) doiLuot(); }, 900);
          }
        });
      };

      document.getElementById("dt-fusion").onclick = function () {
        if (ended || busy || !alive || !root.LinhVat || !root.LinhVat.dungHopThe) return;
        var rf = root.LinhVat.dungHopThe(curBe);
        if (!rf || !rf.ok) return;
        fusionFx = { mau1: rf.mau1, mau2: rf.mau2, dir: curBe === "lucie" ? 1 : -1, t: 1.5, maxT: 1.5 };
        tanCong(curBe, true, rf);
      };

      function dong() { alive = false; root.removeEventListener("keydown", onKey); if (wrap.parentNode) wrap.parentNode.removeChild(wrap); }
      document.getElementById("dt-close").onclick = dong;
      function onKey(e) {
        if (!alive || (root.HoiDap && root.HoiDap.dangMo)) return;
        if (e.key === "Enter" || e.key === " " || e.key === "1") { e.preventDefault(); document.getElementById("dt-atk").click(); }
        else if (e.key === "2") document.getElementById("dt-fusion").click();
        else if (e.key === "Escape") dong();
      }
      root.addEventListener("keydown", onKey);

      capUI();
      var lastMs = Date.now();
      function frame() {
        if (!alive) return;
        var now = Date.now(), dt = Math.min(0.05, (now - lastMs) / 1000); lastMs = now;
        t += dt;
        ["lucie", "lucas"].forEach(function (k) {
          if (anim[k] > 0) anim[k] = Math.max(0, anim[k] - dt * 2.1);
          if (hurt[k] > 0) hurt[k] = Math.max(0, hurt[k] - dt * 2.4);
        });
        if (fusionFx) { fusionFx.t -= dt; if (fusionFx.t <= 0) fusionFx = null; }

        // Sân đấu chia 2 nửa hồng-xanh rực rỡ
        var g = ctx.createLinearGradient(0, 0, 960, 0);
        g.addColorStop(0, "#4c1d95"); g.addColorStop(0.5, "#1e1b4b"); g.addColorStop(1, "#0c4a6e");
        ctx.fillStyle = g; ctx.fillRect(0, 0, 960, 430);
        ctx.fillStyle = "#1e293b"; ctx.fillRect(0, 325, 960, 105);
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(480, 70); ctx.lineTo(480, 325); ctx.stroke();

        // Thanh HP 2 chị em
        function bar2(x, hpVal, mx, col, lbl) {
          ctx.fillStyle = "rgba(15,23,42,.88)"; ctx.fillRect(x, 18, 360, 28);
          ctx.fillStyle = col; ctx.fillRect(x + 2, 20, Math.max(0, 356 * (hpVal / mx)), 24);
          ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2.5; ctx.strokeRect(x, 18, 360, 28);
          ctx.fillStyle = "#fff"; ctx.font = "900 14px 'Baloo 2',system-ui"; ctx.textAlign = "center";
          ctx.fillText(lbl + " (" + hpVal + "/" + mx + ")", x + 180, 37);
        }
        bar2(26, hp.lucie, hpMax.lucie, "#ec4899", "👧 CHỊ LUCIE (LỚP 3)");
        bar2(574, hp.lucas, hpMax.lucas, "#38bdf8", "👦 EM LUCAS (LỚP 1)");

        // Lucie + 2 Thần Thú bên trái
        if (root.LinhVat && root.LinhVat.veTrongGame) {
          root.LinhVat.veTrongGame(ctx, { be: "lucie", x: 160, y: 175, co: 50, t: t, attackT: anim.lucie });
          root.LinhVat.veTrongGame(ctx, { be: "lucas", x: 800, y: 175, co: 50, t: t + 1.2, attackT: anim.lucas });
        }
        if (root.DoHoa && root.DoHoa.veHiepSi) {
          root.DoHoa.veHiepSi(ctx, { be: "lucie", x: 265 + anim.lucie * 80, y: 262, co: 138, t: t, giut: hurt.lucie, phase: anim.lucie > 0 ? "lunge" : "idle", attackT: anim.lucie });
          ctx.save();
          ctx.translate(695 - anim.lucas * 80, 262);
          ctx.scale(-1, 1);
          root.DoHoa.veHiepSi(ctx, { be: "lucas", x: 0, y: 0, co: 138, t: t + 0.6, giut: hurt.lucas, phase: anim.lucas > 0 ? "lunge" : "idle", attackT: anim.lucas });
          ctx.restore();
        }
        if (fusionFx && root.LinhVat && root.LinhVat.veHopThe3D) root.LinhVat.veHopThe3D(ctx, fusionFx, 960, 430);

        for (var i = floats.length - 1; i >= 0; i--) {
          var f = floats[i]; f.y -= 36 * dt; f.life -= dt;
          ctx.globalAlpha = Math.max(0, Math.min(1, f.life));
          ctx.font = "900 22px 'Baloo 2',system-ui"; ctx.textAlign = "center";
          ctx.strokeStyle = "#0f172a"; ctx.lineWidth = 5; ctx.strokeText(f.txt, f.x, f.y);
          ctx.fillStyle = f.mau; ctx.fillText(f.txt, f.x, f.y);
          if (f.life <= 0) floats.splice(i, 1);
        }
        ctx.globalAlpha = 1;
        requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    });
  }

  root.ThapVaDauTruong = {
    docThap: docThap,
    moThap: moThap,
    moDauTruong: moDauTruong
  };
})(window);
