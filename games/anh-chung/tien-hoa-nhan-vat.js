/* HỆ THỐNG TIẾN HÓA NHÂN VẬT 7 NẤC + NÂNG CẤP CÔNG/THỦ/CHÍ MẠNG/MAY MẮN + 4 KỸ NĂNG CHỦ ĐỘNG (30/12/2026)
   - Tương thích 100% Smart TV LG (Chrome 68 / ES5 thuần, 0 optional chaining, 0 inset, 0 backdrop-filter, 0 shadowBlur).
   - 7 Nấc Tiến Hóa Nhân Vật (Level 1 -> 50) với hào quang, đôi cánh năng lượng 3D, vương miện và chỉ số Công/Thủ/Chí Mạng tăng thật trong game.
   - 4 nhánh nâng cấp Công (ATK), Thủ (DEF), Chí Mạng (CRIT), May Mắn (LUCK) cấp 0 -> 10 bằng Xu CIECAS / Ngọc Tiến Hóa.
   - 4 Kỹ Năng Chủ Động riêng cho chị Lucie (Băng & Ánh Sao) và em Lucas (Lửa & Sấm Sét), nâng cấp từ Cấp 1 -> 5. */
(function (root) {
  if (root.TienHoaNV) return;

  var TIEN_HOA_BAC = [
    { bac: 1, minLv: 1,  tenLucie: "Tập Sự Ánh Sao",      tenLucas: "Tập Sự Tia Chớp",      ic: "⭐", mau1: "#f472b6", mau2: "#38bdf8", rgb: "244,114,182", atk: 0,   def: 0, crit: 5,  xu: 0,  canh: 0 },
    { bac: 2, minLv: 5,  tenLucie: "Chiến Binh Pha Lê",   tenLucas: "Chiến Binh Lửa Xanh",  ic: "💎", mau1: "#67e8f9", mau2: "#0284c7", rgb: "56,189,248",  atk: 15,  def: 1, crit: 10, xu: 6,  canh: 0 },
    { bac: 3, minLv: 10, tenLucie: "Hiệp Sĩ Băng Tuyết",  tenLucas: "Hiệp Sĩ Sấm Sét",      ic: "⚡", mau1: "#c084fc", mau2: "#7c3aed", rgb: "192,132,252", atk: 32,  def: 1, crit: 16, xu: 12, canh: 1 },
    { bac: 4, minLv: 17, tenLucie: "Kỵ Sĩ Phượng Hoàng",  tenLucas: "Kỵ Sĩ Rồng Vàng",      ic: "🐉", mau1: "#fde047", mau2: "#ea580c", rgb: "250,204,21",  atk: 55,  def: 2, crit: 22, xu: 20, canh: 1 },
    { bac: 5, minLv: 25, tenLucie: "Thánh Nữ Băng Tinh",  tenLucas: "Thần Tướng Hỏa Long",  ic: "❄️", mau1: "#38bdf8", mau2: "#db2777", rgb: "236,72,153",  atk: 82,  def: 2, crit: 28, xu: 30, canh: 2 },
    { bac: 6, minLv: 34, tenLucie: "Chí Tôn Ngân Hà",     tenLucas: "Chí Tôn Thiên Lôi",    ic: "🌌", mau1: "#a78bfa", mau2: "#4f46e5", rgb: "129,140,248", atk: 115, def: 3, crit: 35, xu: 42, canh: 2 },
    { bac: 7, minLv: 43, tenLucie: "HUYỀN THOẠI VŨ TRỤ",  tenLucas: "HUYỀN THOẠI VŨ TRỤ",   ic: "👑", mau1: "#fef08a", mau2: "#ec4899", rgb: "253,224,71",  atk: 160, def: 4, crit: 42, xu: 55, canh: 3 }
  ];

  var NHANH_NANG_CAP = [
    { id: "atk",  ten: "Sức Mạnh Công Kích", ic: "⚔️", mau: "#ef4444", giaGoc: 18, giaTang: 12, moTa: "+12% Sát thương & Phá Giáp Boss / Cấp" },
    { id: "def",  ten: "Giáp Phòng Thủ",     ic: "🛡️", mau: "#0ea5e9", giaGoc: 18, giaTang: 12, moTa: "Giảm sát thương Boss & tăng Giáp Khiên / Cấp" },
    { id: "crit", ten: "Chí Mạng & Phép",    ic: "💥", mau: "#a855f7", giaGoc: 20, giaTang: 14, moTa: "+4% Chí Mạng x2.5 & hồi Nộ Tuyệt Chiêu nhanh" },
    { id: "luck", ten: "Vận May Kho Báu",    ic: "💎", mau: "#eab308", giaGoc: 20, giaTang: 14, moTa: "+8% Xu CIECAS & rơi thêm Ngọc Tiến Hóa" }
  ];

  var SKILLS = {
    lucie: [
      { id: "sk1", ten: "Bão Băng Đóng Băng",   ic: "❄️", loai: "bang",    noCan: 2, dmgHeSo: 2.1, mau: "#38bdf8", moTa: "Phóng bão tuyết đóng băng quái/Boss 4s & gây sát thương cực lớn!" },
      { id: "sk2", ten: "Khiên Pha Lê Bất Tử",  ic: "🛡️", loai: "khien",   noCan: 2, dmgHeSo: 1.2, mau: "#67e8f9", moTa: "Bọc Khiên Pha Lê 3D chặn đòn Boss & hồi ngay +1 Tim bảo vệ!" },
      { id: "sk3", ten: "Mưa Sao Băng Xuyên Giáp", ic: "🌠", loai: "saobang", noCan: 3, dmgHeSo: 3.0, mau: "#e879f9", moTa: "Gọi 10 thiên thạch 3D đập vỡ tan Giáp Hắc Ám & quét sạch quái!" },
      { id: "sk4", ten: "Hóa Thần Băng Tuyết",  ic: "👑", loai: "hoathan", noCan: 4, dmgHeSo: 2.6, mau: "#fde047", moTa: "Hóa Thần 12 giây: x2.5 Công, x2 Điểm & hào quang cầu vồng!" }
    ],
    lucas: [
      { id: "sk1", ten: "Long Viêm Cuồng Nộ",    ic: "🔥", loai: "lua",     noCan: 2, dmgHeSo: 2.2, mau: "#f97316", moTa: "Phun Rồng Lửa 3D thiêu đốt Boss & nổ tung diện rộng!" },
      { id: "sk2", ten: "Giáp Lôi Thần Phản Đòn",ic: "⚡", loai: "khien",   noCan: 2, dmgHeSo: 1.5, mau: "#facc15", moTa: "Bọc Giáp Sấm Sét 3D chặn đòn, phản ngược sét vào Boss & +1 Tim!" },
      { id: "sk3", ten: "Thiên Lôi Giáng Thế",   ic: "☄️", loai: "set",     noCan: 3, dmgHeSo: 3.1, mau: "#60a5fa", moTa: "Giáng 5 cột sét khổng lồ 3D phá giáp & quét sạch màn hình!" },
      { id: "sk4", ten: "Hóa Thần Hỏa Long",     ic: "🐉", loai: "hoathan", noCan: 4, dmgHeSo: 2.7, mau: "#fde047", moTa: "Hóa Thần 12 giây: x2.5 Công, Siêu Turbo & giáp bất khả xâm phạm!" }
    ]
  };

  var PHIEN = {
    lucie: { no: 2, hoaThanHet: 0, khienBonus: 0 },
    lucas: { no: 2, hoaThanHet: 0, khienBonus: 0 }
  };

  var BE_CUR = (localStorage.getItem("ll_be_hien_tai") || "lucie").toLowerCase();
  if (BE_CUR !== "lucas") BE_CUR = "lucie";

  function rdJson(k, d) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; } catch (e) { return d; } }
  function wrJson(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }

  function docXu(be) {
    try {
      if (root.ViSao && typeof root.ViSao.soDu === "function") {
        var s = typeof root.ViSao.doc === "function" ? root.ViSao.doc() : null;
        return Number(s ? root.ViSao.soDu(s, be) : root.ViSao.soDu(be)) || 0;
      }
    } catch (e) {}
    return Number(localStorage.getItem("ll_ciecas_" + be) || 0) || 0;
  }

  function doiXu(be, delta, lyDo) {
    try {
      if (root.ViSao && typeof root.ViSao.dieuChinhXu === "function") {
        root.ViSao.dieuChinhXu(be, delta, lyDo || "Tiến Hóa Nhân Vật");
        return;
      }
      if (root.ViSao) {
        if (delta > 0 && typeof root.ViSao.cong === "function") { root.ViSao.cong(be, delta, lyDo || "Tiến Hóa Nhân Vật"); return; }
        if (delta < 0 && typeof root.ViSao.tru === "function") { root.ViSao.tru(be, -delta, lyDo || "Tiến Hóa Nhân Vật"); return; }
      }
    } catch (e) {}
    localStorage.setItem("ll_ciecas_" + be, String(Math.max(0, docXu(be) + delta)));
  }

  function expChoCap(lv) {
    if (lv <= 1) return 0;
    return Math.round(35 * (lv - 1) + 12 * (lv - 1) * (lv - 1));
  }

  function tinhCap(exp) {
    var e = Number(exp) || 0;
    var lv = 1;
    for (var i = 2; i <= 50; i++) {
      if (e >= expChoCap(i)) lv = i;
      else break;
    }
    return lv;
  }

  function timBac(lv) {
    var res = TIEN_HOA_BAC[0];
    for (var i = 0; i < TIEN_HOA_BAC.length; i++) {
      if (lv >= TIEN_HOA_BAC[i].minLv) res = TIEN_HOA_BAC[i];
    }
    return res;
  }

  var _evoCache = { lucie: null, lucas: null }, _evoAt = { lucie: 0, lucas: 0 };
  function _xoaEvoCache() { _evoCache.lucie = null; _evoCache.lucas = null; _evoAt.lucie = 0; _evoAt.lucas = 0; }
  if (root.addEventListener) {
    root.addEventListener("storage", _xoaEvoCache);
    root.addEventListener("dongbo", _xoaEvoCache);
  }

  function docState(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var now = Date.now();
    if (_evoCache[b] && now - _evoAt[b] < 2500) return _evoCache[b];
    var k = "ll_hero_evo_" + b;
    var def = { exp: 0, ngoc: 2, stats: { atk: 0, def: 0, crit: 0, luck: 0 }, skillLv: { sk1: 1, sk2: 1, sk3: 1, sk4: 1 } };
    var o = rdJson(k, null);
    var res;
    if (!o || typeof o !== "object") {
      res = def;
    } else {
      if (!o.stats || typeof o.stats !== "object") o.stats = { atk: 0, def: 0, crit: 0, luck: 0 };
      if (!o.skillLv || typeof o.skillLv !== "object") o.skillLv = { sk1: 1, sk2: 1, sk3: 1, sk4: 1 };
      if (typeof o.ngoc !== "number") o.ngoc = 2;
      res = Object.assign(def, o);
    }
    _evoCache[b] = res;
    _evoAt[b] = now;
    return res;
  }

  function luuState(be, st) {
    var b = be === "lucas" ? "lucas" : "lucie";
    _evoCache[b] = st;
    _evoAt[b] = Date.now();
    wrJson("ll_hero_evo_" + b, st);
  }

  function thongTin(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var st = docState(b);
    var lv = tinhCap(st.exp);
    var bac = timBac(lv);
    var expPrev = expChoCap(lv);
    var expNext = lv < 50 ? expChoCap(lv + 1) : expChoCap(50);
    var ph = PHIEN[b];
    var dangHoaThan = Date.now() < (ph.hoaThanHet || 0);

    var atkPct = bac.atk + (st.stats.atk || 0) * 12 + (lv - 1) * 2;
    var defShield = bac.def + Math.floor((st.stats.def || 0) / 2);
    var defReduce = Math.min(0.65, (st.stats.def || 0) * 0.04 + (bac.bac - 1) * 0.05);
    var critPct = Math.min(78, bac.crit + (st.stats.crit || 0) * 4);
    var critMult = 2.0 + (bac.bac >= 5 ? 0.5 : 0) + (bac.bac >= 7 ? 0.5 : 0);
    var xuPct = bac.xu + (st.stats.luck || 0) * 8;
    var atkMult = (1 + atkPct / 100) * (dangHoaThan ? 2.5 : 1);
    var tenBac = b === "lucas" ? bac.tenLucas : bac.tenLucie;

    var dsSk = SKILLS[b].map(function (sk) {
      var slv = Math.min(5, Math.max(1, st.skillLv[sk.id] || 1));
      var nc = Math.max(1, sk.noCan - (slv >= 5 ? 1 : 0));
      var hs = Number((sk.dmgHeSo + (slv - 1) * 0.35).toFixed(2));
      return {
        id: sk.id, ten: sk.ten, ic: sk.ic, loai: sk.loai, mau: sk.mau, moTa: sk.moTa,
        cap: slv, lv: slv, noCan: nc, no: nc,
        dmgHeSo: hs, mult: hs,
        sanSang: ph.no >= nc
      };
    });

    return {
      be: b, lv: lv, bac: bac.bac, bacInfo: bac, tenBac: tenBac,
      exp: st.exp, expPrev: expPrev, expNext: expNext, ngoc: st.ngoc,
      stats: st.stats, atkPct: atkPct, atkMult: atkMult,
      defShield: defShield, defReduce: defReduce,
      critPct: critPct, critMult: critMult,
      xuPct: xuPct, xuMult: 1 + xuPct / 100,
      no: ph.no, noMax: 4, dangHoaThan: dangHoaThan,
      khienBonus: ph.khienBonus, skills: dsSk
    };
  }

  function resetTran(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var info = thongTin(b);
    PHIEN[b].no = Math.max(2, PHIEN[b].no);
    PHIEN[b].khienBonus = info.defShield;
    PHIEN[b].hoaThanHet = 0;
  }

  function congExp(be, expThem, ngocThem) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var st = docState(b);
    var lvCu = tinhCap(st.exp);
    var bacCu = timBac(lvCu).bac;
    st.exp = (st.exp || 0) + Math.max(0, Math.round(expThem || 0));
    var lvMoi = tinhCap(st.exp);
    var bacMoiInfo = timBac(lvMoi);
    var lenCap = lvMoi > lvCu;
    var lenBac = bacMoiInfo.bac > bacCu;
    var ngocCong = Math.max(0, ngocThem || 0) + (lenCap ? 1 : 0) + (lenBac ? 3 : 0);
    // Ty le may man roi Ngoc Tien Hoa khi tra loi dung
    var luck = (st.stats && st.stats.luck) || 0;
    if (!ngocThem && Math.random() < (0.14 + luck * 0.035)) ngocCong += 1;
    st.ngoc = (st.ngoc || 0) + ngocCong;
    luuState(b, st);

    var xuThuong = 0;
    if (lenBac) {
      xuThuong = bacMoiInfo.bac * 15;
      doiXu(b, xuThuong, "Tiến hóa Nhân Vật lên Bậc " + bacMoiInfo.bac);
      try {
        if (root.NhacNen && root.NhacNen.chucMung) root.NhacNen.chucMung();
        if (root.TheGioiThuCung && root.TheGioiThuCung.phaoHoa) root.TheGioiThuCung.phaoHoa();
        if (root.HoiDap && root.HoiDap.noi) {
          var tenBe = b === "lucas" ? "Em Tường Minh" : "Chị Tường San";
          root.HoiDap.noi("Chúc mừng! " + tenBe + " vừa tiến hóa lên bậc " + bacMoiInfo.bac + ": " + (b === "lucas" ? bacMoiInfo.tenLucas : bacMoiInfo.tenLucie) + "!");
        }
      } catch (e) {}
    } else if (lenCap) {
      xuThuong = 6;
      doiXu(b, xuThuong, "Nhân Vật lên Cấp " + lvMoi);
    }
    return { lenCap: lenCap, lenBac: lenBac, lvMoi: lvMoi, bacMoi: bacMoiInfo.bac, tenBac: b === "lucas" ? bacMoiInfo.tenLucas : bacMoiInfo.tenLucie, ngocCong: ngocCong, xuThuong: xuThuong };
  }

  function napNo(be, so) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var info = thongTin(b);
    var them = so || 1;
    if (info.stats.crit >= 4 && Math.random() < 0.35) them += 1;
    PHIEN[b].no = Math.min(4, PHIEN[b].no + them);
    return PHIEN[b].no;
  }

  function dungKhienHero(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    if (PHIEN[b].khienBonus > 0) {
      PHIEN[b].khienBonus--;
      return { ok: true, con: PHIEN[b].khienBonus };
    }
    return { ok: false, con: 0 };
  }

  function dungSkill(be, idx) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var info = thongTin(b);
    var sk = info.skills[idx || 0];
    if (!sk) return { ok: false };
    if (PHIEN[b].no < sk.noCan) return { ok: false, thieu: sk.noCan - PHIEN[b].no, can: sk.noCan - PHIEN[b].no };
    PHIEN[b].no -= sk.noCan;
    if (sk.loai === "khien") PHIEN[b].khienBonus += 1;
    if (sk.loai === "hoathan") PHIEN[b].hoaThanHet = Date.now() + 12000;
    try {
      if (root.HoiDap && root.HoiDap.tieng) root.HoiDap.tieng("len-cap");
      if (root.HoiDap && root.HoiDap.noi) root.HoiDap.noi((b === "lucas" ? "Em Tường Minh" : "Chị Tường San") + " tung tuyệt chiêu " + sk.ten + "!");
    } catch (e) {}
    return { ok: true, skill: sk, mult: sk.dmgHeSo, info: thongTin(b) };
  }

  // ==================== VẼ HÀO QUANG & CÁNH TIẾN HÓA 3D QUANH NHÂN VẬT ====================
  function veHaoQuang3D(ctx, be, x, y, co, t) {
    if (!ctx) return;
    var info = thongTin(be);
    var bac = info.bacInfo;
    var tt = t || (Date.now() * 0.001);
    var r = (co || 140) * 0.52;

    ctx.save();
    ctx.translate(x, y);

    // 1. Vòng phép Tiến Hóa 3D nằm nghiêng dưới chân (xoay phối cảnh!)
    if (info.bac >= 2 || info.dangHoaThan) {
      ctx.save();
      ctx.translate(0, r * 0.88);
      ctx.scale(1, 0.3);
      ctx.rotate(tt * (info.dangHoaThan ? 3.2 : 1.1));
      ctx.strokeStyle = info.dangHoaThan ? "#fde047" : bac.mau1;
      ctx.lineWidth = info.bac >= 5 ? 5 : 3.5;
      ctx.setLineDash([14, 9]);
      ctx.beginPath(); ctx.arc(0, 0, r * (info.dangHoaThan ? 1.15 : 0.92), 0, Math.PI * 2); ctx.stroke();
      ctx.setLineDash([]);
      if (info.bac >= 4) {
        ctx.strokeStyle = bac.mau2;
        ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(0, 0, r * 0.68, 0, Math.PI * 2); ctx.stroke();
      }
      ctx.restore();
    }

    // 2. Đôi Cánh Ánh Sáng 3D vỗ nhịp sau lưng (mở khóa từ Bậc 3 -> Bậc 7 có 2-3 tầng cánh!)
    var soTangCanh = info.dangHoaThan ? 3 : bac.canh;
    if (soTangCanh > 0) {
      var flap = Math.sin(tt * 5.2) * 0.16;
      for (var tang = 0; tang < soTangCanh; tang++) {
        var scT = 1 - tang * 0.18;
        var yOff = -r * 0.12 + tang * r * 0.22;
        for (var sd = -1; sd <= 1; sd += 2) {
          ctx.save();
          ctx.translate(sd * r * 0.26, yOff);
          ctx.rotate(sd * (-0.28 + flap + tang * 0.18));
          ctx.fillStyle = tang === 0 ? bac.mau1 : (tang === 1 ? bac.mau2 : "#fde047");
          ctx.globalAlpha = info.dangHoaThan ? 0.78 : 0.56;
          ctx.beginPath();
          ctx.moveTo(0, 0);
          ctx.quadraticCurveTo(sd * r * 0.78 * scT, -r * 0.55 * scT, sd * r * 1.12 * scT, -r * 0.08 * scT);
          ctx.quadraticCurveTo(sd * r * 0.62 * scT, r * 0.28 * scT, 0, r * 0.18 * scT);
          ctx.closePath();
          ctx.fill();
          ctx.restore();
        }
      }
    }

    // 3. Các Viên Ngọc Tinh Tú bay quỹ đạo 3D khi đạt Bậc 5+ hoặc Hóa Thần
    if (info.bac >= 5 || info.dangHoaThan) {
      var nOrb = info.dangHoaThan ? 6 : 4;
      for (var oi = 0; oi < nOrb; oi++) {
        var ang = tt * 2.6 + (oi * Math.PI * 2 / nOrb);
        var ox = Math.cos(ang) * r * 0.95;
        var oy = Math.sin(ang) * r * 0.28 - r * 0.15;
        var oz = Math.sin(ang);
        ctx.fillStyle = oi % 2 ? "#fde047" : bac.mau1;
        ctx.globalAlpha = 0.55 + (oz + 1) * 0.22;
        ctx.beginPath(); ctx.arc(ox, oy, (4.5 + (oz + 1) * 2.2), 0, Math.PI * 2); ctx.fill();
      }
    }

    // 4. Khiên Pha Lê / Lôi Thần 3D nếu còn Giáp Phòng Thủ
    if (info.khienBonus > 0) {
      ctx.globalAlpha = 0.45 + 0.15 * Math.sin(tt * 6);
      ctx.strokeStyle = be === "lucas" ? "#facc15" : "#67e8f9";
      ctx.lineWidth = 3.5;
      ctx.beginPath();
      ctx.ellipse(0, 0, r * 0.88, r * 1.05, 0, 0, Math.PI * 2);
      ctx.stroke();
    }

    ctx.restore();
  }

  // ==================== HIỆU ỨNG 3D KHI TUNG 4 TUYỆT CHIÊU ====================
  function veHieuUngSkill3D(ctx, fx, W, H) {
    if (!ctx || !fx || fx.t <= 0) return;
    var p = 1 - Math.max(0, fx.t / (fx.maxT || 1.4));
    ctx.save();
    if (fx.loai === "bang") {
      // Bão Băng 3D: các tinh thể tuyết khổng lồ xoáy ốc lao sang Boss!
      var bg = ctx.createRadialGradient(W * 0.7, H * 0.48, 20, W * 0.7, H * 0.48, W * 0.45);
      bg.addColorStop(0, "rgba(186,230,253," + ((1 - p) * 0.75) + ")");
      bg.addColorStop(1, "rgba(2,132,199,0)");
      ctx.fillStyle = bg; ctx.fillRect(0, 0, W, H);
      for (var i = 0; i < 14; i++) {
        var ang = p * 7 + i * 0.48;
        var rad = (1 - p * 0.65) * 210 + (i % 3) * 35;
        var sx = W * 0.72 + Math.cos(ang) * rad;
        var sy = H * 0.48 + Math.sin(ang) * rad * 0.55;
        ctx.fillStyle = i % 2 ? "#ffffff" : "#67e8f9";
        ctx.beginPath(); ctx.moveTo(sx, sy - 16); ctx.lineTo(sx + 10, sy); ctx.lineTo(sx, sy + 16); ctx.lineTo(sx - 10, sy); ctx.closePath(); ctx.fill();
      }
    } else if (fx.loai === "lua") {
      // Long Viêm Cuồng Nộ 3D: luồng cầu lửa xoắn ốc rực cháy!
      var lx = W * (0.22 + p * 0.56);
      var ly = H * 0.5 - Math.sin(p * Math.PI) * 90;
      if (root.DoHoa && root.DoHoa.veQuang) root.DoHoa.veQuang(ctx, lx, ly, 130, "249,115,22", 0.9);
      for (var j = 0; j < 10; j++) {
        var jt = Math.max(0, p - j * 0.04);
        var jx = W * (0.22 + jt * 0.56);
        var jy = H * 0.5 - Math.sin(jt * Math.PI) * 90 + Math.sin(jt * 28 + j) * 22;
        ctx.fillStyle = j < 3 ? "#fef08a" : (j < 6 ? "#fb923c" : "#dc2626");
        ctx.globalAlpha = 1 - j * 0.08;
        ctx.beginPath(); ctx.arc(jx, jy, 44 - j * 3.5, 0, Math.PI * 2); ctx.fill();
      }
    } else if (fx.loai === "saobang" || fx.loai === "set") {
      // Mưa Sao Băng 3D / 5 Cột Thiên Lôi Giáng Thế!
      for (var k = 0; k < 6; k++) {
        var kx = W * (0.45 + k * 0.09);
        if (fx.loai === "set") {
          ctx.strokeStyle = "#fef08a"; ctx.lineWidth = 10 * (1 - p * 0.5);
          ctx.beginPath(); ctx.moveTo(kx, 0);
          for (var seg = 1; seg <= 6; seg++) ctx.lineTo(kx + ((seg % 2 ? 1 : -1) * 22), H * seg * 0.14);
          ctx.stroke();
          ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 4; ctx.stroke();
        } else {
          var my = -40 + p * (H * 0.85) + (k % 3) * 45;
          var mx = kx - (1 - p) * 140;
          ctx.strokeStyle = "#e879f9"; ctx.lineWidth = 12; ctx.lineCap = "round";
          ctx.beginPath(); ctx.moveTo(mx - 65, my - 55); ctx.lineTo(mx, my); ctx.stroke();
          ctx.fillStyle = "#fde047"; ctx.beginPath(); ctx.arc(mx, my, 18, 0, Math.PI * 2); ctx.fill();
        }
      }
    } else if (fx.loai === "khien" || fx.loai === "hoathan") {
      var col = fx.loai === "hoathan" ? "rgba(253,224,71," : "rgba(56,189,248,";
      ctx.strokeStyle = col + ((1 - p) * 0.9) + ")";
      ctx.lineWidth = 12;
      ctx.beginPath(); ctx.arc(W * 0.25, H * 0.55, 60 + p * 260, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
  }

  // ==================== MODAL ĐIỆN TIẾN HÓA & KỸ NĂNG ANH HÙNG ====================
  function moDienTienHoa(beMacDinh) {
    if (beMacDinh === "lucie" || beMacDinh === "lucas") {
      BE_CUR = beMacDinh;
      localStorage.setItem("ll_be_hien_tai", BE_CUR);
    }
    var old = document.getElementById("ll-modal-tienhoa");
    if (old && old.parentNode) old.parentNode.removeChild(old);

    var info = thongTin(BE_CUR);
    var st = docState(BE_CUR);
    var xu = docXu(BE_CUR);
    var pctExp = info.lv >= 50 ? 100 : Math.min(100, Math.round(((info.exp - info.expPrev) / Math.max(1, info.expNext - info.expPrev)) * 100));
    var nextBac = TIEN_HOA_BAC[Math.min(TIEN_HOA_BAC.length - 1, info.bac)];

    var statCards = NHANH_NANG_CAP.map(function (nc) {
      var cap = st.stats[nc.id] || 0;
      var giaXu = nc.giaGoc + cap * nc.giaTang;
      var max = cap >= 10;
      var du = xu >= giaXu;
      return '<div style="background:#1e293b;border:2px solid ' + nc.mau + ';border-radius:16px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;gap:6px;">' +
        '<div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;"><span style="font-size:15px;font-weight:900;color:#fff;">' + nc.ic + ' ' + nc.ten + '</span><span style="background:' + nc.mau + ';color:#fff;padding:1px 8px;border-radius:999px;font-size:12px;font-weight:900;">Lv.' + cap + '/10</span></div>' +
          '<div style="font-size:12px;color:#cbd5e1;margin-top:4px;">' + nc.moTa + '</div>' +
        '</div>' +
        (max
          ? '<div style="text-align:center;padding:6px;border-radius:10px;background:#10b981;color:#fff;font-weight:900;font-size:13px;">★ TỐI ĐA</div>'
          : '<button type="button" data-th-stat="' + nc.id + '" style="width:100%;border:0;border-radius:10px;padding:7px;background:' + (du ? "linear-gradient(135deg,#f59e0b,#ea580c)" : "#475569") + ';color:#fff;font:900 13px/1 inherit;cursor:pointer;">Nâng cấp · ' + giaXu + ' xu</button>') +
      '</div>';
    }).join("");

    var skillCards = info.skills.map(function (sk) {
      var max = sk.cap >= 5;
      var canNgoc = sk.cap;
      var giaXu = 25 * sk.cap;
      var du = st.ngoc >= canNgoc || xu >= giaXu;
      return '<div style="background:#1e293b;border:2px solid ' + sk.mau + ';border-radius:16px;padding:10px;display:flex;flex-direction:column;justify-content:space-between;gap:6px;">' +
        '<div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;"><span style="font-size:15px;font-weight:900;color:#fde047;">' + sk.ic + ' ' + sk.ten + '</span><span style="background:#312e81;color:#fff;border:1px solid ' + sk.mau + ';padding:1px 8px;border-radius:999px;font-size:12px;font-weight:900;">Lv.' + sk.cap + '/5</span></div>' +
          '<div style="font-size:12px;color:#e2e8f0;margin-top:4px;">' + sk.moTa + '</div>' +
          '<div style="font-size:11.5px;color:#38bdf8;font-weight:800;margin-top:4px;">⚡ Nộ: ' + sk.noCan + ' · Lực: x' + sk.dmgHeSo + '</div>' +
        '</div>' +
        (max
          ? '<div style="text-align:center;padding:6px;border-radius:10px;background:#10b981;color:#fff;font-weight:900;font-size:13px;">★ THẦN KỸ TỐI ĐA</div>'
          : '<button type="button" data-th-skill="' + sk.id + '" style="width:100%;border:0;border-radius:10px;padding:7px;background:' + (du ? "linear-gradient(135deg,#ec4899,#7c3aed)" : "#475569") + ';color:#fff;font:900 12.5px/1 inherit;cursor:pointer;">Nâng Skill (' + canNgoc + ' 🔮 hoặc ' + giaXu + ' xu)</button>') +
      '</div>';
    }).join("");

    var bacTrack = TIEN_HOA_BAC.map(function (b) {
      var ok = info.bac >= b.bac;
      return '<div style="flex:1;min-width:76px;text-align:center;padding:6px 4px;border-radius:12px;background:' + (ok ? "linear-gradient(135deg," + b.mau1 + "," + b.mau2 + ")" : "#1e293b") + ';border:2px solid ' + (info.bac === b.bac ? "#fde047" : "#334155") + ';color:' + (ok ? "#0f172a" : "#94a3b8") + ';font-weight:900;font-size:11px;">' +
        '<div style="font-size:18px;">' + b.ic + '</div><div>Bậc ' + b.bac + '</div><div style="font-size:10px;opacity:.88;">Lv.' + b.minLv + '+</div></div>';
    }).join("");

    var pop = document.createElement("div");
    pop.id = "ll-modal-tienhoa";
    pop.setAttribute("data-giu-icon", "");
    pop.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147482350;background:rgba(15,23,42,.85);display:flex;align-items:center;justify-content:center;padding:10px;font-family:'Baloo 2',system-ui,sans-serif;overflow:auto;";

    pop.innerHTML =
      '<div style="background:#0f172a;color:#fff;max-width:860px;width:100%;max-height:93vh;overflow:auto;border-radius:26px;border:3px solid #fde047;padding:16px;box-shadow:0 12px 0 rgba(0,0,0,.45);">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">' +
          '<div style="display:flex;align-items:center;gap:10px;">' +
            '<img src="/img/' + BE_CUR + '-3d.jpg" alt="" style="width:62px;height:62px;border-radius:50%;object-fit:cover;border:4px solid ' + info.bacInfo.mau1 + ';">' +
            '<div>' +
              '<div style="font-size:21px;font-weight:900;color:#fde047;">' + info.bacInfo.ic + ' ' + (BE_CUR === "lucas" ? "Em Lucas" : "Chị Lucie") + ' · ' + info.tenBac + '</div>' +
              '<div style="font-size:13.5px;color:#38bdf8;font-weight:800;">Level ' + info.lv + '/50 · ⚔️+' + info.atkPct + '% Công · 🛡️' + info.defShield + ' Giáp · 💥' + info.critPct + '% Chí Mạng · 💎+' + info.xuPct + '% Xu</div>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;gap:6px;align-items:center;">' +
            '<button type="button" data-th-be="lucie" style="border:2px solid ' + (BE_CUR === "lucie" ? "#fde047" : "#475569") + ';background:' + (BE_CUR === "lucie" ? "#db2777" : "#1e293b") + ';color:#fff;font:800 13px inherit;border-radius:10px;padding:6px 11px;cursor:pointer;">👧 Lucie</button>' +
            '<button type="button" data-th-be="lucas" style="border:2px solid ' + (BE_CUR === "lucas" ? "#fde047" : "#475569") + ';background:' + (BE_CUR === "lucas" ? "#0284c7" : "#1e293b") + ';color:#fff;font:800 13px inherit;border-radius:10px;padding:6px 11px;cursor:pointer;">👦 Lucas</button>' +
            '<button type="button" id="ll-th-close" style="border:0;background:#ef4444;color:#fff;font:900 14px inherit;border-radius:10px;padding:7px 14px;cursor:pointer;">Đóng</button>' +
          '</div>' +
        '</div>' +

        '<div style="background:#1e293b;border-radius:16px;padding:10px 12px;margin-bottom:10px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;font-size:13.5px;font-weight:800;margin-bottom:6px;">' +
            '<span>🪙 Xu CIECAS: <b style="color:#fde047;">' + xu + '</b> · 🔮 Ngọc Tiến Hóa: <b style="color:#e879f9;">' + st.ngoc + '</b></span>' +
            '<span>EXP: ' + info.exp + '/' + info.expNext + ' (' + pctExp + '%) · ' + (info.bac < 7 ? ('Bậc kế ở Lv.' + nextBac.minLv) : 'ĐẠT ĐỈNH VŨ TRỤ!') + '</span>' +
          '</div>' +
          '<div style="height:12px;background:#0f172a;border-radius:999px;overflow:hidden;border:1px solid #475569;margin-bottom:8px;"><div style="width:' + pctExp + '%;height:100%;background:linear-gradient(90deg,#38bdf8,#ec4899,#fde047);"></div></div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;align-items:center;">' +
            bacTrack +
            '<button type="button" id="ll-th-dotpha" style="border:2px solid #fde047;background:linear-gradient(135deg,#a855f7,#ec4899);color:#fff;font:900 13px/1.2 inherit;border-radius:12px;padding:9px 12px;cursor:pointer;">🔮 Dùng 1 Ngọc<br>(+60 EXP)</button>' +
          '</div>' +
        '</div>' +

        '<div style="font-size:15px;font-weight:900;color:#fde047;margin:8px 0 6px;">⚔️ Nâng Cấp Chỉ Số Công – Thủ – Chí Mạng – May Mắn</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(185px,1fr));gap:8px;margin-bottom:12px;">' + statCards + '</div>' +

        '<div style="font-size:15px;font-weight:900;color:#38bdf8;margin:8px 0 6px;">⚡ 4 Tuyệt Chiêu Chủ Động (Bấm kích hoạt trong Boss &amp; Thủ Thành!)</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(185px,1fr));gap:8px;">' + skillCards + '</div>' +
      '</div>';

    pop.onclick = function (e) {
      if (e.target === pop) { pop.parentNode.removeChild(pop); return; }
      var sw = e.target && e.target.getAttribute && e.target.getAttribute("data-th-be");
      if (sw) { moDienTienHoa(sw); return; }
      var stId = e.target && e.target.getAttribute && e.target.getAttribute("data-th-stat");
      if (stId) {
        var nc = null;
        for (var i = 0; i < NHANH_NANG_CAP.length; i++) if (NHANH_NANG_CAP[i].id === stId) nc = NHANH_NANG_CAP[i];
        var cap = st.stats[stId] || 0;
        var gia = nc.giaGoc + cap * nc.giaTang;
        if (cap < 10 && docXu(BE_CUR) >= gia) {
          doiXu(BE_CUR, -gia, "Nâng cấp " + nc.ten);
          st.stats[stId] = cap + 1;
          luuState(BE_CUR, st);
          if (root.LinhVat && root.LinhVat.capNhatDaiTrangChu) root.LinhVat.capNhatDaiTrangChu();
          try { if (root.HoiDap && root.HoiDap.tieng) root.HoiDap.tieng("len-cap"); } catch (er) {}
          moDienTienHoa(BE_CUR);
        }
        return;
      }
      var skId = e.target && e.target.getAttribute && e.target.getAttribute("data-th-skill");
      if (skId) {
        var slv = st.skillLv[skId] || 1;
        if (slv < 5) {
          if (st.ngoc >= slv) {
            st.ngoc -= slv;
            st.skillLv[skId] = slv + 1;
            luuState(BE_CUR, st);
            try { if (root.HoiDap && root.HoiDap.tieng) root.HoiDap.tieng("thang"); } catch (er) {}
            moDienTienHoa(BE_CUR);
          } else if (docXu(BE_CUR) >= 25 * slv) {
            doiXu(BE_CUR, -25 * slv, "Nâng cấp Kỹ Năng " + skId);
            st.skillLv[skId] = slv + 1;
            luuState(BE_CUR, st);
            try { if (root.HoiDap && root.HoiDap.tieng) root.HoiDap.tieng("thang"); } catch (er) {}
            moDienTienHoa(BE_CUR);
          }
        }
      }
    };
    document.body.appendChild(pop);

    var cl = document.getElementById("ll-th-close");
    if (cl) cl.onclick = function () { if (pop.parentNode) pop.parentNode.removeChild(pop); };
    var dp = document.getElementById("ll-th-dotpha");
    if (dp) dp.onclick = function () {
      var cur = docState(BE_CUR);
      if (cur.ngoc > 0) {
        cur.ngoc -= 1;
        luuState(BE_CUR, cur);
        congExp(BE_CUR, 60, 0);
        moDienTienHoa(BE_CUR);
      }
    };
  }

  // Gan nut "Dien Tien Hoa" len dai tien ich Trang Chu
  function ganNutTrangChu() {
    var bar = document.getElementById("ll-dai-nhiem-vu");
    if (!bar || document.getElementById("ll-btn-tienhoa-nv")) return;
    var span = document.getElementById("ll-nv-nut") || bar.querySelector("span:last-child") || bar;
    var info = thongTin(BE_CUR);
    var btn = document.createElement("button");
    btn.id = "ll-btn-tienhoa-nv";
    btn.type = "button";
    btn.setAttribute("data-giu-icon", "");
    btn.style.cssText = "border:none;background:linear-gradient(135deg,#0284c7,#7c3aed);color:#fff;font-weight:800;border-radius:12px;padding:6px 12px;cursor:pointer;";
    btn.textContent = info.bacInfo.ic + " Tiến Hóa & Skill (Lv." + info.lv + ")";
    btn.onclick = function () { moDienTienHoa(BE_CUR); };
    span.insertBefore(btn, span.firstChild);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(ganNutTrangChu, 260); });
  else setTimeout(ganNutTrangChu, 260);

  root.TienHoaNV = {
    TIEN_HOA_BAC: TIEN_HOA_BAC,
    thongTin: thongTin,
    congExp: congExp,
    napNo: napNo,
    resetTran: resetTran,
    dungKhienHero: dungKhienHero,
    dungSkill: dungSkill,
    veHaoQuang3D: veHaoQuang3D,
    veHieuUngSkill3D: veHieuUngSkill3D,
    moDienTienHoa: moDienTienHoa
  };
})(window);
