/* HỆ THỐNG 8 LINH VẬT THẦN THÚ ĐỒNG HÀNH TĂNG SỨC MẠNH + ĐIỂM DANH 7 NGÀY + NHIỆM VỤ SĂN RƯƠNG (30/12/2026)
   - Tương thích 100% Smart TV LG (webOS 5 / Chrome 68 / ES5 thuần, 0 optional chaining, 0 inset, 0 backdrop-filter, 0 shadowBlur).
   - 8 Linh Vật Huyền Thoại có ảnh 3D Pixar (/img/linh-vat/*.jpg) + đồ họa SVG Ultra-HD dự phòng sắc nét không bao giờ vỡ ảnh.
   - Tiến hóa 5 cấp tự động qua EXP khi trả lời đúng câu hỏi hoặc cho ăn Xu CIECAS.
   - Tăng sức mạnh THẬT trong mọi game: +Sát thương Boss, +Xu thưởng, Khiên Băng bảo vệ Combo/Tim, Làm chậm thanh canh lực,
     Mắt Thần Gợi Ý 50/50 gạch bỏ 2 đáp án sai ngay trong hộp câu hỏi, và Mưa Xu thưởng nóng theo chuỗi đúng! */
(function (root) {
  if (root.LinhVat) return;

  var LINH_VAT = [
    {
      id: "rong_lua", ten: "Rồng Lửa Lạc Việt", he: "Hỏa Long", img: "/img/linh-vat/rong-lua.jpg",
      gia: 0, mau1: "#fb923c", mau2: "#dc2626", mau3: "#fde047", quang: "251,146,60",
      dmgPct: 25, xuPct: 10, khien: 0, goiY: false, chamLuc: 0.05, thuongChuoi: 0, x2Exp: false,
      kyNangTen: "Hỏa Long Chưởng",
      moTa: "Tăng mạnh sát thương đánh Boss (+25%→+65%) & phun cầu lửa hỗ trợ!",
      cau: ["Gầm lửa tiến lên nào!", "Đòn đánh hôm nay cực mạnh!", "Hỏa Long luôn bên cạnh bé!"]
    },
    {
      id: "phuong_hoang", ten: "Phượng Hoàng Băng Lam", he: "Băng Lam", img: "/img/linh-vat/phuong-hoang.jpg",
      gia: 60, mau1: "#67e8f9", mau2: "#0284c7", mau3: "#e0f2fe", quang: "56,189,248",
      dmgPct: 15, xuPct: 15, khien: 1, goiY: false, chamLuc: 0.08, thuongChuoi: 0, x2Exp: false,
      kyNangTen: "Khiên Băng Hộ Mệnh",
      moTa: "Tạo Khiên Băng tự động đỡ 1 đòn Boss & bảo vệ chuỗi Combo khi nhầm!",
      cau: ["Khiên Băng bảo vệ bé nè!", "Đừng lo, cứ tự tin nhé!", "Vỗ cánh bay thật cao nào!"]
    },
    {
      id: "ky_lan", ten: "Kỳ Lân Kim Cương", he: "Kim Cương", img: "/img/linh-vat/ky-lan.jpg",
      gia: 90, mau1: "#f5d0fe", mau2: "#a855f7", mau3: "#38bdf8", quang: "232,121,249",
      dmgPct: 15, xuPct: 35, khien: 0, goiY: false, chamLuc: 0.06, thuongChuoi: 3, x2Exp: false,
      kyNangTen: "Mưa Xu Kim Cương",
      moTa: "Cộng vọt +35%→+70% Xu thưởng & cứ 3 câu đúng tặng nóng thêm Xu CIECAS!",
      cau: ["Lấp lánh mưa xu CIECAS!", "Trả lời đúng 3 câu nhận xu nóng!", "Phép màu kim cương chiếu sáng!"]
    },
    {
      id: "rua_than", ten: "Rùa Thần Hồ Gươm", he: "Ngọc Bích", img: "/img/linh-vat/rua-than.jpg",
      gia: 120, mau1: "#6ee7b7", mau2: "#059669", mau3: "#facc15", quang: "52,211,153",
      dmgPct: 20, xuPct: 20, khien: 1, goiY: false, chamLuc: 0.22, thuongChuoi: 0, x2Exp: false,
      kyNangTen: "Giáp Ngọc Bình Tĩnh",
      moTa: "Làm chậm thanh canh lực & mở rộng vùng trúng (+22%), có Khiên Ngọc bảo vệ!",
      cau: ["Bình tĩnh là thắng chắc!", "Nhắm thật chuẩn nhé bé yêu!", "Rùa Thần giữ nhịp cho bé!"]
    },
    {
      id: "meo_than_tai", ten: "Mèo Thần Tài Ngân Hà", he: "Ngân Hà", img: "/img/linh-vat/meo-than-tai.jpg",
      gia: 150, mau1: "#e9d5ff", mau2: "#7c3aed", mau3: "#fde047", quang: "167,139,250",
      dmgPct: 18, xuPct: 30, khien: 0, goiY: false, chamLuc: 0.08, thuongChuoi: 4, x2Exp: false,
      kyNangTen: "Rương Sao May Mắn",
      moTa: "Mỗi 4 câu trả lời đúng nổ Rương Ngân Hà (+4 đến +10 Xu CIECAS bất ngờ)!",
      cau: ["Meo meo! Sắp nổ Rương Xu rồi!", "May mắn ngập tràn hôm nay!", "Cố thêm chút nữa mở rương nha!"]
    },
    {
      id: "dai_bang_set", ten: "Đại Bàng Sấm Sét", he: "Lôi Điện", img: "/img/linh-vat/dai-bang-set.jpg",
      gia: 190, mau1: "#93c5fd", mau2: "#1d4ed8", mau3: "#fde047", quang: "250,204,21",
      dmgPct: 30, xuPct: 20, khien: 0, goiY: true, chamLuc: 0.10, thuongChuoi: 0, x2Exp: false,
      kyNangTen: "Mắt Thần Gợi Ý 50/50",
      moTa: "Phóng sét gạch bỏ ngay 2 đáp án sai trong hộp câu hỏi (hồi nhanh chỉ 2 câu)!",
      cau: ["Mắt Thần soi đáp án cho bé!", "Sấm sét nổ tung câu hỏi khó!", "Nhanh như chớp, chuẩn như sét!"]
    },
    {
      id: "cao_chin_duoi", ten: "Cáo Chín Đuôi Ánh Trăng", he: "Nguyệt Quang", img: "/img/linh-vat/cao-chin-duoi.jpg",
      gia: 240, mau1: "#fbcfe8", mau2: "#be185d", mau3: "#fde68a", quang: "244,114,182",
      dmgPct: 28, xuPct: 35, khien: 1, goiY: true, chamLuc: 0.12, thuongChuoi: 5, x2Exp: true,
      kyNangTen: "Hào Quang Tiến Hóa x2",
      moTa: "Nhân ĐÔI kinh nghiệm tiến hóa + Khiên Ánh Trăng + Gợi Ý 50/50 + Tăng mạnh Xu!",
      cau: ["Ánh trăng nhân đôi sức mạnh!", "Lên cấp siêu tốc cùng Cáo Nhỏ!", "Bé học siêu giỏi luôn đó!"]
    },
    {
      id: "rong_vu_tru", ten: "Rồng Kỳ Lân Vũ Trụ", he: "Thần Thú Chí Tôn", img: "/img/linh-vat/rong-vu-tru.jpg",
      gia: 320, moBangHc: 10, mau1: "#c4b5fd", mau2: "#4f46e5", mau3: "#fde047", quang: "129,140,248",
      dmgPct: 45, xuPct: 45, khien: 2, goiY: true, chamLuc: 0.25, thuongChuoi: 3, x2Exp: true,
      kyNangTen: "Hợp Nhất Ngũ Hành",
      moTa: "TỐI THƯỢNG: +45%→+85% Sát thương, 2 Khiên, Mắt Thần 50/50 & Mưa Xu! (Miễn phí khi đạt 10 Huân Chương)",
      cau: ["Sức mạnh Vũ Trụ thức tỉnh!", "Lucie & Lucas vô địch thiên hà!", "Không Boss nào cản nổi chúng ta!"]
    }
  ];

  var MOC_EXP = [0, 60, 160, 320, 550];
  var TEN_CAP = ["Cấp 1 · Sơ Sinh", "Cấp 2 · Chiến Binh", "Cấp 3 · Hộ Vệ", "Cấp 4 · Thần Thú", "Cấp 5 · Chí Tôn"];
  var QUA_7_NGAY = [
    { ngay: 1, xu: 10, exp: 20, ten: "Túi Xu Khởi Hành", icon: "🪙" },
    { ngay: 2, xu: 15, exp: 30, ten: "Bánh Ngọt Năng Lượng", icon: "🧁" },
    { ngay: 3, xu: 20, exp: 80, ten: "Ngọc Tiến Hóa Sáng", icon: "🔮" },
    { ngay: 4, xu: 25, exp: 50, ten: "Hộp Quà Cầu Vồng", icon: "🎁" },
    { ngay: 5, xu: 35, exp: 100, ten: "Rương Pha Lê Lấp Lánh", icon: "💎" },
    { ngay: 6, xu: 45, exp: 120, ten: "Vương Miện Siêu Sao", icon: "👑" },
    { ngay: 7, xu: 80, exp: 250, ten: "RƯƠNG THẦN THOẠI", icon: "🏆" }
  ];

  var NHIEM_VU_NGAY = [
    { id: "nv3", ten: "Khởi động siêu tốc", moTa: "Trả lời đúng 3 câu hôm nay", muc: 3, loai: "dung", xu: 8, exp: 30, icon: "🎯" },
    { id: "nv10", ten: "Chiến binh chăm chỉ", moTa: "Trả lời đúng 10 câu hôm nay", muc: 10, loai: "dung", xu: 15, exp: 60, icon: "🔥" },
    { id: "nv20", ten: "Siêu sao học giỏi", moTa: "Trả lời đúng 20 câu hôm nay", muc: 20, loai: "dung", xu: 25, exp: 100, icon: "🌟" },
    { id: "nv2mon", ten: "Học đều 2 môn giỏi", moTa: "Đúng ít nhất 2 môn khác nhau hôm nay", muc: 2, loai: "mon", xu: 20, exp: 80, icon: "📚" }
  ];

  var BE_CUR = (localStorage.getItem("ll_be_hien_tai") || "lucie").toLowerCase();
  if (BE_CUR !== "lucas") BE_CUR = "lucie";

  // Trang thai tam trong phien (Khien + No + Dem chuoi thuong)
  var PHIEN = {
    lucie: { khienCon: -1, no: 1, demDung: 0 },
    lucas: { khienCon: -1, no: 1, demDung: 0 }
  };

  function homNay() {
    var d = new Date();
    var m = String(d.getMonth() + 1); if (m.length < 2) m = "0" + m;
    var ng = String(d.getDate()); if (ng.length < 2) ng = "0" + ng;
    return d.getFullYear() + "-" + m + "-" + ng;
  }

  function homQua() {
    var d = new Date(Date.now() - 86400000);
    var m = String(d.getMonth() + 1); if (m.length < 2) m = "0" + m;
    var ng = String(d.getDate()); if (ng.length < 2) ng = "0" + ng;
    return d.getFullYear() + "-" + m + "-" + ng;
  }

  function rdJson(k, def) {
    try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? def : v; } catch (e) { return def; }
  }

  function wrJson(k, v) {
    try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {}
  }

  function docXu(be) {
    try {
      if (root.ViSao && typeof root.ViSao.soDu === "function") {
        var s = typeof root.ViSao.doc === "function" ? root.ViSao.doc() : null;
        return Number(s ? root.ViSao.soDu(s, be) : root.ViSao.soDu(be)) || 0;
      }
    } catch (e) {}
    var keys = ["viSao_" + be, "ciecas_" + be, "ll_ciecas_" + be, "xu_ciecas_" + be];
    for (var i = 0; i < keys.length; i++) {
      var v = localStorage.getItem(keys[i]);
      if (v !== null && !isNaN(Number(v))) return Number(v);
    }
    return 0;
  }

  function doiXu(be, delta, lyDo) {
    try {
      if (root.ViSao && typeof root.ViSao.dieuChinhXu === "function") {
        root.ViSao.dieuChinhXu(be, delta, lyDo || (delta > 0 ? "Linh Vật thưởng" : "Linh Vật"));
        return;
      }
      if (root.ViSao) {
        if (delta > 0 && typeof root.ViSao.cong === "function") { root.ViSao.cong(be, delta, lyDo || "Thưởng Linh Vật"); return; }
        if (delta < 0 && typeof root.ViSao.tru === "function") { root.ViSao.tru(be, -delta, lyDo || "Linh Vật"); return; }
      }
    } catch (e) {}
    var keys = ["viSao_" + be, "ciecas_" + be, "ll_ciecas_" + be, "xu_ciecas_" + be];
    for (var i = 0; i < keys.length; i++) {
      var v = localStorage.getItem(keys[i]);
      if (v !== null && !isNaN(Number(v))) {
        localStorage.setItem(keys[i], String(Math.max(0, Number(v) + delta)));
        return;
      }
    }
    localStorage.setItem("ll_ciecas_" + be, String(Math.max(0, docXu(be) + delta)));
  }

  function demHuanChuong(be) {
    try {
      if (root.TheGioiThuCung && typeof root.TheGioiThuCung.soHuanChuong === "function") {
        return root.TheGioiThuCung.soHuanChuong(be);
      }
    } catch (e) {}
    var st = rdJson("ll_pet_state_" + be, {});
    return st && st.da_nhan_hc ? Object.keys(st.da_nhan_hc).length : 0;
  }

  function docState(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var k = "ll_linhvat_" + b;
    var def = {
      daMo: ["rong_lua"],
      dangChon: "rong_lua",
      exp: { rong_lua: 0 },
      diemDanhNgay: "",
      diemDanhBuoc: 0,
      nvNhan: {}
    };
    var o = rdJson(k, null);
    if (!o || typeof o !== "object") return def;
    if (!Array.isArray(o.daMo)) o.daMo = ["rong_lua"];
    if (o.daMo.indexOf("rong_lua") < 0) o.daMo.push("rong_lua");
    if (!o.exp || typeof o.exp !== "object") o.exp = { rong_lua: 0 };
    if (!o.nvNhan || typeof o.nvNhan !== "object") o.nvNhan = {};
    if (!o.dangChon) o.dangChon = "rong_lua";
    return Object.assign(def, o);
  }

  function luuState(be, st) {
    var b = be === "lucas" ? "lucas" : "lucie";
    wrJson("ll_linhvat_" + b, st);
    try {
      var stNv = rdJson("ll_nv_ngay_" + b, {});
      stNv.streak = st.diemDanhBuoc || stNv.streak || 0;
      wrJson("ll_nv_ngay_" + b, stNv);
    } catch (e) {}
  }

  function timLV(id) {
    for (var i = 0; i < LINH_VAT.length; i++) if (LINH_VAT[i].id === id) return LINH_VAT[i];
    return LINH_VAT[0];
  }

  function tinhCapTuExp(e) {
    var ex = Number(e) || 0;
    var cap = 1;
    for (var i = MOC_EXP.length - 1; i >= 0; i--) {
      if (ex >= MOC_EXP[i]) { cap = i + 1; break; }
    }
    return cap;
  }

  function thongTinBuff(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var st = docState(b);
    var lv = timLV(st.dangChon);
    var exp = st.exp[lv.id] || 0;
    var cap = tinhCapTuExp(exp);
    var expPrev = MOC_EXP[cap - 1] || 0;
    var expNext = cap < 5 ? MOC_EXP[cap] : MOC_EXP[4];
    var bonusDmg = [0, 8, 16, 26, 40][cap - 1] || 0;
    var bonusXu = [0, 8, 16, 24, 35][cap - 1] || 0;
    var bonusThe = (root.VuonTrung && typeof root.VuonTrung.buffTheBai === "function") ? root.VuonTrung.buffTheBai(b) : 0;
    var dmgPct = lv.dmgPct + bonusDmg + bonusThe;
    var xuPct = lv.xuPct + bonusXu + bonusThe;
    var khienMax = lv.khien + (lv.khien > 0 && cap >= 4 ? 1 : 0);
    var noMax = lv.goiY ? 2 : 3;
    var ph = PHIEN[b];
    if (ph.khienCon < 0) ph.khienCon = khienMax;
    var chamLuc = Math.min(0.35, lv.chamLuc + (cap - 1) * 0.025);

    return {
      be: b, lv: lv, cap: cap, tenCap: TEN_CAP[cap - 1] || TEN_CAP[0],
      exp: exp, expPrev: expPrev, expNext: expNext,
      dmgPct: dmgPct, dmgMult: 1 + dmgPct / 100,
      xuPct: xuPct, xuMult: 1 + xuPct / 100,
      khienMax: khienMax, khienCon: ph.khienCon,
      no: ph.no, noMax: noMax, sanGoiY: ph.no >= noMax,
      goiY: lv.goiY, chamLuc: chamLuc,
      thuongChuoi: lv.thuongChuoi, x2Exp: lv.x2Exp,
      moTaNgan: "+" + dmgPct + "% Sức mạnh · +" + xuPct + "% Xu" + (khienMax ? " · 🛡️" + khienMax + " Khiên" : "") + (lv.goiY ? " · ⚡50/50" : "")
    };
  }

  function resetTran(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var info = thongTinBuff(b);
    PHIEN[b].khienCon = info.khienMax;
    if (PHIEN[b].no < (info.lv.goiY ? 2 : 1)) PHIEN[b].no = info.lv.goiY ? 2 : 1;
  }

  function dungKhien(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var info = thongTinBuff(b);
    if (PHIEN[b].khienCon > 0) {
      PHIEN[b].khienCon--;
      return { ok: true, ten: info.lv.ten, con: PHIEN[b].khienCon };
    }
    return { ok: false, con: 0 };
  }

  function dungGoiY(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var info = thongTinBuff(b);
    if (PHIEN[b].no >= info.noMax) {
      PHIEN[b].no = 0;
      return { ok: true, ten: info.lv.ten, mau: info.lv.mau1 };
    }
    return { ok: false, can: info.noMax - PHIEN[b].no };
  }

  function khiTraLoi(be, dung, mon) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var st = docState(b);
    var lv = timLV(st.dangChon);
    var infoTruoc = thongTinBuff(b);
    var ph = PHIEN[b];
    var kq = { lenCap: false, capMoi: infoTruoc.cap, xuThuong: 0, khienCuu: false, expCong: 0, lv: lv };

    if (dung) {
      var expAdd = lv.x2Exp ? 20 : 10;
      st.exp[lv.id] = (st.exp[lv.id] || 0) + expAdd;
      kq.expCong = expAdd;
      var capSau = tinhCapTuExp(st.exp[lv.id]);
      if (capSau > infoTruoc.cap) {
        kq.lenCap = true;
        kq.capMoi = capSau;
        doiXu(b, capSau * 8, "Linh Vật " + lv.ten + " tiến hóa Cấp " + capSau);
        kq.xuThuong += capSau * 8;
      }
      luuState(b, st);
      ph.no = Math.min(infoTruoc.noMax, ph.no + 1);
      ph.demDung++;
      if (lv.thuongChuoi > 0 && ph.demDung % lv.thuongChuoi === 0) {
        var bonus = lv.id === "meo_than_tai" ? (4 + Math.floor(Math.random() * 7)) : (2 + Math.floor(capSau * 0.6));
        doiXu(b, bonus, lv.ten + " tặng xu chuỗi đúng");
        kq.xuThuong += bonus;
      }
      if (root.VuonTrung && typeof root.VuonTrung.congDiemAp === "function") {
        kq.trung = root.VuonTrung.congDiemAp(b, 1);
      }
      if (root.VuongQuoc && typeof root.VuongQuoc.congDiemHanhTrinh === "function") {
        root.VuongQuoc.congDiemHanhTrinh(b, 10);
      }
    } else {
      if (ph.khienCon > 0) {
        ph.khienCon--;
        kq.khienCuu = true;
      } else {
        ph.demDung = 0;
      }
    }
    return kq;
  }

  // ==================== THỐNG KÊ NHIỆM VỤ HÔM NAY ====================
  function thongKeHomNay(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var nk = rdJson("giaDinh_nhatKy", []);
    if (!Array.isArray(nk)) nk = [];
    var d0 = new Date(); d0.setHours(0, 0, 0, 0);
    var t0 = d0.getTime();
    var dung = 0;
    var mons = {};
    for (var i = 0; i < nk.length; i++) {
      var x = nk[i];
      if (!x || x.c !== b || !x.ok || (x.t || 0) < t0) continue;
      dung++;
      var m = String(x.s || "Khác").trim();
      if (/toán/i.test(m)) mons.toan = 1;
      else if (/việt|đọc|chính tả|văn/i.test(m)) mons.tv = 1;
      else if (/anh|english|flyer/i.test(m)) mons.anh = 1;
      else mons[m] = 1;
    }
    return { dung: dung, soMon: Object.keys(mons).length };
  }

  function kiemTraDiemDanh(be) {
    var st = docState(be);
    var hn = homNay();
    var hq = homQua();
    var daNhan = st.diemDanhNgay === hn;
    var buocHien = st.diemDanhBuoc || 0;
    if (!daNhan) {
      if (st.diemDanhNgay && st.diemDanhNgay !== hq) buocHien = 0;
      if (buocHien >= 7) buocHien = 0;
    }
    var ngayTiep = daNhan ? Math.min(7, Math.max(1, buocHien)) : (buocHien + 1);
    return { daNhan: daNhan, buoc: buocHien, ngayTiep: ngayTiep };
  }

  function soQuaChoNhan(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var st = docState(b);
    var hn = homNay();
    var dd = kiemTraDiemDanh(b);
    var dem = dd.daNhan ? 0 : 1;
    var tk = thongKeHomNay(b);
    var nhanHomNay = st.nvNhan[hn] || {};
    for (var i = 0; i < NHIEM_VU_NGAY.length; i++) {
      var nv = NHIEM_VU_NGAY[i];
      var val = nv.loai === "mon" ? tk.soMon : tk.dung;
      if (val >= nv.muc && !nhanHomNay[nv.id]) dem++;
    }
    return dem;
  }

  // ==================== ĐỒ HỌA ULTRA-HD SVG DỰ PHÒNG + ẢNH 3D PIXAR ====================
  function veSvgDuPhong(lv, cap, size) {
    var w = size || 84;
    var uid = "lv_" + lv.id + "_" + w + "_" + Math.floor(Math.random() * 999);
    var aura = cap >= 5
      ? '<circle cx="60" cy="62" r="56" fill="none" stroke="#fde047" stroke-width="3.5" stroke-dasharray="8 4"/><circle cx="60" cy="62" r="50" fill="none" stroke="' + lv.mau1 + '" stroke-width="2.5" stroke-dasharray="5 5"/>'
      : (cap >= 2 ? '<circle cx="60" cy="62" r="53" fill="none" stroke="' + lv.mau3 + '" stroke-width="2.8" stroke-dasharray="6 5" opacity="0.9"/>' : '');
    var vuongMien = cap >= 3
      ? '<polygon points="44,24 50,10 60,18 70,10 76,24" fill="#fde047" stroke="#b45309" stroke-width="2"/><circle cx="60" cy="11" r="3.2" fill="#38bdf8"/>'
      : '';

    var hinh = "";
    if (lv.id === "rong_lua" || lv.id === "rong_vu_tru") {
      var laVuTru = lv.id === "rong_vu_tru";
      hinh =
        '<path d="M24,62 Q2,28 10,76 Q16,88 32,74 Z" fill="' + lv.mau2 + '" stroke="' + lv.mau3 + '" stroke-width="2.2"/>' +
        '<path d="M96,62 Q118,28 110,76 Q104,88 88,74 Z" fill="' + lv.mau2 + '" stroke="' + lv.mau3 + '" stroke-width="2.2"/>' +
        '<path d="M24,62 Q10,48 16,74" fill="none" stroke="' + lv.mau3 + '" stroke-width="2" opacity="0.8"/>' +
        '<path d="M96,62 Q110,48 104,74" fill="none" stroke="' + lv.mau3 + '" stroke-width="2" opacity="0.8"/>' +
        '<polygon points="34,36 38,10 52,32" fill="' + lv.mau3 + '" stroke="' + lv.mau2 + '" stroke-width="2"/>' +
        '<polygon points="86,36 82,10 68,32" fill="' + lv.mau3 + '" stroke="' + lv.mau2 + '" stroke-width="2"/>' +
        (laVuTru ? '<polygon points="60,2 53,28 67,28" fill="#67e8f9" stroke="#fde047" stroke-width="2"/><ellipse cx="60" cy="68" rx="52" ry="15" transform="rotate(-14 60 68)" fill="none" stroke="#fde047" stroke-width="2.2" opacity="0.85"/>' : '<path d="M44,30 Q60,12 76,30 Q60,24 44,30 Z" fill="#fde047"/>') +
        '<ellipse cx="60" cy="64" rx="34" ry="32" fill="url(#' + uid + '_g)" stroke="' + lv.mau2 + '" stroke-width="3.5"/>' +
        '<ellipse cx="60" cy="78" rx="20" ry="14" fill="' + lv.mau3 + '" opacity="0.88"/>' +
        '<path d="M46,74 H74 M48,80 H72 M52,86 H68" stroke="' + lv.mau2 + '" stroke-width="1.6" opacity="0.45"/>' +
        (laVuTru ? '<circle cx="26" cy="36" r="2.8" fill="#fde047"/><circle cx="94" cy="36" r="2.8" fill="#67e8f9"/><circle cx="88" cy="86" r="2.4" fill="#fde047"/>' : '<path d="M36,64 Q24,62 22,56 M84,64 Q96,62 98,56" stroke="#fde047" stroke-width="2.2" fill="none" stroke-linecap="round"/>');
    } else if (lv.id === "phuong_hoang" || lv.id === "dai_bang_set") {
      var laSet = lv.id === "dai_bang_set";
      hinh =
        '<path d="M28,58 Q2,20 8,66 Q16,86 34,74 Z" fill="url(#' + uid + '_g)" stroke="' + lv.mau3 + '" stroke-width="2.2"/>' +
        '<path d="M92,58 Q118,20 112,66 Q104,86 86,74 Z" fill="url(#' + uid + '_g)" stroke="' + lv.mau3 + '" stroke-width="2.2"/>' +
        '<polygon points="48,32 60,6 72,32" fill="' + lv.mau3 + '" stroke="' + lv.mau2 + '" stroke-width="2"/>' +
        (laSet ? '<polyline points="16,42 26,52 18,56 28,68" fill="none" stroke="#fde047" stroke-width="2.5"/><polyline points="104,42 94,52 102,56 92,68" fill="none" stroke="#fde047" stroke-width="2.5"/>' : '<circle cx="20" cy="40" r="3" fill="#e0f2fe"/><circle cx="100" cy="40" r="3" fill="#e0f2fe"/><circle cx="60" cy="10" r="3.5" fill="#fff"/>') +
        '<circle cx="60" cy="64" r="32" fill="url(#' + uid + '_g)" stroke="' + lv.mau2 + '" stroke-width="3.5"/>' +
        '<ellipse cx="60" cy="79" rx="18" ry="12" fill="' + (laSet ? "#fde047" : "#e0f2fe") + '" opacity="0.75"/>' +
        '<polygon points="52,68 68,68 60,81" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>';
    } else if (lv.id === "ky_lan") {
      hinh =
        '<path d="M24,66 Q8,46 16,78 Q22,82 32,74 Z" fill="#fde047" stroke="#b45309" stroke-width="1.8"/>' +
        '<path d="M96,66 Q112,46 104,78 Q98,82 88,74 Z" fill="#fde047" stroke="#b45309" stroke-width="1.8"/>' +
        '<polygon points="60,2 51,34 69,34" fill="#67e8f9" stroke="#fde047" stroke-width="2.5"/>' +
        '<line x1="55" y1="22" x2="66" y2="19" stroke="#fff" stroke-width="2"/><line x1="53" y1="29" x2="68" y2="26" stroke="#fff" stroke-width="2"/>' +
        '<polygon points="32,38 40,16 52,36" fill="#fbcfe8" stroke="' + lv.mau2 + '" stroke-width="2.5"/>' +
        '<polygon points="88,38 80,16 68,36" fill="#fbcfe8" stroke="' + lv.mau2 + '" stroke-width="2.5"/>' +
        '<path d="M36,42 Q60,22 84,42" fill="none" stroke="#f472b6" stroke-width="7" stroke-linecap="round"/>' +
        '<path d="M40,40 Q60,26 80,40" fill="none" stroke="#38bdf8" stroke-width="4" stroke-linecap="round"/>' +
        '<circle cx="60" cy="66" r="34" fill="url(#' + uid + '_g)" stroke="' + lv.mau2 + '" stroke-width="3.5"/>' +
        '<ellipse cx="60" cy="80" rx="20" ry="12" fill="#fff" opacity="0.82"/>';
    } else if (lv.id === "rua_than") {
      hinh =
        '<ellipse cx="60" cy="78" rx="42" ry="26" fill="' + lv.mau2 + '" stroke="#fde047" stroke-width="3.8"/>' +
        '<polygon points="60,55 77,65 77,83 60,93 43,83 43,65" fill="#10b981" stroke="#fde047" stroke-width="2.4"/>' +
        '<path d="M60,64 Q67,74 60,84 Q53,74 60,64 Z" fill="#fde047"/>' +
        '<circle cx="60" cy="52" r="24" fill="url(#' + uid + '_g)" stroke="' + lv.mau2 + '" stroke-width="3.2"/>';
    } else if (lv.id === "cao_chin_duoi") {
      hinh =
        '<g stroke="#f5d0fe" stroke-width="9" stroke-linecap="round" fill="none">' +
          '<path d="M26,82 Q4,62 14,40"/><path d="M28,88 Q6,82 10,64"/><path d="M32,76 Q14,34 30,28"/>' +
          '<path d="M94,82 Q116,62 106,40"/><path d="M92,88 Q114,82 110,64"/><path d="M88,76 Q106,34 90,28"/>' +
        '</g>' +
        '<polygon points="30,44 36,14 54,34" fill="#fff" stroke="#db2777" stroke-width="2.5"/>' +
        '<polygon points="90,44 84,14 66,34" fill="#fff" stroke="#db2777" stroke-width="2.5"/>' +
        '<circle cx="60" cy="66" r="33" fill="url(#' + uid + '_g)" stroke="#db2777" stroke-width="3.2"/>' +
        '<path d="M63,40 A6,6 0 1,0 63,50 A4.5,4.5 0 1,1 63,40 Z" fill="#fde047" stroke="#b45309" stroke-width="1"/>' +
        '<ellipse cx="60" cy="79" rx="20" ry="12" fill="#fff" opacity="0.82"/>';
    } else {
      // Meo Than Tai Ngan Ha
      hinh =
        '<polygon points="28,44 36,14 54,34" fill="#fff" stroke="' + lv.mau2 + '" stroke-width="2.8"/>' +
        '<polygon points="92,44 84,14 66,34" fill="#fff" stroke="' + lv.mau2 + '" stroke-width="2.8"/>' +
        '<polygon points="35,38 40,22 49,34" fill="#fbcfe8"/><polygon points="85,38 80,22 71,34" fill="#fbcfe8"/>' +
        '<circle cx="60" cy="63" r="34" fill="url(#' + uid + '_g)" stroke="' + lv.mau2 + '" stroke-width="3.5"/>' +
        '<path d="M36,92 Q60,102 84,92" stroke="#7c3aed" stroke-width="7" fill="none" stroke-linecap="round"/>' +
        '<circle cx="60" cy="98" r="9" fill="#fde047" stroke="#b45309" stroke-width="2"/><polygon points="60,92 62,96 66,97 63,99 64,103 60,101 56,103 57,99 54,97 58,96" fill="#fff"/>';
    }

    var matY = lv.id === "rua_than" ? 49 : 60;
    var mom = (lv.id === "phuong_hoang" || lv.id === "dai_bang_set")
      ? ""
      : '<path d="M52,' + (matY + 13) + ' Q60,' + (matY + 21) + ' 68,' + (matY + 13) + '" fill="none" stroke="#1e293b" stroke-width="3.2" stroke-linecap="round"/>';

    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="' + w + '" height="' + w + '">' +
      '<defs><radialGradient id="' + uid + '_g" cx="35%" cy="28%" r="72%">' +
        '<stop offset="0%" stop-color="#ffffff"/>' +
        '<stop offset="30%" stop-color="' + lv.mau1 + '"/>' +
        '<stop offset="100%" stop-color="' + lv.mau2 + '"/>' +
      '</radialGradient></defs>' +
      aura + hinh + vuongMien +
      '<circle cx="46.5" cy="' + matY + '" r="7.5" fill="#0f172a"/><circle cx="73.5" cy="' + matY + '" r="7.5" fill="#0f172a"/>' +
      '<circle cx="46.5" cy="' + (matY + 1.5) + '" r="5" fill="' + lv.mau1 + '" opacity="0.55"/><circle cx="73.5" cy="' + (matY + 1.5) + '" r="5" fill="' + lv.mau1 + '" opacity="0.55"/>' +
      '<circle cx="49" cy="' + (matY - 2.6) + '" r="2.8" fill="#fff"/><circle cx="76" cy="' + (matY - 2.6) + '" r="2.8" fill="#fff"/>' +
      '<circle cx="44" cy="' + (matY + 2.5) + '" r="1.4" fill="#fff"/><circle cx="71" cy="' + (matY + 2.5) + '" r="1.4" fill="#fff"/>' +
      '<ellipse cx="36" cy="' + (matY + 10) + '" rx="5.8" ry="3.4" fill="#fda4af" opacity="0.9"/><ellipse cx="84" cy="' + (matY + 10) + '" rx="5.8" ry="3.4" fill="#fda4af" opacity="0.9"/>' +
      mom + '</svg>';
  }

  function svgDataUrl(lv, cap) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(veSvgDuPhong(lv, cap, 120));
  }

  function veHtml(lv, cap, size) {
    var w = size || 78;
    var fb = svgDataUrl(lv, cap);
    var stars = "";
    for (var i = 0; i < cap; i++) stars += "★";
    return '<div style="position:relative;display:inline-flex;align-items:center;justify-content:center;width:' + w + 'px;height:' + w + 'px;border-radius:50%;background:radial-gradient(circle at 32% 28%,#ffffff 0%,' + lv.mau1 + ' 42%,' + lv.mau2 + ' 100%);border:3px solid ' + (cap >= 4 ? "#fde047" : "#ffffff") + ';box-shadow:0 4px 0 rgba(0,0,0,.32);flex:none;overflow:visible;">' +
      '<img src="' + lv.img + '" alt="' + lv.ten + '" onerror="this.onerror=null;this.src=\'' + fb + '\';" style="width:92%;height:92%;border-radius:50%;object-fit:cover;background:#fff;display:block;">' +
      '<span style="position:absolute;bottom:-6px;left:50%;transform:translateX(-50%);background:#0f172a;color:#fde047;border:1.5px solid #fde047;border-radius:999px;padding:0 5px;font-size:' + Math.max(9, Math.round(w * 0.14)) + 'px;font-weight:900;line-height:1.25;white-space:nowrap;">' + stars + '</span>' +
    '</div>';
  }

  // ==================== VẼ LINH VẬT BAY UỐN LƯỢN 3D (SỐ 8 CHIỀU SÂU + NGHIÊNG CÁNH + DẢI ÁNH SÁNG 3D) ====================
  function veTrongGame(ctx, opts) {
    if (!ctx || !opts) return;
    var info = thongTinBuff(opts.be || "lucie");
    var lv = info.lv;
    var x = opts.x || 0, y = opts.y || 0, co = opts.co || 56, t = opts.t || 0;
    var attackT = opts.attackT || 0;

    // Quỹ đạo uốn lượn 3D hình số 8 (Lissajous 3D) thay cho bay thẳng 2D đơn điệu!
    var orbX = Math.sin(t * 2.15) * (co * 0.44);
    var orbY = Math.sin(t * 4.3) * (co * 0.2);
    var orbZ = Math.cos(t * 2.15); // -1 (xa) -> +1 (gần màn hình)
    var vx = Math.cos(t * 2.15);   // tốc độ lượn ngang để tính góc nghiêng 3D (banking)
    var zScale = 0.86 + (orbZ + 1) * 0.13; // phóng to/thu nhỏ theo chiều sâu 3D

    // Khi tấn công: lao xoắn ốc 3D vọt về phía trước đầy uy lực!
    var atkArcX = attackT > 0 ? Math.sin(attackT * Math.PI) * (co * 0.85) : 0;
    var atkArcY = attackT > 0 ? -Math.sin(attackT * Math.PI * 1.1) * (co * 0.36) : 0;
    var atkSc = attackT > 0 ? (1 + Math.sin(attackT * Math.PI) * 0.26) : 1;
    var px = x + orbX + atkArcX;
    var py = y + orbY + atkArcY;
    var scFinal = zScale * atkSc;

    // Tai anh 3D Pixar va tu dong tach nen trang qua DoHoa.taiSprite
    var spKey = "lv_sp_" + lv.id;
    var sp = null;
    if (root.DoHoa && root.DoHoa.taiSprite) {
      root.DoHoa.taiSprite(spKey, lv.img, null, root.CHE_DO_TV ? 160 : 220);
      sp = root.DoHoa.sanSang(spKey);
    }

    // 1. Dải ánh sáng uốn lượn 3D đuôi theo đường bay số 8 (5 điểm mềm mượt, 0 shadowBlur!)
    ctx.save();
    for (var tr = 5; tr >= 1; tr--) {
      var tt = t - tr * 0.09;
      var tx = x + Math.sin(tt * 2.15) * (co * 0.44) + atkArcX * (1 - tr * 0.14);
      var ty = y + Math.sin(tt * 4.3) * (co * 0.2) + atkArcY * (1 - tr * 0.14);
      var tz = 0.86 + (Math.cos(tt * 2.15) + 1) * 0.13;
      ctx.globalAlpha = (6 - tr) * 0.085;
      ctx.fillStyle = tr % 2 ? lv.mau3 : lv.mau1;
      ctx.beginPath();
      ctx.arc(tx, ty, co * (0.28 - tr * 0.036) * tz, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 2. Bóng tiếp đất 3D co giãn theo độ cao & chiều sâu
    ctx.save();
    var shW = co * 0.44 * zScale * (1 - orbY / (co * 1.8));
    ctx.fillStyle = "rgba(15,23,42," + (0.22 + (orbZ + 1) * 0.07).toFixed(2) + ")";
    ctx.beginPath();
    ctx.ellipse(px, y + co * 0.68, Math.max(8, shW), Math.max(3, shW * 0.28), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(px, py);

    // Quầng hào quang nguyên tố pre-baked (0 shadowBlur!)
    if (root.DoHoa && root.DoHoa.veQuang) {
      root.DoHoa.veQuang(ctx, 0, 0, co * scFinal * (attackT > 0 ? 1.2 : 0.82), lv.quang, attackT > 0 ? 0.88 : 0.56);
    }

    // Vòng hào quang 3D nghiêng mặt phẳng (elip phối cảnh xoay quanh thần thú!)
    if (info.cap >= 2) {
      ctx.save();
      ctx.rotate(vx * 0.22);
      ctx.strokeStyle = info.cap >= 5 ? "#fde047" : lv.mau3;
      ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.ellipse(0, co * 0.14 * scFinal, co * 0.62 * scFinal, co * 0.2 * scFinal, 0, 0, Math.PI * 2);
      ctx.stroke();
      ctx.restore();
    }

    // Biến đổi phối cảnh 3D (banking nghiêng cánh + thu hẹp góc quay yaw tự nhiên!)
    ctx.save();
    var yawSquash = 0.86 + 0.14 * Math.abs(vx);
    var bankAngle = vx * 0.22 + (attackT > 0 ? 0.26 * Math.sin(attackT * Math.PI) : 0);
    var shearY = vx * 0.1;
    ctx.rotate(bankAngle);
    ctx.transform(scFinal * yawSquash, shearY * scFinal, 0, scFinal, 0, 0);

    if (sp) {
      ctx.drawImage(sp, -co * 0.58, -co * 0.58, co * 1.16, co * 1.16);
    } else {
      // Ve vector 2.5D sieu muot khi chua co tep .jpg
      var wingFlap = Math.sin(t * 12) * (co * 0.14);
      ctx.fillStyle = lv.mau2;
      ctx.strokeStyle = "#1e1b4b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(-co * 0.36, -co * 0.04 + wingFlap * 0.5, co * 0.24, co * 0.13, -0.45, 0, Math.PI * 2);
      ctx.ellipse(co * 0.36, -co * 0.04 - wingFlap * 0.5, co * 0.24, co * 0.13, 0.45, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      var rg = ctx.createRadialGradient(-co * 0.12, -co * 0.14, co * 0.05, 0, 0, co * 0.42);
      rg.addColorStop(0, "#ffffff");
      rg.addColorStop(0.32, lv.mau1);
      rg.addColorStop(1, lv.mau2);
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(0, 0, co * 0.38, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      ctx.fillStyle = "#0f172a";
      ctx.beginPath(); ctx.arc(-co * 0.12, -co * 0.04, co * 0.07, 0, Math.PI * 2); ctx.arc(co * 0.12, -co * 0.04, co * 0.07, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(-co * 0.1, -co * 0.06, co * 0.028, 0, Math.PI * 2); ctx.arc(co * 0.14, -co * 0.06, co * 0.028, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fda4af";
      ctx.beginPath(); ctx.ellipse(-co * 0.2, co * 0.06, co * 0.06, co * 0.035, 0, 0, Math.PI * 2); ctx.ellipse(co * 0.2, co * 0.06, co * 0.06, co * 0.035, 0, 0, Math.PI * 2); ctx.fill();
      if (info.cap >= 2) {
        ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#b45309"; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-co * 0.16, -co * 0.35); ctx.lineTo(-co * 0.1, -co * 0.5);
        ctx.lineTo(0, -co * 0.4); ctx.lineTo(co * 0.1, -co * 0.5); ctx.lineTo(co * 0.16, -co * 0.35);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
    }
    ctx.restore();

    // Bieu tuong Khien Ho Menh neu dang con khien
    if (info.khienCon > 0) {
      ctx.fillStyle = "#38bdf8";
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.arc(co * 0.44 * scFinal, -co * 0.38 * scFinal, 11, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#0f172a";
      ctx.font = "900 11px 'Baloo 2',system-ui,sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(String(info.khienCon), co * 0.44 * scFinal, -co * 0.37 * scFinal);
    }

    // Nhan ten + Cap sieu gon phia duoi
    ctx.fillStyle = "rgba(15,23,42,0.8)";
    var tw = Math.max(66, co * 1.28);
    ctx.beginPath();
    ctx.rect(-tw / 2, co * 0.52 * scFinal, tw, 18);
    ctx.fill();
    ctx.strokeStyle = lv.mau3; ctx.lineWidth = 1.5; ctx.stroke();
    ctx.fillStyle = "#fde047";
    ctx.font = "800 11px 'Baloo 2',system-ui,sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("Lv." + info.cap + " +" + info.dmgPct + "%", 0, co * 0.52 * scFinal + 9);
    ctx.restore();
  }

  function phatMung() {
    try {
      if (root.NhacNen && root.NhacNen.chucMung) root.NhacNen.chucMung();
      if (root.HoiDap && root.HoiDap.tieng) root.HoiDap.tieng("thang");
      if (root.TheGioiThuCung && root.TheGioiThuCung.phaoHoa) root.TheGioiThuCung.phaoHoa();
    } catch (e) {}
  }

  // ==================== THÁNH ĐIỆN LINH VẬT (CHỌN & TIẾN HÓA 8 THẦN THÚ) ====================
  function moThanhDien(beMacDinh) {
    if (beMacDinh === "lucie" || beMacDinh === "lucas") {
      BE_CUR = beMacDinh;
      localStorage.setItem("ll_be_hien_tai", BE_CUR);
    }
    var old = document.getElementById("ll-modal-linhvat");
    if (old && old.parentNode) old.parentNode.removeChild(old);

    var st = docState(BE_CUR);
    var xu = docXu(BE_CUR);
    var hcCount = demHuanChuong(BE_CUR);
    var info = thongTinBuff(BE_CUR);
    var lvHien = info.lv;
    var pctExp = info.cap >= 5 ? 100 : Math.min(100, Math.round(((info.exp - info.expPrev) / Math.max(1, info.expNext - info.expPrev)) * 100));

    var cards = LINH_VAT.map(function (lv) {
      var daMo = st.daMo.indexOf(lv.id) >= 0 || lv.gia === 0 || (lv.moBangHc && hcCount >= lv.moBangHc);
      if (daMo && st.daMo.indexOf(lv.id) < 0) { st.daMo.push(lv.id); luuState(BE_CUR, st); }
      var dangChon = st.dangChon === lv.id;
      var ex = st.exp[lv.id] || 0;
      var cap = tinhCapTuExp(ex);
      var bonusD = [0, 8, 16, 26, 40][cap - 1] || 0;
      var bonusX = [0, 8, 16, 24, 35][cap - 1] || 0;
      var nut = "";
      if (dangChon) {
        nut = '<div style="padding:7px;border-radius:11px;background:#10b981;color:#fff;font-weight:900;font-size:13px;">★ ĐANG ĐỒNG HÀNH</div>';
      } else if (daMo) {
        nut = '<button type="button" data-lv-pick="' + lv.id + '" style="width:100%;padding:8px;border:0;border-radius:11px;background:linear-gradient(135deg,#38bdf8,#2563eb);color:#fff;font-weight:900;font-size:13px;cursor:pointer;">Chọn ra trận</button>';
      } else {
        var du = xu >= lv.gia;
        nut = '<button type="button" data-lv-buy="' + lv.id + '" style="width:100%;padding:8px;border:0;border-radius:11px;background:' + (du ? "linear-gradient(135deg,#ec4899,#db2777)" : "#475569") + ';color:#fff;font-weight:900;font-size:13px;cursor:pointer;">Triệu hồi · ' + lv.gia + ' xu' + (lv.moBangHc ? " (hoặc " + lv.moBangHc + " HC)" : "") + '</button>';
      }

      return '<div style="background:' + (dangChon ? "linear-gradient(180deg,#1e1b4b,#312e81)" : "#1e293b") + ';border:2.5px solid ' + (dangChon ? "#fde047" : lv.mau2) + ';border-radius:18px;padding:11px;text-align:center;display:flex;flex-direction:column;justify-content:space-between;gap:6px;">' +
        '<div>' +
          '<div style="display:inline-block;padding:2px 9px;border-radius:999px;background:' + lv.mau2 + ';color:#fff;font-size:11px;font-weight:900;margin-bottom:6px;">' + lv.he + '</div>' +
          '<div>' + veHtml(lv, cap, 88) + '</div>' +
          '<div style="font-size:15px;font-weight:900;color:#fde047;margin-top:8px;">' + lv.ten + '</div>' +
          '<div style="font-size:11.5px;color:#38bdf8;font-weight:800;">' + (daMo ? TEN_CAP[cap - 1] : "Chưa triệu hồi") + '</div>' +
          '<div style="display:flex;justify-content:center;gap:4px;flex-wrap:wrap;margin:5px 0;">' +
            '<span style="background:rgba(249,115,22,.22);border:1px solid #fb923c;color:#fed7aa;border-radius:8px;padding:1px 6px;font-size:11px;font-weight:800;">⚔️+' + (lv.dmgPct + bonusD) + '%</span>' +
            '<span style="background:rgba(234,179,8,.22);border:1px solid #facc15;color:#fef08a;border-radius:8px;padding:1px 6px;font-size:11px;font-weight:800;">💰+' + (lv.xuPct + bonusX) + '%</span>' +
            (lv.khien ? '<span style="background:rgba(56,189,248,.22);border:1px solid #38bdf8;color:#bae6fd;border-radius:8px;padding:1px 6px;font-size:11px;font-weight:800;">🛡️' + lv.khien + '</span>' : '') +
            (lv.goiY ? '<span style="background:rgba(168,85,247,.25);border:1px solid #c084fc;color:#e9d5ff;border-radius:8px;padding:1px 6px;font-size:11px;font-weight:800;">⚡50/50</span>' : '') +
          '</div>' +
          '<div style="font-size:11.5px;color:#cbd5e1;line-height:1.3;">' + lv.moTa + '</div>' +
        '</div>' +
        nut +
      '</div>';
    }).join("");

    var wrap = document.createElement("div");
    wrap.id = "ll-modal-linhvat";
    wrap.setAttribute("data-giu-icon", "");
    wrap.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;z-index:99998;background:rgba(10,15,34,.88);display:flex;align-items:center;justify-content:center;padding:10px;font-family:'Baloo 2',system-ui,sans-serif;";
    wrap.innerHTML =
      '<div style="background:#0f172a;color:#fff;max-width:1020px;width:100%;max-height:93vh;overflow:auto;border-radius:26px;padding:16px 18px;border:3px solid #fde047;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">' +
          '<div style="display:flex;align-items:center;gap:10px;">' +
            '<img src="/img/' + BE_CUR + '-3d.jpg" onerror="this.src=\'/img/' + BE_CUR + '.webp\'" alt="" style="width:52px;height:52px;border-radius:50%;object-fit:cover;border:3px solid ' + (BE_CUR === "lucie" ? "#f472b6" : "#38bdf8") + ';">' +
            '<div><h3 style="margin:0;color:#fde047;font-size:22px;">🐉 Thánh Điện 8 Linh Vật Thần Thú</h3>' +
            '<div style="font-size:13.5px;color:#34d399;font-weight:800;">' + (BE_CUR === "lucie" ? "Lucie (Lớp 3)" : "Lucas (Lớp 1)") + ' · 💰 ' + xu + ' xu CIECAS · 🐉 Đã triệu hồi ' + st.daMo.length + '/' + LINH_VAT.length + '</div></div>' +
          '</div>' +
          '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">' +
            '<button type="button" id="ll-lv-lucie" style="display:inline-flex;align-items:center;gap:6px;border:2px solid ' + (BE_CUR === "lucie" ? "#fde047" : "#475569") + ';background:#ec4899;color:#fff;font-weight:800;border-radius:12px;padding:4px 12px 4px 5px;cursor:pointer;"><img src="/img/lucie-3d.jpg" alt="" style="width:26px;height:26px;border-radius:50%;object-fit:cover;border:2px solid #fff;">Lucie</button>' +
            '<button type="button" id="ll-lv-lucas" style="display:inline-flex;align-items:center;gap:6px;border:2px solid ' + (BE_CUR === "lucas" ? "#fde047" : "#475569") + ';background:#0284c7;color:#fff;font-weight:800;border-radius:12px;padding:4px 12px 4px 5px;cursor:pointer;"><img src="/img/lucas-3d.jpg" alt="" style="width:26px;height:26px;border-radius:50%;object-fit:cover;border:2px solid #fff;">Lucas</button>' +
            '<button type="button" id="ll-lv-close" style="border:0;background:#ef4444;color:#fff;font-weight:900;border-radius:10px;padding:7px 14px;cursor:pointer;">Đóng</button>' +
          '</div>' +
        '</div>' +

        // Sân khấu Linh Vật đang trang bị + Cho ăn Ngọc Năng Lượng tiến hóa nhanh!
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;background:linear-gradient(135deg,#1e1b4b,#312e81 55%,#0f172a);border:2px solid #fde047;border-radius:20px;padding:12px 16px;margin-bottom:14px;">' +
          '<div style="display:flex;align-items:center;gap:14px;">' +
            veHtml(lvHien, info.cap, 102) +
            '<div>' +
              '<div style="font-size:20px;font-weight:900;color:#fde047;">' + lvHien.ten + ' <span style="font-size:13px;background:' + lvHien.mau2 + ';color:#fff;padding:2px 9px;border-radius:999px;vertical-align:middle;">' + info.tenCap + '</span></div>' +
              '<div style="font-size:13px;color:#e0e7ff;font-weight:700;margin:3px 0;">✨ Tuyệt chiêu <b>' + lvHien.kyNangTen + '</b>: ' + info.moTaNgan + '</div>' +
              '<div style="display:flex;align-items:center;gap:8px;margin-top:6px;">' +
                '<div style="flex:1;min-width:170px;height:13px;background:#0f172a;border-radius:999px;border:1.5px solid #6366f1;overflow:hidden;"><div style="height:100%;width:' + pctExp + '%;background:linear-gradient(90deg,#38bdf8,#fde047);"></div></div>' +
                '<span style="font-size:12px;font-weight:800;color:#fde047;">' + (info.cap >= 5 ? "MAX CẤP 5 CHÍ TÔN!" : ("EXP " + info.exp + "/" + info.expNext)) + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div style="display:flex;flex-direction:column;gap:6px;min-width:185px;">' +
            (info.cap < 5
              ? '<button type="button" id="ll-lv-feed" style="padding:9px 14px;border:0;border-radius:12px;background:linear-gradient(135deg,#fde047,#f59e0b);color:#1e1b4b;font-weight:900;font-size:14px;cursor:pointer;box-shadow:0 3px 0 #b45309;">🔮 Cho ăn Ngọc +40 EXP (12 xu)</button>'
              : '<div style="padding:9px 14px;border-radius:12px;background:#10b981;color:#fff;font-weight:900;font-size:13px;text-align:center;">👑 ĐẠT ĐỈNH CHÍ TÔN!</div>') +
            '<div style="font-size:11.5px;color:#93c5fd;text-align:center;">Trả lời đúng câu hỏi ở mọi game cũng tự tăng EXP!</div>' +
          '</div>' +
        '</div>' +

        '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(215px,1fr));gap:10px;">' + cards + '</div>' +
      '</div>';

    wrap.addEventListener("click", function (e) {
      if (e.target === wrap) { wrap.parentNode.removeChild(wrap); return; }
      var el = e.target;
      while (el && el !== wrap && !el.getAttribute("data-lv-pick") && !el.getAttribute("data-lv-buy")) el = el.parentNode;
      if (!el || el === wrap) return;
      var pick = el.getAttribute("data-lv-pick");
      var buy = el.getAttribute("data-lv-buy");
      if (pick) {
        st.dangChon = pick; luuState(BE_CUR, st);
        resetTran(BE_CUR); phatMung(); capNhatDaiTrangChu(); moThanhDien(BE_CUR);
      } else if (buy) {
        var target = timLV(buy);
        if (docXu(BE_CUR) < target.gia) {
          alert("Bé cần thêm " + (target.gia - docXu(BE_CUR)) + " xu CIECAS để triệu hồi " + target.ten + " nhé!");
          return;
        }
        doiXu(BE_CUR, -target.gia, "Triệu hồi Linh Vật " + target.ten);
        if (st.daMo.indexOf(target.id) < 0) st.daMo.push(target.id);
        st.dangChon = target.id;
        luuState(BE_CUR, st);
        resetTran(BE_CUR); phatMung(); capNhatDaiTrangChu(); moThanhDien(BE_CUR);
      }
    });

    document.body.appendChild(wrap);
    document.getElementById("ll-lv-close").onclick = function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); };
    document.getElementById("ll-lv-lucie").onclick = function () { moThanhDien("lucie"); };
    document.getElementById("ll-lv-lucas").onclick = function () { moThanhDien("lucas"); };
    var feedBtn = document.getElementById("ll-lv-feed");
    if (feedBtn) {
      feedBtn.onclick = function () {
        if (docXu(BE_CUR) < 12) { alert("Bé cần 12 xu CIECAS để mua Ngọc Năng Lượng nhé!"); return; }
        doiXu(BE_CUR, -12, "Ngọc Năng Lượng cho " + lvHien.ten);
        st.exp[lvHien.id] = (st.exp[lvHien.id] || 0) + 40;
        luuState(BE_CUR, st);
        phatMung(); capNhatDaiTrangChu(); moThanhDien(BE_CUR);
      };
    }
  }

  // ==================== BẢNG QUÀ ĐIỂM DANH 7 NGÀY + NHIỆM VỤ SĂN RƯƠNG ====================
  function moQuaHangNgay(beMacDinh) {
    if (beMacDinh === "lucie" || beMacDinh === "lucas") {
      BE_CUR = beMacDinh;
      localStorage.setItem("ll_be_hien_tai", BE_CUR);
    }
    var old = document.getElementById("ll-modal-qua7");
    if (old && old.parentNode) old.parentNode.removeChild(old);

    var st = docState(BE_CUR);
    var hn = homNay();
    var dd = kiemTraDiemDanh(BE_CUR);
    var tk = thongKeHomNay(BE_CUR);
    var nhanHomNay = st.nvNhan[hn] || {};
    var xu = docXu(BE_CUR);

    var o7 = QUA_7_NGAY.map(function (q) {
      var da = q.ngay <= dd.buoc && (dd.daNhan || q.ngay < dd.ngayTiep);
      var homNayO = !dd.daNhan && q.ngay === dd.ngayTiep;
      return '<div style="background:' + (homNayO ? "linear-gradient(180deg,#b45309,#78350f)" : (da ? "#064e3b" : "#1e293b")) + ';border:2.5px solid ' + (homNayO ? "#fde047" : (da ? "#34d399" : "#334155")) + ';border-radius:16px;padding:9px 6px;text-align:center;">' +
        '<div style="font-size:11px;font-weight:900;color:#fde047;">NGÀY ' + q.ngay + '</div>' +
        '<div style="font-size:28px;margin:2px 0;">' + q.icon + '</div>' +
        '<div style="font-size:12px;font-weight:900;color:#fff;">+' + q.xu + ' xu</div>' +
        '<div style="font-size:10.5px;color:#93c5fd;font-weight:700;">+' + q.exp + ' EXP</div>' +
        '<div style="margin-top:5px;">' +
          (da ? '<span style="font-size:11px;color:#6ee7b7;font-weight:900;">✓ Đã nhận</span>'
              : homNayO ? '<button type="button" id="ll-dd-claim" style="width:100%;padding:5px 4px;border:0;border-radius:9px;background:#fde047;color:#1e1b4b;font-weight:900;font-size:11.5px;cursor:pointer;">🎁 NHẬN!</button>'
                        : '<span style="font-size:11px;color:#94a3b8;">Chờ mở</span>') +
        '</div>' +
      '</div>';
    }).join("");

    var nvHtml = NHIEM_VU_NGAY.map(function (nv) {
      var val = nv.loai === "mon" ? tk.soMon : tk.dung;
      var dat = val >= nv.muc;
      var da = !!nhanHomNay[nv.id];
      var pct = Math.min(100, Math.round((val / nv.muc) * 100));
      return '<div style="background:#1e293b;border:2px solid ' + (dat && !da ? "#fde047" : (da ? "#34d399" : "#334155")) + ';border-radius:16px;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">' +
        '<div style="display:flex;align-items:center;gap:10px;flex:1;min-width:200px;">' +
          '<div style="font-size:28px;">' + nv.icon + '</div>' +
          '<div style="flex:1;">' +
            '<div style="font-size:14.5px;font-weight:900;color:#fde047;">' + nv.ten + ' <span style="font-size:12px;color:#34d399;">(+' + nv.xu + ' xu · +' + nv.exp + ' EXP)</span></div>' +
            '<div style="font-size:12px;color:#cbd5e1;">' + nv.moTa + ' (' + Math.min(val, nv.muc) + '/' + nv.muc + ')</div>' +
            '<div style="height:8px;background:#0f172a;border-radius:999px;margin-top:4px;overflow:hidden;"><div style="height:100%;width:' + pct + '%;background:linear-gradient(90deg,#38bdf8,#facc15);"></div></div>' +
          '</div>' +
        '</div>' +
        '<div>' +
          (da ? '<span style="padding:6px 12px;border-radius:10px;background:#065f46;color:#6ee7b7;font-weight:900;font-size:12.5px;">✓ Đã nhận</span>'
              : dat ? '<button type="button" data-nv-claim="' + nv.id + '" style="padding:8px 14px;border:0;border-radius:11px;background:linear-gradient(135deg,#fde047,#f59e0b);color:#1e1b4b;font-weight:900;font-size:13px;cursor:pointer;box-shadow:0 3px 0 #b45309;">🎁 NHẬN NGAY!</button>'
                    : '<span style="padding:6px 12px;border-radius:10px;background:#334155;color:#cbd5e1;font-weight:800;font-size:12px;">Đang làm ' + Math.min(val, nv.muc) + '/' + nv.muc + '</span>') +
        '</div>' +
      '</div>';
    }).join("");

    var wrap = document.createElement("div");
    wrap.id = "ll-modal-qua7";
    wrap.setAttribute("data-giu-icon", "");
    wrap.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;z-index:99998;background:rgba(10,15,34,.88);display:flex;align-items:center;justify-content:center;padding:10px;font-family:'Baloo 2',system-ui,sans-serif;";
    wrap.innerHTML =
      '<div style="background:#0f172a;color:#fff;max-width:920px;width:100%;max-height:93vh;overflow:auto;border-radius:26px;padding:16px 18px;border:3px solid #fde047;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">' +
          '<div style="display:flex;align-items:center;gap:10px;">' +
            '<img src="/img/' + BE_CUR + '-3d.jpg" onerror="this.src=\'/img/' + BE_CUR + '.webp\'" alt="" style="width:48px;height:48px;border-radius:50%;object-fit:cover;border:3px solid ' + (BE_CUR === "lucie" ? "#f472b6" : "#38bdf8") + ';">' +
            '<div><h3 style="margin:0;color:#fde047;font-size:21px;">🎁 Điểm Danh 7 Ngày &amp; Nhiệm Vụ Săn Rương</h3>' +
            '<div style="font-size:13px;color:#34d399;font-weight:800;">' + (BE_CUR === "lucie" ? "Lucie" : "Lucas") + ' · 💰 ' + xu + ' xu CIECAS · Hôm nay đã đúng ' + tk.dung + ' câu!</div></div>' +
          '</div>' +
          '<div style="display:flex;gap:8px;align-items:center;">' +
            '<button type="button" id="ll-q7-lucie" style="border:2px solid ' + (BE_CUR === "lucie" ? "#fde047" : "#475569") + ';background:#ec4899;color:#fff;font-weight:800;border-radius:10px;padding:5px 12px;cursor:pointer;">Lucie</button>' +
            '<button type="button" id="ll-q7-lucas" style="border:2px solid ' + (BE_CUR === "lucas" ? "#fde047" : "#475569") + ';background:#0284c7;color:#fff;font-weight:800;border-radius:10px;padding:5px 12px;cursor:pointer;">Lucas</button>' +
            '<button type="button" id="ll-q7-close" style="border:0;background:#ef4444;color:#fff;font-weight:900;border-radius:10px;padding:6px 13px;cursor:pointer;">Đóng</button>' +
          '</div>' +
        '</div>' +

        '<div style="font-size:14px;font-weight:900;color:#fde047;margin-bottom:8px;">📅 ĐIỂM DANH 7 NGÀY LIÊN TIẾP (Chuỗi hiện tại: ' + dd.buoc + '/7 ngày)</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(108px,1fr));gap:8px;margin-bottom:14px;">' + o7 + '</div>' +

        '<div style="font-size:14px;font-weight:900;color:#38bdf8;margin-bottom:8px;">🎯 NHIỆM VỤ SĂN RƯƠNG HÔM NAY</div>' +
        '<div style="display:grid;gap:8px;">' + nvHtml + '</div>' +
      '</div>';

    wrap.addEventListener("click", function (e) {
      if (e.target === wrap) { wrap.parentNode.removeChild(wrap); return; }
      var el = e.target;
      while (el && el !== wrap && el.id !== "ll-dd-claim" && !el.getAttribute("data-nv-claim")) el = el.parentNode;
      if (!el || el === wrap) return;
      if (el.id === "ll-dd-claim" && !dd.daNhan) {
        var q = QUA_7_NGAY[dd.ngayTiep - 1] || QUA_7_NGAY[0];
        st.diemDanhNgay = hn;
        st.diemDanhBuoc = dd.ngayTiep;
        st.exp[st.dangChon] = (st.exp[st.dangChon] || 0) + q.exp;
        luuState(BE_CUR, st);
        doiXu(BE_CUR, q.xu, "Điểm danh ngày " + q.ngay);
        phatMung(); capNhatDaiTrangChu(); moQuaHangNgay(BE_CUR);
        return;
      }
      var nvId = el.getAttribute("data-nv-claim");
      if (nvId) {
        var target = null;
        for (var i = 0; i < NHIEM_VU_NGAY.length; i++) if (NHIEM_VU_NGAY[i].id === nvId) target = NHIEM_VU_NGAY[i];
        if (target && !(st.nvNhan[hn] && st.nvNhan[hn][nvId])) {
          if (!st.nvNhan[hn]) st.nvNhan[hn] = {};
          st.nvNhan[hn][nvId] = 1;
          st.exp[st.dangChon] = (st.exp[st.dangChon] || 0) + target.exp;
          luuState(BE_CUR, st);
          doiXu(BE_CUR, target.xu, "Nhiệm vụ: " + target.ten);
          phatMung(); capNhatDaiTrangChu(); moQuaHangNgay(BE_CUR);
        }
      }
    });

    document.body.appendChild(wrap);
    document.getElementById("ll-q7-close").onclick = function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); };
    document.getElementById("ll-q7-lucie").onclick = function () { moQuaHangNgay("lucie"); };
    document.getElementById("ll-q7-lucas").onclick = function () { moQuaHangNgay("lucas"); };
  }

  // ==================== DẢI LINH VẬT & QUÀ 7 NGÀY ĐẸP MẮT NGAY TRANG CHỦ ====================
  function capNhatDaiTrangChu() {
    var laTrangChu = (location.pathname === "/" || /\/index\.html$/i.test(location.pathname)) && location.pathname.indexOf("/games/") === -1;
    if (!laTrangChu) return;
    var header = document.querySelector("header");
    if (!header || !header.parentNode) return;

    var lvL = thongTinBuff("lucie");
    var lvM = thongTinBuff("lucas");
    var quaL = soQuaChoNhan("lucie");
    var quaM = soQuaChoNhan("lucas");
    var tongQua = quaL + quaM;

    var box = document.getElementById("ll-dai-linh-vat");
    if (!box) {
      box = document.createElement("section");
      box.id = "ll-dai-linh-vat";
      box.setAttribute("data-giu-icon", "");
      box.setAttribute("aria-label", "Linh Vật Thần Thú Đồng Hành");
      box.style.cssText = "position:relative;z-index:2;max-width:1280px;margin:10px auto 6px;padding:10px 14px;border-radius:22px;background:linear-gradient(135deg,#1e1b4b 0%,#312e81 52%,#1e3a8a 100%);border:2.5px solid #facc15;color:#fff;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;font-family:'Baloo 2',system-ui,sans-serif;";
      header.parentNode.insertBefore(box, header.nextSibling);
    }

    function theBe(be, info, mauVien) {
      var dh = (root.VuonTrung && root.VuonTrung.danhHieu) ? root.VuonTrung.danhHieu(be) : null;
      return '<button type="button" data-open-lv="' + be + '" style="display:flex;align-items:center;gap:9px;background:rgba(15,23,42,.58);border:2px solid ' + mauVien + ';border-radius:16px;padding:6px 11px 6px 7px;color:#fff;cursor:pointer;text-align:left;font-family:inherit;">' +
        veHtml(info.lv, info.cap, 52) +
        '<div>' +
          '<div style="font-size:14.5px;font-weight:900;color:#fde047;line-height:1.15;">' + (be === "lucie" ? "Lucie" : "Lucas") + ' · ' + info.lv.ten + (dh ? ' <span style="font-size:11px;color:' + dh.mau + ';">' + dh.icon + ' ' + dh.ten + '</span>' : '') + '</div>' +
          '<div style="font-size:12px;color:#bae6fd;font-weight:700;line-height:1.2;">Lv.' + info.cap + ' · ' + info.moTaNgan + '</div>' +
        '</div>' +
      '</button>';
    }

    box.innerHTML =
      '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;flex:1;min-width:260px;">' +
        theBe("lucie", lvL, "#f472b6") +
        theBe("lucas", lvM, "#38bdf8") +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
        '<button type="button" id="ll-home-lv-btn" style="border:0;border-radius:14px;padding:9px 14px;background:linear-gradient(135deg,#fde047,#f59e0b);color:#1e1b4b;font:900 14px/1.1 inherit;cursor:pointer;box-shadow:0 3px 0 #b45309;">🐉 8 Linh Vật</button>' +
        '<button type="button" id="ll-home-q7-btn" style="border:0;border-radius:14px;padding:9px 14px;background:linear-gradient(135deg,#ec4899,#e11d48);color:#fff;font:900 14px/1.1 inherit;cursor:pointer;box-shadow:0 3px 0 #9f1239;">🎁 Quà 7 Ngày &amp; Nhiệm Vụ' +
          (tongQua > 0 ? ' <span style="background:#fde047;color:#1e1b4b;border-radius:999px;padding:1px 7px;margin-left:4px;font-size:12px;">+' + tongQua + '</span>' : '') +
        '</button>' +
      '</div>';

    var btns = box.querySelectorAll("[data-open-lv]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].onclick = function () { moThanhDien(this.getAttribute("data-open-lv")); };
    }
    var bLv = document.getElementById("ll-home-lv-btn");
    if (bLv) bLv.onclick = function () { moThanhDien(BE_CUR); };
    var bQ7 = document.getElementById("ll-home-q7-btn");
    if (bQ7) bQ7.onclick = function () { moQuaHangNgay(quaL > 0 ? "lucie" : (quaM > 0 ? "lucas" : BE_CUR)); };
    if (root.VuonTrung && typeof root.VuonTrung.capNhatNutTrangChu === "function") {
      root.VuonTrung.capNhatNutTrangChu();
    }
    if (root.VuongQuoc && typeof root.VuongQuoc.capNhatNutTrangChu === "function") {
      root.VuongQuoc.capNhatNutTrangChu();
    }
    if (root.KhungKyLuc && typeof root.KhungKyLuc.capNhatNutTrangChu === "function") {
      root.KhungKyLuc.capNhatNutTrangChu();
    }
  }

  // ==================== HUY HIỆU LINH VẬT GỌN GÀNG TRONG CÁC GAME KHÁC ====================
  function ganTheTrongGame(be) {
    if (location.pathname.indexOf("/games/") < 0) return;
    if (/\/games\/(boss-cuoi-tuan|phat-den|phat-qua|nong-trai)\//.test(location.pathname)) return; // Da ve truc tiep tren Canvas!
    var b = be === "lucas" ? "lucas" : (be === "lucie" ? "lucie" : BE_CUR);
    var info = thongTinBuff(b);
    var el = document.getElementById("ll-lv-badge-game");
    if (!el) {
      el = document.createElement("div");
      el.id = "ll-lv-badge-game";
      el.setAttribute("data-giu-icon", "");
      el.style.cssText = "position:fixed;right:12px;bottom:68px;z-index:9950;display:flex;align-items:center;gap:7px;background:rgba(15,23,42,.86);color:#fff;padding:5px 11px 5px 6px;border-radius:999px;border:2px solid #fde047;pointer-events:none;font:800 12px/1.15 'Baloo 2',system-ui,sans-serif;";
      document.body.appendChild(el);
    }
    el.innerHTML = veHtml(info.lv, info.cap, 36) +
      '<div><div style="color:#fde047;">' + info.lv.ten + ' · Lv.' + info.cap + '</div>' +
      '<div style="font-size:10.5px;color:#bae6fd;">' + info.moTaNgan + '</div></div>';
  }

  root.LinhVat = {
    DANH_SACH: LINH_VAT,
    thongTinBuff: thongTinBuff,
    resetTran: resetTran,
    dungKhien: dungKhien,
    dungGoiY: dungGoiY,
    khiTraLoi: khiTraLoi,
    veHtml: veHtml,
    veTrongGame: veTrongGame,
    moThanhDien: moThanhDien,
    moQuaHangNgay: moQuaHangNgay,
    soQuaChoNhan: soQuaChoNhan,
    capNhatDaiTrangChu: capNhatDaiTrangChu,
    ganTheTrongGame: ganTheTrongGame
  };

  function boot() {
    capNhatDaiTrangChu();
    setTimeout(capNhatDaiTrangChu, 700);
    if (location.pathname.indexOf("/games/") >= 0) {
      setTimeout(function () { ganTheTrongGame(BE_CUR); }, 900);
    }
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  window.addEventListener("dongbo", capNhatDaiTrangChu);
})(window);
