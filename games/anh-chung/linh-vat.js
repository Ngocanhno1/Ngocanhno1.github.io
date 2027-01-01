/* HỆ THỐNG 12 LINH VẬT THẦN THÚ ĐỒNG HÀNH SONG HÀNH CÔNG/THỦ + TIẾN HÓA 10 CẤP + ĐIỂM DANH 7 NGÀY + NHIỆM VỤ SĂN RƯƠNG (31/12/2026)
   - Tương thích 100% Smart TV LG (webOS 5 / Chrome 68 / ES5 thuần, 0 optional chaining, 0 inset, 0 backdrop-filter, 0 shadowBlur).
   - 12 Linh Vật Huyền Thoại (8 Thần Thú 3D Pixar + 4 Thần Thú Thế Hệ Mới: Bạch Hổ Kim Cương, Kỳ Lân Ánh Sáng, Phượng Hoàng Hoàng Kim, Rồng Thời Không).
   - Tiến hóa 10 CẤP (Sơ Sinh -> Chí Tôn Bất Diệt) tăng cực mạnh Công, Thủ, Chí Mạng, Xu, Khiên, Hồi Tim & Phản Đòn!
   - Trang bị SONG HÀNH 2 Thần Thú cùng lúc (1 Thú Công + 1 Thú Thủ) bay lượn 3D với vòng phép kép, ngọc quỹ đạo 3D & hào quang cầu vồng! */
(function (root) {
  if (root.LinhVat) return;

  var LINH_VAT = [
    {
      id: "rong_lua", ten: "Rồng Lửa Lạc Việt", vaiTro: "cong", he: "Hỏa Long · Công", img: "/img/linh-vat/rong-lua.jpg",
      gia: 0, mau1: "#fb923c", mau2: "#dc2626", mau3: "#fde047", quang: "251,146,60",
      dmgPct: 25, defPct: 8, critPct: 8, xuPct: 10, khien: 0, goiY: false, chamLuc: 0.05, thuongChuoi: 0, x2Exp: false, hoiTim: 0, phanDon: 10,
      kyNangTen: "Hỏa Long Chưởng",
      moTa: "Tăng mạnh Công (+25%→+140%), +8% Chí mạng & phun cầu lửa phản đòn 10%!",
      cau: ["Gầm lửa tiến lên nào!", "Đòn đánh hôm nay cực mạnh!", "Hỏa Long luôn bên cạnh bé!"]
    },
    {
      id: "phuong_hoang", ten: "Phượng Hoàng Băng Lam", vaiTro: "thu", he: "Băng Lam · Thủ", img: "/img/linh-vat/phuong-hoang.jpg",
      gia: 60, mau1: "#67e8f9", mau2: "#0284c7", mau3: "#e0f2fe", quang: "56,189,248",
      dmgPct: 16, defPct: 22, critPct: 5, xuPct: 15, khien: 1, goiY: false, chamLuc: 0.08, thuongChuoi: 0, x2Exp: false, hoiTim: 5, phanDon: 8,
      kyNangTen: "Khiên Băng Hộ Mệnh",
      moTa: "Tăng Thủ (+22%→+66%), Khiên Băng đỡ đòn Boss & mỗi 5 câu đúng hồi +1 Tim!",
      cau: ["Khiên Băng bảo vệ bé nè!", "Đừng lo, cứ tự tin nhé!", "Vỗ cánh bay thật cao nào!"]
    },
    {
      id: "ky_lan", ten: "Kỳ Lân Kim Cương", vaiTro: "cong", he: "Kim Cương · Tài Lộc", img: "/img/linh-vat/ky-lan.jpg",
      gia: 90, mau1: "#f5d0fe", mau2: "#a855f7", mau3: "#38bdf8", quang: "232,121,249",
      dmgPct: 18, defPct: 12, critPct: 8, xuPct: 35, khien: 0, goiY: false, chamLuc: 0.06, thuongChuoi: 3, x2Exp: false, hoiTim: 0, phanDon: 0,
      kyNangTen: "Mưa Xu Kim Cương",
      moTa: "Cộng vọt +35%→+135% Xu thưởng & cứ 3 câu đúng tặng nóng thêm Xu CIECAS!",
      cau: ["Lấp lánh mưa xu CIECAS!", "Trả lời đúng 3 câu nhận xu nóng!", "Phép màu kim cương chiếu sáng!"]
    },
    {
      id: "rua_than", ten: "Rùa Thần Hồ Gươm", vaiTro: "thu", he: "Ngọc Bích · Siêu Thủ", img: "/img/linh-vat/rua-than.jpg",
      gia: 120, mau1: "#6ee7b7", mau2: "#059669", mau3: "#facc15", quang: "52,211,153",
      dmgPct: 20, defPct: 30, critPct: 5, xuPct: 20, khien: 2, goiY: false, chamLuc: 0.22, thuongChuoi: 0, x2Exp: false, hoiTim: 0, phanDon: 18,
      kyNangTen: "Giáp Ngọc Bình Tĩnh",
      moTa: "Giảm mạnh sát thương Boss (+30% Thủ), 2 Khiên Ngọc, Phản đòn 18% & làm chậm thanh lực!",
      cau: ["Bình tĩnh là thắng chắc!", "Nhắm thật chuẩn nhé bé yêu!", "Rùa Thần giữ nhịp cho bé!"]
    },
    {
      id: "meo_than_tai", ten: "Mèo Thần Tài Ngân Hà", vaiTro: "cong", he: "Ngân Hà · May Mắn", img: "/img/linh-vat/meo-than-tai.jpg",
      gia: 150, mau1: "#e9d5ff", mau2: "#7c3aed", mau3: "#fde047", quang: "167,139,250",
      dmgPct: 20, defPct: 12, critPct: 12, xuPct: 30, khien: 0, goiY: false, chamLuc: 0.08, thuongChuoi: 4, x2Exp: false, hoiTim: 0, phanDon: 0,
      kyNangTen: "Rương Sao May Mắn",
      moTa: "Mỗi 4 câu đúng nổ Rương Ngân Hà (+4→+10 Xu bất ngờ) & +12% Chí mạng!",
      cau: ["Meo meo! Sắp nổ Rương Xu rồi!", "May mắn ngập tràn hôm nay!", "Cố thêm chút nữa mở rương nha!"]
    },
    {
      id: "dai_bang_set", ten: "Đại Bàng Sấm Sét", vaiTro: "cong", he: "Lôi Điện · Sát Thủ", img: "/img/linh-vat/dai-bang-set.jpg",
      gia: 190, mau1: "#93c5fd", mau2: "#1d4ed8", mau3: "#fde047", quang: "250,204,21",
      dmgPct: 34, defPct: 10, critPct: 16, xuPct: 20, khien: 0, goiY: true, chamLuc: 0.10, thuongChuoi: 0, x2Exp: false, hoiTim: 0, phanDon: 14,
      kyNangTen: "Mắt Thần Gợi Ý 50/50",
      moTa: "Phóng sét gạch bỏ 2 đáp án sai (hồi 2 câu), +34% Công & +16% Chí mạng sấm sét!",
      cau: ["Mắt Thần soi đáp án cho bé!", "Sấm sét nổ tung câu hỏi khó!", "Nhanh như chớp, chuẩn như sét!"]
    },
    {
      id: "cao_chin_duoi", ten: "Cáo Chín Đuôi Ánh Trăng", vaiTro: "toan", he: "Nguyệt Quang · Toàn Năng", img: "/img/linh-vat/cao-chin-duoi.jpg",
      gia: 240, mau1: "#fbcfe8", mau2: "#be185d", mau3: "#fde68a", quang: "244,114,182",
      dmgPct: 30, defPct: 18, critPct: 14, xuPct: 35, khien: 1, goiY: true, chamLuc: 0.12, thuongChuoi: 5, x2Exp: true, hoiTim: 5, phanDon: 12,
      kyNangTen: "Hào Quang Tiến Hóa x2",
      moTa: "Nhân ĐÔI EXP tiến hóa + Khiên Ánh Trăng + Gợi Ý 50/50 + Hồi Tim mỗi 5 câu!",
      cau: ["Ánh trăng nhân đôi sức mạnh!", "Lên cấp siêu tốc cùng Cáo Nhỏ!", "Bé học siêu giỏi luôn đó!"]
    },
    {
      id: "bach_ho", ten: "Bạch Hổ Kim Cương", vaiTro: "cong", he: "Bạch Kim · Phá Giáp", img: "",
      gia: 260, mau1: "#e2e8f0", mau2: "#475569", mau3: "#38bdf8", quang: "148,163,184",
      dmgPct: 42, defPct: 16, critPct: 26, xuPct: 25, khien: 1, goiY: false, chamLuc: 0.10, thuongChuoi: 0, x2Exp: false, hoiTim: 0, phanDon: 24,
      kyNangTen: "Bạch Hổ Xé Giáp",
      moTa: "THẦN THÚ MỚI: +42%→+157% Công, +26% Chí Mạng X2, xuyên giáp Boss & Phản đòn 24%!",
      cau: ["Gầm vang Bạch Hổ Kim Cương!", "Phá tan hộ thuẫn Boss nào!", "Chí mạng bùng nổ rồi bé ơi!"]
    },
    {
      id: "ky_lan_as", ten: "Kỳ Lân Ánh Sáng", vaiTro: "thu", he: "Thánh Quang · Hồi Tim", img: "",
      gia: 280, mau1: "#fef08a", mau2: "#ca8a04", mau3: "#ffffff", quang: "253,224,71",
      dmgPct: 24, defPct: 36, critPct: 10, xuPct: 30, khien: 2, goiY: false, chamLuc: 0.20, thuongChuoi: 4, x2Exp: false, hoiTim: 3, phanDon: 20,
      kyNangTen: "Thánh Quang Hồi Phục",
      moTa: "THẦN THÚ MỚI: Siêu Thủ +36%, 2 Khiên Thánh Quang & cứ 3 câu đúng TỰ HỒI +1 TIM!",
      cau: ["Ánh sáng chữa lành cho bé!", "Không sợ Boss mạnh đâu nhé!", "Thánh Quang luôn che chở bé!"]
    },
    {
      id: "rong_vu_tru", ten: "Rồng Kỳ Lân Vũ Trụ", vaiTro: "toan", he: "Thần Thú Chí Tôn", img: "/img/linh-vat/rong-vu-tru.jpg",
      gia: 320, moBangHc: 10, mau1: "#c4b5fd", mau2: "#4f46e5", mau3: "#fde047", quang: "129,140,248",
      dmgPct: 45, defPct: 28, critPct: 18, xuPct: 45, khien: 2, goiY: true, chamLuc: 0.25, thuongChuoi: 3, x2Exp: true, hoiTim: 4, phanDon: 22,
      kyNangTen: "Hợp Nhất Ngũ Hành",
      moTa: "Toàn năng cực khủng: +45% Công, +28% Thủ, 2 Khiên, 50/50 & Mưa Xu! (Miễn phí khi đạt 10 HC)",
      cau: ["Sức mạnh Vũ Trụ thức tỉnh!", "Lucie & Lucas vô địch thiên hà!", "Không Boss nào cản nổi chúng ta!"]
    },
    {
      id: "phuong_hoang_hk", ten: "Phượng Hoàng Hoàng Kim", vaiTro: "cong", he: "Thái Dương · Bất Tử", img: "",
      gia: 360, mau1: "#fde047", mau2: "#ea580c", mau3: "#fef9c3", quang: "250,204,21",
      dmgPct: 52, defPct: 26, critPct: 24, xuPct: 42, khien: 2, goiY: true, chamLuc: 0.16, thuongChuoi: 4, x2Exp: true, hoiTim: 4, phanDon: 35,
      kyNangTen: "Niết Bàn Phản Kích",
      moTa: "THẦN THÚ MỚI: Phản đòn 35% sát thương ngược Boss, +52% Công, Hồi Tim & Nhân đôi EXP!",
      cau: ["Lửa Hoàng Kim thiêu rụi Boss!", "Cánh Phượng Hoàng tỏa sáng rực rỡ!", "Phản kích cực gắt nào bé ơi!"]
    },
    {
      id: "rong_thoi_khong", ten: "Rồng Thời Không Hỗn Nguyên", vaiTro: "toan", he: "TỐI THƯỢNG · 12 THẦN THÚ", img: "",
      gia: 460, moBangHc: 16, mau1: "#67e8f9", mau2: "#6d28d9", mau3: "#fde047", quang: "168,85,247",
      dmgPct: 62, defPct: 42, critPct: 30, xuPct: 55, khien: 3, goiY: true, chamLuc: 0.35, thuongChuoi: 3, x2Exp: true, hoiTim: 3, phanDon: 40,
      kyNangTen: "Ngưng Đọng Thời Không",
      moTa: "ĐỈNH CAO 12 THẦN THÚ: +62%→+177% Công, +42% Thủ, 3 Khiên, Làm chậm 35%, Phản đòn 40% & Hồi Tim! (Miễn phí khi đạt 16 HC)",
      cau: ["Thời gian ngưng đọng trước sức mạnh bé!", "Hỗn Nguyên Long Vương xuất trận!", "Đại Ma Vương cũng phải chịu thua!"]
    }
  ];

  // 10 Cấp Tiến Hóa Thần Thú (Sơ Sinh -> Chí Tôn Bất Diệt)
  var MOC_EXP = [0, 60, 160, 320, 550, 850, 1250, 1750, 2400, 3200];
  var TEN_CAP = [
    "Cấp 1 · Sơ Sinh",
    "Cấp 2 · Chiến Binh",
    "Cấp 3 · Hộ Vệ",
    "Cấp 4 · Thần Thú",
    "Cấp 5 · Chí Tôn",
    "Cấp 6 · Thánh Linh",
    "Cấp 7 · Huyền Thoại",
    "Cấp 8 · Thiên Thần",
    "Cấp 9 · Thần Vương",
    "Cấp 10 · CHÍ TÔN BẤT DIỆT"
  ];
  var BONUS_DMG = [0, 8, 16, 26, 38, 50, 64, 80, 96, 115];
  var BONUS_DEF = [0, 4, 8, 12, 16, 20, 25, 30, 36, 44];
  var BONUS_XU  = [0, 8, 16, 24, 34, 44, 56, 68, 82, 100];

  var QUA_7_NGAY = [
    { ngay: 1, xu: 12, exp: 25, ten: "Túi Xu Khởi Hành", icon: "🪙" },
    { ngay: 2, xu: 18, exp: 35, ten: "Bánh Ngọt Năng Lượng", icon: "🧁" },
    { ngay: 3, xu: 25, exp: 90, ten: "Ngọc Tiến Hóa Sáng", icon: "🔮" },
    { ngay: 4, xu: 30, exp: 65, ten: "Hộp Quà Cầu Vồng", icon: "🎁" },
    { ngay: 5, xu: 42, exp: 120, ten: "Rương Pha Lê Lấp Lánh", icon: "💎" },
    { ngay: 6, xu: 55, exp: 150, ten: "Vương Miện Siêu Sao", icon: "👑" },
    { ngay: 7, xu: 100, exp: 320, ten: "RƯƠNG THẦN THOẠI", icon: "🏆" }
  ];

  var NHIEM_VU_NGAY = [
    { id: "nv3", ten: "Khởi động siêu tốc", moTa: "Trả lời đúng 3 câu hôm nay", muc: 3, loai: "dung", xu: 10, exp: 35, icon: "🎯" },
    { id: "nv10", ten: "Chiến binh chăm chỉ", moTa: "Trả lời đúng 10 câu hôm nay", muc: 10, loai: "dung", xu: 18, exp: 70, icon: "🔥" },
    { id: "nv20", ten: "Siêu sao học giỏi", moTa: "Trả lời đúng 20 câu hôm nay", muc: 20, loai: "dung", xu: 30, exp: 120, icon: "🌟" },
    { id: "nv2mon", ten: "Học đều 2 môn giỏi", moTa: "Đúng ít nhất 2 môn khác nhau hôm nay", muc: 2, loai: "mon", xu: 24, exp: 90, icon: "📚" }
  ];

  var BE_CUR = (localStorage.getItem("ll_be_hien_tai") || "lucie").toLowerCase();
  if (BE_CUR !== "lucas") BE_CUR = "lucie";

  var PHIEN = {
    lucie: { khienCon: -1, no: 1, demDung: 0, fusionNo: 2 },
    lucas: { khienCon: -1, no: 1, demDung: 0, fusionNo: 2 }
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

  var _lvCache = { lucie: null, lucas: null }, _lvCacheAt = { lucie: 0, lucas: 0 };
  function _xoaLvCache() { _lvCache.lucie = null; _lvCache.lucas = null; _lvCacheAt.lucie = 0; _lvCacheAt.lucas = 0; }
  if (root.addEventListener) {
    root.addEventListener("storage", _xoaLvCache);
    root.addEventListener("dongbo", _xoaLvCache);
  }

  function docState(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var now = Date.now();
    if (_lvCache[b] && now - _lvCacheAt[b] < 2500) return _lvCache[b];
    var k = "ll_linhvat_" + b;
    var def = {
      daMo: ["rong_lua"],
      dangChon: "rong_lua",
      dangChonPhu: "",
      exp: { rong_lua: 0 },
      diemDanhNgay: "",
      diemDanhBuoc: 0,
      nvNhan: {}
    };
    var o = rdJson(k, null);
    var res;
    if (!o || typeof o !== "object") {
      res = def;
    } else {
      if (!Array.isArray(o.daMo)) o.daMo = ["rong_lua"];
      if (o.daMo.indexOf("rong_lua") < 0) o.daMo.push("rong_lua");
      if (!o.exp || typeof o.exp !== "object") o.exp = { rong_lua: 0 };
      if (!o.nvNhan || typeof o.nvNhan !== "object") o.nvNhan = {};
      if (!o.dangChon) o.dangChon = "rong_lua";
      if (typeof o.dangChonPhu !== "string") o.dangChonPhu = "";
      if (o.dangChonPhu === o.dangChon) o.dangChonPhu = "";
      // Tu dong trang bi Thu Thu neu be da so huu >= 2 Linh Vat ma chua chon Thu Phu
      if (!o.dangChonPhu && o.daMo.length >= 2) {
        for (var i = 0; i < o.daMo.length; i++) {
          if (o.daMo[i] !== o.dangChon) { o.dangChonPhu = o.daMo[i]; break; }
        }
      }
      res = Object.assign(def, o);
    }
    _lvCache[b] = res;
    _lvCacheAt[b] = now;
    return res;
  }

  function luuState(be, st) {
    var b = be === "lucas" ? "lucas" : "lucie";
    _lvCache[b] = st;
    _lvCacheAt[b] = Date.now();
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
    var expNext = cap < 10 ? MOC_EXP[cap] : MOC_EXP[9];
    var bonusDmg = BONUS_DMG[cap - 1] || 0;
    var bonusDef = BONUS_DEF[cap - 1] || 0;
    var bonusXu = BONUS_XU[cap - 1] || 0;

    // Song hanh Thu Thu (slot thu 2) cong don 55% Cong/Xu + 100% Thu/Khien/HoiTim/PhanDon!
    var lvPhu = (st.dangChonPhu && st.dangChonPhu !== lv.id && st.daMo.indexOf(st.dangChonPhu) >= 0) ? timLV(st.dangChonPhu) : null;
    var capPhu = lvPhu ? tinhCapTuExp(st.exp[lvPhu.id] || 0) : 0;
    var pDmg = lvPhu ? Math.round((lvPhu.dmgPct + (BONUS_DMG[capPhu - 1] || 0)) * 0.55) : 0;
    var pDef = lvPhu ? Math.round((lvPhu.defPct + (BONUS_DEF[capPhu - 1] || 0)) * 0.85) : 0;
    var pXu  = lvPhu ? Math.round((lvPhu.xuPct + (BONUS_XU[capPhu - 1] || 0)) * 0.55) : 0;
    var pCrit = lvPhu ? Math.round((lvPhu.critPct || 0) * 0.6) : 0;

    var bonusThe = (root.VuonTrung && typeof root.VuonTrung.buffTheBai === "function") ? root.VuonTrung.buffTheBai(b) : 0;
    var dmgPct = lv.dmgPct + bonusDmg + pDmg + bonusThe;
    var defPct = Math.min(70, (lv.defPct || 8) + bonusDef + pDef);
    var critPct = Math.min(65, (lv.critPct || 6) + Math.floor((cap - 1) * 1.5) + pCrit);
    var xuPct = lv.xuPct + bonusXu + pXu + bonusThe;

    var khienMax = (lv.khien || 0) + (lv.khien > 0 && cap >= 4 ? 1 : 0) + (cap >= 8 ? 1 : 0) + (lvPhu ? ((lvPhu.khien || 0) + (capPhu >= 5 ? 1 : 0)) : 0);
    khienMax = Math.min(6, khienMax);
    var coGoiY = !!(lv.goiY || (lvPhu && lvPhu.goiY) || cap >= 7);
    var noMax = coGoiY ? 2 : 3;
    var ph = PHIEN[b];
    if (ph.khienCon < 0) ph.khienCon = khienMax;

    var chamBase = Math.max(lv.chamLuc || 0, lvPhu ? (lvPhu.chamLuc || 0) : 0);
    var chamLuc = Math.min(0.42, chamBase + (cap - 1) * 0.015);
    var hoiTim = 0;
    if (lv.hoiTim > 0) hoiTim = lv.hoiTim;
    if (lvPhu && lvPhu.hoiTim > 0) hoiTim = hoiTim > 0 ? Math.min(hoiTim, lvPhu.hoiTim) : lvPhu.hoiTim;
    if (cap >= 9 && (!hoiTim || hoiTim > 4)) hoiTim = 4;

    var phanDon = Math.min(55, (lv.phanDon || 0) + (lvPhu ? Math.round((lvPhu.phanDon || 0) * 0.7) : 0) + (cap >= 6 ? 6 : 0));
    var thuongChuoi = lv.thuongChuoi || (lvPhu ? lvPhu.thuongChuoi : 0) || 0;
    var x2Exp = !!(lv.x2Exp || (lvPhu && lvPhu.x2Exp));

    return {
      be: b, lv: lv, cap: cap, tenCap: TEN_CAP[cap - 1] || TEN_CAP[0],
      lvPhu: lvPhu, capPhu: capPhu,
      exp: exp, expPrev: expPrev, expNext: expNext,
      dmgPct: dmgPct, dmgMult: 1 + dmgPct / 100,
      defPct: defPct, defMult: Math.max(0.3, 1 - defPct / 100),
      critPct: critPct,
      xuPct: xuPct, xuMult: 1 + xuPct / 100,
      khienMax: khienMax, khienCon: ph.khienCon,
      no: ph.no, noMax: noMax, sanGoiY: ph.no >= noMax,
      goiY: coGoiY, chamLuc: chamLuc,
      thuongChuoi: thuongChuoi, x2Exp: x2Exp,
      hoiTim: hoiTim, phanDon: phanDon,
      moTaNgan: "⚔️+" + dmgPct + "% · 🛡️+" + defPct + "% · 💰+" + xuPct + "%" + (khienMax ? " · 🧊" + khienMax + " Khiên" : "") + (hoiTim ? " · 💖Hồi Tim" : "") + (coGoiY ? " · ⚡50/50" : "")
    };
  }

  function resetTran(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var info = thongTinBuff(b);
    PHIEN[b].khienCon = info.khienMax;
    if (PHIEN[b].no < (info.goiY ? 2 : 1)) PHIEN[b].no = info.goiY ? 2 : 1;
    PHIEN[b].fusionNo = Math.max(2, PHIEN[b].fusionNo || 0);
  }

  function thongTinHopThe(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var info = thongTinBuff(b);
    var ph = PHIEN[b];
    if (typeof ph.fusionNo !== "number") ph.fusionNo = 2;
    var a = info.lv, p = info.lvPhu;
    var laSong = !!p;
    var laSieu = !!(p && info.cap >= 5 && info.capPhu >= 5);
    var ten = laSong ? ("Hợp Thể " + a.ten.split(" ").slice(0, 2).join(" ") + " × " + p.ten.split(" ").slice(0, 2).join(" ")) : ("Hóa Thần " + a.ten);
    var mau1 = a.mau1, mau2 = p ? p.mau1 : "#fde047";
    var ids = a.id + "|" + (p ? p.id : "");
    if (laSong) {
      if ((ids.indexOf("rong_lua") >= 0 && ids.indexOf("phuong_hoang") >= 0) || (ids.indexOf("phuong_hoang_hk") >= 0 && ids.indexOf("phuong_hoang") >= 0)) {
        ten = "Bão Băng Hỏa Lưỡng Cực"; mau1 = "#f97316"; mau2 = "#38bdf8";
      } else if (ids.indexOf("dai_bang_set") >= 0 || ids.indexOf("bach_ho") >= 0) {
        ten = "Thiên Lôi Kim Cương Phá Thiên"; mau1 = "#facc15"; mau2 = "#38bdf8";
      } else if (ids.indexOf("rong_thoi_khong") >= 0 || ids.indexOf("rong_vu_tru") >= 0) {
        ten = "Hỗn Nguyên Vũ Trụ Hợp Nhất"; mau1 = "#a855f7"; mau2 = "#fde047";
      } else if (ids.indexOf("ky_lan_as") >= 0 || ids.indexOf("rua_than") >= 0) {
        ten = "Thánh Quang Ngọc Bích Trấn Thiên"; mau1 = "#fde047"; mau2 = "#34d399";
      }
    }
    var mult = laSieu ? 4.8 : (laSong ? 3.5 : 2.5);
    return {
      ten: ten, mau1: mau1, mau2: mau2, laSong: laSong, laSieu: laSieu, mult: mult,
      no: ph.fusionNo, noCan: 3, sanSang: ph.fusionNo >= 3
    };
  }

  function dungHopThe(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var ht = thongTinHopThe(b);
    if (!ht.sanSang) return { ok: false, thieu: ht.noCan - ht.no };
    PHIEN[b].fusionNo = 0;
    PHIEN[b].khienCon = Math.min(6, (PHIEN[b].khienCon || 0) + 1);
    try {
      if (root.HoiDap && root.HoiDap.tieng) root.HoiDap.tieng("len-cap");
      if (root.HoiDap && root.HoiDap.noi) {
        root.HoiDap.noi((b === "lucas" ? "Em Tường Minh" : "Chị Tường San") + " kích hoạt Hợp Thể Song Thần Thú!");
      }
    } catch (e) {}
    return { ok: true, ten: ht.ten, mau1: ht.mau1, mau2: ht.mau2, mult: ht.mult, laSong: ht.laSong, laSieu: ht.laSieu };
  }

  function veHopThe3D(ctx, fx, W, H) {
    if (!ctx || !fx || fx.t <= 0) return;
    var p = 1 - Math.max(0, fx.t / (fx.maxT || 1.6));
    var dir = fx.dir === -1 ? -1 : 1;
    var x0 = dir === 1 ? W * 0.2 : W * 0.8;
    var x1 = dir === 1 ? W * 0.78 : W * 0.22;
    var yc = H * 0.48;
    ctx.save();
    // Nền vũ trụ lóe sáng lưỡng cực
    ctx.fillStyle = "rgba(15,23,42," + ((1 - p) * 0.48) + ")";
    ctx.fillRect(0, 0, W, H);
    // 2 dòng năng lượng xoắn ốc kép 3D quấn lấy nhau lao sang mục tiêu!
    var steps = root.CHE_DO_TV ? 18 : 30;
    var reach = Math.min(1, p * 1.45);
    for (var s = 0; s < 2; s++) {
      ctx.strokeStyle = s === 0 ? (fx.mau1 || "#f97316") : (fx.mau2 || "#38bdf8");
      ctx.lineWidth = s === 0 ? 16 : 12;
      ctx.lineCap = "round";
      ctx.beginPath();
      for (var i = 0; i <= steps; i++) {
        var u = (i / steps) * reach;
        var px = x0 + (x1 - x0) * u;
        var amp = Math.sin(u * Math.PI) * 54;
        var py = yc + Math.sin(u * 14 + p * 16 + s * Math.PI) * amp;
        if (i === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
      }
      ctx.stroke();
    }
    // Lõi ánh sáng trắng ở giữa + vụ nổ sao băng cầu vồng khi chạm đích
    var curX = x0 + (x1 - x0) * reach;
    if (root.DoHoa && root.DoHoa.veQuang) root.DoHoa.veQuang(ctx, curX, yc, 120 + p * 90, "253,224,71", Math.max(0.2, 1 - p * 0.6));
    if (p > 0.45) {
      var ep = (p - 0.45) / 0.55;
      ctx.strokeStyle = "#fde047"; ctx.lineWidth = Math.max(2, 14 * (1 - ep));
      ctx.beginPath(); ctx.arc(x1, yc, 30 + ep * 210, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = fx.mau1 || "#ec4899"; ctx.lineWidth = Math.max(2, 10 * (1 - ep));
      ctx.beginPath(); ctx.arc(x1, yc, 18 + ep * 155, 0, Math.PI * 2); ctx.stroke();
    }
    ctx.restore();
  }

  function dungKhien(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var info = thongTinBuff(b);
    if (PHIEN[b].khienCon > 0) {
      PHIEN[b].khienCon--;
      return { ok: true, ten: info.lvPhu ? info.lvPhu.ten : info.lv.ten, con: PHIEN[b].khienCon, phanDon: info.phanDon };
    }
    return { ok: false, con: 0, phanDon: 0 };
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
    var kq = {
      lenCap: false, capMoi: infoTruoc.cap,
      lenCapPhu: false, capMoiPhu: infoTruoc.capPhu, lvPhu: infoTruoc.lvPhu,
      xuThuong: 0, khienCuu: false, hoiTim: false, expCong: 0, lv: lv
    };

    if (dung) {
      var expAdd = infoTruoc.x2Exp ? 22 : 12;
      st.exp[lv.id] = (st.exp[lv.id] || 0) + expAdd;
      kq.expCong = expAdd;
      var capSau = tinhCapTuExp(st.exp[lv.id]);
      if (capSau > infoTruoc.cap) {
        kq.lenCap = true;
        kq.capMoi = capSau;
        doiXu(b, capSau * 8, "Linh Vật " + lv.ten + " tiến hóa Cấp " + capSau);
        kq.xuThuong += capSau * 8;
      }
      // Thu Thu (slot 2) cung duoc tang 70% EXP song hanh!
      if (infoTruoc.lvPhu) {
        var pid = infoTruoc.lvPhu.id;
        st.exp[pid] = (st.exp[pid] || 0) + Math.round(expAdd * 0.7);
        var capPhuSau = tinhCapTuExp(st.exp[pid]);
        if (capPhuSau > infoTruoc.capPhu) {
          kq.lenCapPhu = true;
          kq.capMoiPhu = capPhuSau;
          doiXu(b, capPhuSau * 5, "Thú Thủ " + infoTruoc.lvPhu.ten + " tiến hóa Cấp " + capPhuSau);
          kq.xuThuong += capPhuSau * 5;
        }
      }
      luuState(b, st);
      ph.no = Math.min(infoTruoc.noMax, ph.no + 1);
      ph.fusionNo = Math.min(4, (ph.fusionNo || 0) + 1);
      ph.demDung++;

      if (infoTruoc.hoiTim > 0 && ph.demDung % infoTruoc.hoiTim === 0) {
        kq.hoiTim = true;
        if (ph.khienCon < infoTruoc.khienMax) ph.khienCon++;
      }
      if (infoTruoc.thuongChuoi > 0 && ph.demDung % infoTruoc.thuongChuoi === 0) {
        var bonus = (lv.id === "meo_than_tai" || (infoTruoc.lvPhu && infoTruoc.lvPhu.id === "meo_than_tai"))
          ? (4 + Math.floor(Math.random() * 8))
          : (2 + Math.floor(capSau * 0.7));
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

  // ==================== ĐỒ HỌA ULTRA-HD SVG CHO TẤT CẢ 12 THẦN THÚ ====================
  function veSvgDuPhong(lv, cap, size) {
    var w = size || 84;
    var uid = "lv_" + lv.id + "_" + w + "_" + Math.floor(Math.random() * 999);
    var aura = cap >= 8
      ? '<circle cx="60" cy="62" r="57" fill="none" stroke="#fde047" stroke-width="4" stroke-dasharray="10 4"/><circle cx="60" cy="62" r="51" fill="none" stroke="#38bdf8" stroke-width="3" stroke-dasharray="6 4"/><circle cx="60" cy="62" r="46" fill="none" stroke="#f472b6" stroke-width="2" opacity="0.9"/>'
      : (cap >= 5
        ? '<circle cx="60" cy="62" r="56" fill="none" stroke="#fde047" stroke-width="3.5" stroke-dasharray="8 4"/><circle cx="60" cy="62" r="50" fill="none" stroke="' + lv.mau1 + '" stroke-width="2.5" stroke-dasharray="5 5"/>'
        : (cap >= 2 ? '<circle cx="60" cy="62" r="53" fill="none" stroke="' + lv.mau3 + '" stroke-width="2.8" stroke-dasharray="6 5" opacity="0.9"/>' : ''));
    var vuongMien = cap >= 3
      ? '<polygon points="43,23 49,8 60,17 71,8 77,23" fill="#fde047" stroke="#b45309" stroke-width="2"/><circle cx="60" cy="10" r="3.5" fill="' + (cap >= 7 ? "#ec4899" : "#38bdf8") + '"/>'
      : '';

    var hinh = "";
    if (lv.id === "bach_ho") {
      // Bạch Hổ Kim Cương: bờm pha lê xanh, vằn hổ xanh bạc, trán chữ Vương kim cương!
      hinh =
        '<polygon points="24,42 30,12 52,32" fill="#f8fafc" stroke="#334155" stroke-width="2.8"/>' +
        '<polygon points="96,42 90,12 68,32" fill="#f8fafc" stroke="#334155" stroke-width="2.8"/>' +
        '<polygon points="31,36 35,20 46,32" fill="#7dd3fc"/><polygon points="89,36 85,20 74,32" fill="#7dd3fc"/>' +
        '<path d="M18,64 Q8,76 24,84 Q20,94 40,92 L80,92 Q100,94 96,84 Q112,76 102,64" fill="#bae6fd" stroke="#0284c7" stroke-width="2.4"/>' +
        '<circle cx="60" cy="64" r="35" fill="url(#' + uid + '_g)" stroke="#334155" stroke-width="3.5"/>' +
        '<path d="M46,36 H74 M60,32 V48 M49,42 H71" stroke="#0284c7" stroke-width="3.2" stroke-linecap="round"/>' +
        '<path d="M27,54 L39,58 M26,65 L38,66 M93,54 L81,58 M94,65 L82,66" stroke="#334155" stroke-width="3.2" stroke-linecap="round"/>' +
        '<ellipse cx="60" cy="79" rx="20" ry="13" fill="#ffffff" stroke="#cbd5e1" stroke-width="1.5"/>' +
        '<polygon points="54,71 66,71 60,78" fill="#0284c7"/>';
    } else if (lv.id === "ky_lan_as") {
      // Kỳ Lân Ánh Sáng: đôi cánh thiên thần trắng vàng, sừng pha lê tỏa tia nắng, hào quang thánh quang!
      hinh =
        '<path d="M26,64 Q0,24 10,70 Q18,90 36,78 Z" fill="#fef9c3" stroke="#eab308" stroke-width="2.5"/>' +
        '<path d="M94,64 Q120,24 110,70 Q102,90 84,78 Z" fill="#fef9c3" stroke="#eab308" stroke-width="2.5"/>' +
        '<ellipse cx="60" cy="14" rx="22" ry="5" fill="none" stroke="#fde047" stroke-width="3"/>' +
        '<polygon points="60,0 52,34 68,34" fill="#ffffff" stroke="#f59e0b" stroke-width="2.5"/>' +
        '<polygon points="32,38 40,16 52,36" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/>' +
        '<polygon points="88,38 80,16 68,36" fill="#fef08a" stroke="#ca8a04" stroke-width="2.5"/>' +
        '<circle cx="60" cy="66" r="34" fill="url(#' + uid + '_g)" stroke="#ca8a04" stroke-width="3.5"/>' +
        '<polygon points="60,36 63,43 70,44 64,48 66,55 60,51 54,55 56,48 50,44 57,43" fill="#ffffff" stroke="#f59e0b" stroke-width="1.4"/>' +
        '<ellipse cx="60" cy="81" rx="19" ry="11" fill="#ffffff" opacity="0.9"/>';
    } else if (lv.id === "phuong_hoang_hk") {
      // Phượng Hoàng Hoàng Kim: đôi cánh lửa thái dương 3 tầng + mào lông hoàng kim rực cháy!
      hinh =
        '<path d="M28,60 Q0,14 6,56 Q14,88 36,78 Z" fill="#f97316" stroke="#fde047" stroke-width="2.8"/>' +
        '<path d="M92,60 Q120,14 114,56 Q106,88 84,78 Z" fill="#f97316" stroke="#fde047" stroke-width="2.8"/>' +
        '<path d="M26,56 Q10,36 16,66 M94,56 Q110,36 104,66" stroke="#fef08a" stroke-width="3" fill="none" stroke-linecap="round"/>' +
        '<polygon points="44,34 52,6 60,26 68,6 76,34" fill="#fde047" stroke="#ea580c" stroke-width="2.2"/>' +
        '<circle cx="60" cy="64" r="33" fill="url(#' + uid + '_g)" stroke="#c2410c" stroke-width="3.5"/>' +
        '<ellipse cx="60" cy="80" rx="19" ry="12" fill="#fef08a" opacity="0.88"/>' +
        '<polygon points="51,68 69,68 60,83" fill="#f59e0b" stroke="#7c2d12" stroke-width="2.2"/>';
    } else if (lv.id === "rong_thoi_khong") {
      // Rồng Thời Không Hỗn Nguyên: vòng đồng hồ ngân hà 3D xoay quanh + cánh tinh vân + sừng pha lê kép!
      hinh =
        '<ellipse cx="60" cy="64" rx="55" ry="20" transform="rotate(-18 60 64)" fill="none" stroke="#67e8f9" stroke-width="3" stroke-dasharray="9 4"/>' +
        '<ellipse cx="60" cy="64" rx="54" ry="18" transform="rotate(18 60 64)" fill="none" stroke="#fde047" stroke-width="2.6" stroke-dasharray="6 4"/>' +
        '<path d="M22,60 Q2,20 10,74 Q18,90 34,74 Z" fill="#4c1d95" stroke="#67e8f9" stroke-width="2.4"/>' +
        '<path d="M98,60 Q118,20 110,74 Q102,90 86,74 Z" fill="#4c1d95" stroke="#67e8f9" stroke-width="2.4"/>' +
        '<polygon points="32,36 36,6 52,32" fill="#fde047" stroke="#6d28d9" stroke-width="2"/>' +
        '<polygon points="88,36 84,6 68,32" fill="#fde047" stroke="#6d28d9" stroke-width="2"/>' +
        '<polygon points="60,2 52,28 68,28" fill="#38bdf8" stroke="#fde047" stroke-width="2"/>' +
        '<ellipse cx="60" cy="64" rx="34" ry="32" fill="url(#' + uid + '_g)" stroke="#fde047" stroke-width="3.5"/>' +
        '<circle cx="60" cy="40" r="6" fill="#fde047" stroke="#6d28d9" stroke-width="2"/>' +
        '<ellipse cx="60" cy="79" rx="20" ry="13" fill="#e0f2fe" opacity="0.88"/>' +
        '<circle cx="20" cy="36" r="3" fill="#fde047"/><circle cx="100" cy="36" r="3" fill="#67e8f9"/><circle cx="94" cy="88" r="2.8" fill="#f472b6"/>';
    } else if (lv.id === "rong_lua" || lv.id === "rong_vu_tru") {
      var laVuTru = lv.id === "rong_vu_tru";
      hinh =
        '<path d="M24,62 Q2,28 10,76 Q16,88 32,74 Z" fill="' + lv.mau2 + '" stroke="' + lv.mau3 + '" stroke-width="2.2"/>' +
        '<path d="M96,62 Q118,28 110,76 Q104,88 88,74 Z" fill="' + lv.mau2 + '" stroke="' + lv.mau3 + '" stroke-width="2.2"/>' +
        '<polygon points="34,36 38,10 52,32" fill="' + lv.mau3 + '" stroke="' + lv.mau2 + '" stroke-width="2"/>' +
        '<polygon points="86,36 82,10 68,32" fill="' + lv.mau3 + '" stroke="' + lv.mau2 + '" stroke-width="2"/>' +
        (laVuTru ? '<polygon points="60,2 53,28 67,28" fill="#67e8f9" stroke="#fde047" stroke-width="2"/><ellipse cx="60" cy="68" rx="52" ry="15" transform="rotate(-14 60 68)" fill="none" stroke="#fde047" stroke-width="2.2" opacity="0.85"/>' : '<path d="M44,30 Q60,12 76,30 Q60,24 44,30 Z" fill="#fde047"/>') +
        '<ellipse cx="60" cy="64" rx="34" ry="32" fill="url(#' + uid + '_g)" stroke="' + lv.mau2 + '" stroke-width="3.5"/>' +
        '<ellipse cx="60" cy="78" rx="20" ry="14" fill="' + lv.mau3 + '" opacity="0.88"/>';
    } else if (lv.id === "phuong_hoang" || lv.id === "dai_bang_set") {
      var laSet = lv.id === "dai_bang_set";
      hinh =
        '<path d="M28,58 Q2,20 8,66 Q16,86 34,74 Z" fill="url(#' + uid + '_g)" stroke="' + lv.mau3 + '" stroke-width="2.2"/>' +
        '<path d="M92,58 Q118,20 112,66 Q104,86 86,74 Z" fill="url(#' + uid + '_g)" stroke="' + lv.mau3 + '" stroke-width="2.2"/>' +
        '<polygon points="48,32 60,6 72,32" fill="' + lv.mau3 + '" stroke="' + lv.mau2 + '" stroke-width="2"/>' +
        (laSet ? '<polyline points="16,42 26,52 18,56 28,68" fill="none" stroke="#fde047" stroke-width="2.5"/><polyline points="104,42 94,52 102,56 92,68" fill="none" stroke="#fde047" stroke-width="2.5"/>' : '<circle cx="20" cy="40" r="3" fill="#e0f2fe"/><circle cx="100" cy="40" r="3" fill="#e0f2fe"/>') +
        '<circle cx="60" cy="64" r="32" fill="url(#' + uid + '_g)" stroke="' + lv.mau2 + '" stroke-width="3.5"/>' +
        '<ellipse cx="60" cy="79" rx="18" ry="12" fill="' + (laSet ? "#fde047" : "#e0f2fe") + '" opacity="0.75"/>' +
        '<polygon points="52,68 68,68 60,81" fill="#f59e0b" stroke="#92400e" stroke-width="2"/>';
    } else if (lv.id === "ky_lan") {
      hinh =
        '<path d="M24,66 Q8,46 16,78 Q22,82 32,74 Z" fill="#fde047" stroke="#b45309" stroke-width="1.8"/>' +
        '<path d="M96,66 Q112,46 104,78 Q98,82 88,74 Z" fill="#fde047" stroke="#b45309" stroke-width="1.8"/>' +
        '<polygon points="60,2 51,34 69,34" fill="#67e8f9" stroke="#fde047" stroke-width="2.5"/>' +
        '<polygon points="32,38 40,16 52,36" fill="#fbcfe8" stroke="' + lv.mau2 + '" stroke-width="2.5"/>' +
        '<polygon points="88,38 80,16 68,36" fill="#fbcfe8" stroke="' + lv.mau2 + '" stroke-width="2.5"/>' +
        '<path d="M36,42 Q60,22 84,42" fill="none" stroke="#f472b6" stroke-width="7" stroke-linecap="round"/>' +
        '<circle cx="60" cy="66" r="34" fill="url(#' + uid + '_g)" stroke="' + lv.mau2 + '" stroke-width="3.5"/>' +
        '<ellipse cx="60" cy="80" rx="20" ry="12" fill="#fff" opacity="0.82"/>';
    } else if (lv.id === "rua_than") {
      hinh =
        '<ellipse cx="60" cy="78" rx="42" ry="26" fill="' + lv.mau2 + '" stroke="#fde047" stroke-width="3.8"/>' +
        '<polygon points="60,55 77,65 77,83 60,93 43,83 43,65" fill="#10b981" stroke="#fde047" stroke-width="2.4"/>' +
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
        '<ellipse cx="60" cy="79" rx="20" ry="12" fill="#fff" opacity="0.82"/>';
    } else {
      hinh =
        '<polygon points="28,44 36,14 54,34" fill="#fff" stroke="' + lv.mau2 + '" stroke-width="2.8"/>' +
        '<polygon points="92,44 84,14 66,34" fill="#fff" stroke="' + lv.mau2 + '" stroke-width="2.8"/>' +
        '<circle cx="60" cy="63" r="34" fill="url(#' + uid + '_g)" stroke="' + lv.mau2 + '" stroke-width="3.5"/>' +
        '<circle cx="60" cy="98" r="9" fill="#fde047" stroke="#b45309" stroke-width="2"/>';
    }

    var matY = lv.id === "rua_than" ? 49 : 60;
    var mom = (lv.id === "phuong_hoang" || lv.id === "dai_bang_set" || lv.id === "phuong_hoang_hk")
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
      '<ellipse cx="36" cy="' + (matY + 10) + '" rx="5.8" ry="3.4" fill="#fda4af" opacity="0.9"/><ellipse cx="84" cy="' + (matY + 10) + '" rx="5.8" ry="3.4" fill="#fda4af" opacity="0.9"/>' +
      mom + '</svg>';
  }

  function svgDataUrl(lv, cap) {
    return "data:image/svg+xml;charset=utf-8," + encodeURIComponent(veSvgDuPhong(lv, cap, 120));
  }

  function veHtml(lv, cap, size) {
    var w = size || 78;
    var fb = svgDataUrl(lv, cap);
    var src = lv.img ? lv.img : fb;
    var badge = cap <= 5 ? "★★★★★".slice(0, cap) : ("Lv." + cap + " ★");
    var vien = cap >= 8 ? "#38bdf8" : (cap >= 4 ? "#fde047" : "#ffffff");
    return '<div style="position:relative;display:inline-flex;align-items:center;justify-content:center;width:' + w + 'px;height:' + w + 'px;border-radius:50%;background:radial-gradient(circle at 32% 28%,#ffffff 0%,' + lv.mau1 + ' 42%,' + lv.mau2 + ' 100%);border:3px solid ' + vien + ';box-shadow:0 4px 0 rgba(0,0,0,.32);flex:none;overflow:visible;">' +
      '<img src="' + src + '" alt="' + lv.ten + '" onerror="this.onerror=null;this.src=\'' + fb + '\';" style="width:92%;height:92%;border-radius:50%;object-fit:cover;background:#fff;display:block;">' +
      '<span style="position:absolute;bottom:-6px;left:50%;transform:translateX(-50%);background:' + (cap >= 8 ? "linear-gradient(90deg,#7c3aed,#ec4899)" : "#0f172a") + ';color:#fde047;border:1.5px solid #fde047;border-radius:999px;padding:0 5px;font-size:' + Math.max(9, Math.round(w * 0.14)) + 'px;font-weight:900;line-height:1.25;white-space:nowrap;">' + badge + '</span>' +
    '</div>';
  }

  // ==================== VẼ 1 THẦN THÚ BAY 3D SIÊU ĐẸP (VÒNG PHÉP KÉP + NGỌC QUỸ ĐẠO 3D + CÁNH NĂNG LƯỢNG) ====================
  function veMotLinhVat(ctx, lv, cap, x, y, co, t, attackT, khienCon, tagText, laPhu) {
    var spd = laPhu ? 1.85 : 2.15;
    var pha = laPhu ? 2.4 : 0;
    var orbX = Math.sin(t * spd + pha) * (co * (laPhu ? 0.34 : 0.44));
    var orbY = Math.sin(t * spd * 2 + pha) * (co * 0.2);
    var orbZ = Math.cos(t * spd + pha);
    var vx = Math.cos(t * spd + pha);
    var zScale = 0.86 + (orbZ + 1) * 0.13;

    var atkArcX = (!laPhu && attackT > 0) ? Math.sin(attackT * Math.PI) * (co * 0.9) : 0;
    var atkArcY = (!laPhu && attackT > 0) ? -Math.sin(attackT * Math.PI * 1.1) * (co * 0.38) : 0;
    var atkSc = (!laPhu && attackT > 0) ? (1 + Math.sin(attackT * Math.PI) * 0.28) : 1;
    var px = x + orbX + atkArcX;
    var py = y + orbY + atkArcY;
    var scFinal = zScale * atkSc;

    var sp = null;
    if (lv.img && root.DoHoa && root.DoHoa.taiSprite) {
      var spKey = "lv_sp_" + lv.id;
      root.DoHoa.taiSprite(spKey, lv.img, null, root.CHE_DO_TV ? 160 : 220);
      sp = root.DoHoa.sanSang(spKey);
    }

    // 1. Dải sao chổi uốn lượn 3D (7 điểm phát sáng mềm mượt, 0 shadowBlur!)
    ctx.save();
    var nodes = root.CHE_DO_TV ? 4 : 7;
    for (var tr = nodes; tr >= 1; tr--) {
      var tt = t - tr * 0.085;
      var tx = x + Math.sin(tt * spd + pha) * (co * (laPhu ? 0.34 : 0.44)) + atkArcX * (1 - tr * 0.12);
      var ty = y + Math.sin(tt * spd * 2 + pha) * (co * 0.2) + atkArcY * (1 - tr * 0.12);
      var tz = 0.86 + (Math.cos(tt * spd + pha) + 1) * 0.13;
      ctx.globalAlpha = (nodes + 1 - tr) * (laPhu ? 0.055 : 0.075);
      ctx.fillStyle = tr % 2 ? lv.mau3 : lv.mau1;
      ctx.beginPath();
      ctx.arc(tx, ty, co * (0.28 - tr * 0.03) * tz, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();

    // 2. Bóng đổ 3D dưới mặt đất
    ctx.save();
    var shW = co * 0.44 * zScale;
    ctx.fillStyle = "rgba(15,23,42," + (0.2 + (orbZ + 1) * 0.06).toFixed(2) + ")";
    ctx.beginPath();
    ctx.ellipse(px, y + co * 0.68, Math.max(8, shW), Math.max(3, shW * 0.26), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.restore();

    ctx.save();
    ctx.translate(px, py);

    // 3. Quầng sáng nguyên tố pre-baked + Hào quang cầu vồng cấp 8-10!
    if (root.DoHoa && root.DoHoa.veQuang) {
      root.DoHoa.veQuang(ctx, 0, 0, co * scFinal * (attackT > 0 ? 1.28 : (cap >= 7 ? 1.02 : 0.84)), lv.quang, attackT > 0 ? 0.9 : 0.6);
      if (cap >= 8) {
        var rb = ["250,204,21", "56,189,248", "244,114,182"][Math.floor(t * 2) % 3];
        root.DoHoa.veQuang(ctx, 0, 0, co * scFinal * 1.18, rb, 0.34);
      }
    }

    // 4. Vòng phép phối cảnh 3D xoay kép (cấp 2: 1 vòng, cấp 5+: 2 vòng ngược chiều, cấp 8+: vòng cầu vồng!)
    if (cap >= 2 || laPhu) {
      ctx.save();
      ctx.rotate(vx * 0.22);
      ctx.strokeStyle = laPhu ? "#38bdf8" : (cap >= 8 ? "#fde047" : lv.mau3);
      ctx.lineWidth = cap >= 6 ? 2.8 : 2.2;
      ctx.beginPath();
      ctx.ellipse(0, co * 0.14 * scFinal, co * 0.64 * scFinal, co * 0.2 * scFinal, 0, 0, Math.PI * 2);
      ctx.stroke();
      if (cap >= 5) {
        ctx.strokeStyle = lv.mau1;
        ctx.lineWidth = 2;
        ctx.setLineDash([7, 5]);
        ctx.beginPath();
        ctx.ellipse(0, -co * 0.06 * scFinal, co * 0.74 * scFinal, co * 0.24 * scFinal, -0.35 + Math.sin(t * 2) * 0.15, 0, Math.PI * 2);
        ctx.stroke();
        ctx.setLineDash([]);
      }
      ctx.restore();
    }

    // 5. Đôi cánh năng lượng vỗ nhịp 3D cho Thần Thú Cấp 6+ (hoặc 4 Thần Thú mới!)
    var coCanh = cap >= 6 || lv.id === "ky_lan_as" || lv.id === "phuong_hoang_hk" || lv.id === "rong_thoi_khong";
    if (coCanh && !sp) {
      var flap = Math.sin(t * 10 + pha) * 0.25;
      for (var ws = -1; ws <= 1; ws += 2) {
        ctx.save();
        ctx.scale(scFinal, scFinal);
        ctx.translate(ws * co * 0.3, -co * 0.04);
        ctx.rotate(ws * (0.25 + flap));
        ctx.fillStyle = lv.mau3;
        ctx.globalAlpha = 0.72;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(ws * co * 0.56, -co * 0.42, ws * co * 0.64, 0);
        ctx.quadraticCurveTo(ws * co * 0.38, co * 0.24, 0, co * 0.14);
        ctx.closePath(); ctx.fill();
        ctx.restore();
      }
    }

    // 6. Ngọc quỹ đạo 3D phía SAU thân (z < 0)
    var soNgoc = cap >= 8 ? 4 : (cap >= 5 ? 3 : (cap >= 3 ? 2 : 0));
    var ngocList = [];
    for (var ni = 0; ni < soNgoc; ni++) {
      var angN = t * 2.8 + ni * (Math.PI * 2 / Math.max(1, soNgoc));
      ngocList.push({
        ox: Math.cos(angN) * co * 0.66 * scFinal,
        oy: Math.sin(angN) * co * 0.24 * scFinal,
        oz: Math.sin(angN),
        mau: ni % 2 ? "#fde047" : lv.mau1
      });
    }
    for (var nb = 0; nb < ngocList.length; nb++) {
      if (ngocList[nb].oz < 0) {
        ctx.fillStyle = ngocList[nb].mau;
        ctx.beginPath(); ctx.arc(ngocList[nb].ox, ngocList[nb].oy, 4.2 * scFinal, 0, Math.PI * 2); ctx.fill();
      }
    }

    // 7. Thân Thần Thú phối cảnh 3D (yaw + banking!)
    ctx.save();
    var yawSquash = 0.86 + 0.14 * Math.abs(vx);
    var bankAngle = vx * 0.22 + (!laPhu && attackT > 0 ? 0.28 * Math.sin(attackT * Math.PI) : 0);
    var shearY = vx * 0.1;
    ctx.rotate(bankAngle);
    ctx.transform(scFinal * yawSquash, shearY * scFinal, 0, scFinal, 0, 0);

    if (sp) {
      ctx.drawImage(sp, -co * 0.58, -co * 0.58, co * 1.16, co * 1.16);
    } else {
      // Ve vector 3D Ultra-HD sac sao cho 4 Than Thu the he moi & du phong
      var wingFlap = Math.sin(t * 12) * (co * 0.14);
      ctx.fillStyle = lv.mau2;
      ctx.strokeStyle = "#1e1b4b";
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.ellipse(-co * 0.36, -co * 0.04 + wingFlap * 0.5, co * 0.26, co * 0.14, -0.45, 0, Math.PI * 2);
      ctx.ellipse(co * 0.36, -co * 0.04 - wingFlap * 0.5, co * 0.26, co * 0.14, 0.45, 0, Math.PI * 2);
      ctx.fill(); ctx.stroke();

      var rg = ctx.createRadialGradient(-co * 0.12, -co * 0.14, co * 0.05, 0, 0, co * 0.42);
      rg.addColorStop(0, "#ffffff");
      rg.addColorStop(0.32, lv.mau1);
      rg.addColorStop(1, lv.mau2);
      ctx.fillStyle = rg;
      ctx.beginPath(); ctx.arc(0, 0, co * 0.38, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

      // Tai / Sung dac trung theo tung Than Thu
      if (lv.id === "bach_ho") {
        ctx.fillStyle = "#f8fafc";
        ctx.beginPath(); ctx.arc(-co * 0.22, -co * 0.28, co * 0.12, 0, Math.PI * 2); ctx.arc(co * 0.22, -co * 0.28, co * 0.12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.strokeStyle = "#0284c7"; ctx.lineWidth = 2.2;
        ctx.beginPath(); ctx.moveTo(-co * 0.1, -co * 0.22); ctx.lineTo(co * 0.1, -co * 0.22); ctx.moveTo(0, -co * 0.28); ctx.lineTo(0, -co * 0.14); ctx.stroke();
      } else if (lv.id === "ky_lan_as" || lv.id === "rong_thoi_khong") {
        ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#6d28d9"; ctx.lineWidth = 1.6;
        ctx.beginPath(); ctx.moveTo(-co * 0.08, -co * 0.34); ctx.lineTo(0, -co * 0.62); ctx.lineTo(co * 0.08, -co * 0.34); ctx.closePath(); ctx.fill(); ctx.stroke();
      }
      ctx.fillStyle = "#0f172a";
      ctx.beginPath(); ctx.arc(-co * 0.12, -co * 0.04, co * 0.072, 0, Math.PI * 2); ctx.arc(co * 0.12, -co * 0.04, co * 0.072, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(-co * 0.1, -co * 0.06, co * 0.028, 0, Math.PI * 2); ctx.arc(co * 0.14, -co * 0.06, co * 0.028, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#fda4af";
      ctx.beginPath(); ctx.ellipse(-co * 0.2, co * 0.06, co * 0.06, co * 0.035, 0, 0, Math.PI * 2); ctx.ellipse(co * 0.2, co * 0.06, co * 0.06, co * 0.035, 0, 0, Math.PI * 2); ctx.fill();
      if (cap >= 2) {
        ctx.fillStyle = "#fde047"; ctx.strokeStyle = "#b45309"; ctx.lineWidth = 1.6;
        ctx.beginPath();
        ctx.moveTo(-co * 0.16, -co * 0.35); ctx.lineTo(-co * 0.1, -co * 0.52);
        ctx.lineTo(0, -co * 0.41); ctx.lineTo(co * 0.1, -co * 0.52); ctx.lineTo(co * 0.16, -co * 0.35);
        ctx.closePath(); ctx.fill(); ctx.stroke();
      }
    }
    ctx.restore();

    // 8. Ngọc quỹ đạo 3D phía TRƯỚC thân (z >= 0)
    for (var nf = 0; nf < ngocList.length; nf++) {
      if (ngocList[nf].oz >= 0) {
        ctx.fillStyle = ngocList[nf].mau;
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 1.2;
        ctx.beginPath(); ctx.arc(ngocList[nf].ox, ngocList[nf].oy, 5.4 * scFinal, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    }

    // 9. Khiên Hộ Mệnh nổi bật trên Thú Thủ (hoặc Thú Công nếu chỉ dùng 1 thú)
    if (khienCon > 0) {
      ctx.fillStyle = "#38bdf8"; ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.arc(co * 0.44 * scFinal, -co * 0.38 * scFinal, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#0f172a"; ctx.font = "900 11px 'Baloo 2',system-ui,sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(String(khienCon), co * 0.44 * scFinal, -co * 0.37 * scFinal);
    }

    // 10. Nhãn cấp gọn gàng
    if (tagText) {
      ctx.fillStyle = "rgba(15,23,42,0.82)";
      var tw = Math.max(66, co * 1.32);
      ctx.beginPath(); ctx.rect(-tw / 2, co * 0.52 * scFinal, tw, 17); ctx.fill();
      ctx.strokeStyle = laPhu ? "#38bdf8" : lv.mau3; ctx.lineWidth = 1.5; ctx.stroke();
      ctx.fillStyle = laPhu ? "#7dd3fc" : "#fde047";
      ctx.font = "800 10.5px 'Baloo 2',system-ui,sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText(tagText, 0, co * 0.52 * scFinal + 8.5);
    }
    ctx.restore();
  }

  function veTrongGame(ctx, opts) {
    if (!ctx || !opts) return;
    var info = thongTinBuff(opts.be || "lucie");
    var x = opts.x || 0, y = opts.y || 0, co = opts.co || 56, t = opts.t || 0;
    var attackT = opts.attackT || 0;

    // Vẽ Thú Thủ song hành ở cánh bảo vệ nếu bé đã mở khóa ≥ 2 Thần Thú!
    if (info.lvPhu) {
      veMotLinhVat(ctx, info.lvPhu, info.capPhu, x - co * 1.05, y + co * 0.28, co * 0.78, t, 0, info.khienCon, "🛡️Lv." + info.capPhu + " +" + info.defPct + "%", true);
    }
    // Vẽ Thú Công chủ lực bay lượn 3D phía trước!
    veMotLinhVat(ctx, info.lv, info.cap, x, y, co, t, attackT, info.lvPhu ? 0 : info.khienCon, "⚔️Lv." + info.cap + " +" + info.dmgPct + "%", false);
  }

  function phatMung() {
    try {
      if (root.NhacNen && root.NhacNen.chucMung) root.NhacNen.chucMung();
      if (root.HoiDap && root.HoiDap.tieng) root.HoiDap.tieng("thang");
      if (root.TheGioiThuCung && root.TheGioiThuCung.phaoHoa) root.TheGioiThuCung.phaoHoa();
    } catch (e) {}
  }

  // ==================== THÁNH ĐIỆN 12 THẦN THÚ (SONG HÀNH CÔNG + THỦ, 10 CẤP TIẾN HÓA) ====================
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
    var pctExp = info.cap >= 10 ? 100 : Math.min(100, Math.round(((info.exp - info.expPrev) / Math.max(1, info.expNext - info.expPrev)) * 100));

    var cards = LINH_VAT.map(function (lv) {
      var daMo = st.daMo.indexOf(lv.id) >= 0 || lv.gia === 0 || (lv.moBangHc && hcCount >= lv.moBangHc);
      if (daMo && st.daMo.indexOf(lv.id) < 0) { st.daMo.push(lv.id); luuState(BE_CUR, st); }
      var laCong = st.dangChon === lv.id;
      var laThu = st.dangChonPhu === lv.id;
      var ex = st.exp[lv.id] || 0;
      var cap = tinhCapTuExp(ex);
      var bD = BONUS_DMG[cap - 1] || 0;
      var bF = BONUS_DEF[cap - 1] || 0;
      var bX = BONUS_XU[cap - 1] || 0;

      var nut = "";
      if (daMo) {
        nut = '<div style="display:flex;gap:5px;">' +
          (laCong
            ? '<div style="flex:1;padding:6px 4px;border-radius:10px;background:#ea580c;color:#fff;font-weight:900;font-size:11.5px;">⚔️ THÚ CÔNG</div>'
            : '<button type="button" data-lv-pick="' + lv.id + '" style="flex:1;padding:6px 4px;border:0;border-radius:10px;background:linear-gradient(135deg,#f97316,#ea580c);color:#fff;font-weight:900;font-size:11.5px;cursor:pointer;">⚔️ Đặt Công</button>') +
          (laThu
            ? '<div style="flex:1;padding:6px 4px;border-radius:10px;background:#0284c7;color:#fff;font-weight:900;font-size:11.5px;">🛡️ THÚ THỦ</div>'
            : '<button type="button" data-lv-sub="' + lv.id + '" style="flex:1;padding:6px 4px;border:0;border-radius:10px;background:linear-gradient(135deg,#38bdf8,#2563eb);color:#fff;font-weight:900;font-size:11.5px;cursor:pointer;">🛡️ Đặt Thủ</button>') +
        '</div>';
      } else {
        var du = xu >= lv.gia;
        nut = '<button type="button" data-lv-buy="' + lv.id + '" style="width:100%;padding:8px;border:0;border-radius:11px;background:' + (du ? "linear-gradient(135deg,#ec4899,#db2777)" : "#475569") + ';color:#fff;font-weight:900;font-size:12.5px;cursor:pointer;">Triệu hồi · ' + lv.gia + ' xu' + (lv.moBangHc ? " (hoặc " + lv.moBangHc + " HC)" : "") + '</button>';
      }

      return '<div style="background:' + (laCong ? "linear-gradient(180deg,#3b1d2e,#1e1b4b)" : (laThu ? "linear-gradient(180deg,#0c2d48,#1e1b4b)" : "#1e293b")) + ';border:2.5px solid ' + (laCong ? "#f97316" : (laThu ? "#38bdf8" : lv.mau2)) + ';border-radius:18px;padding:10px;text-align:center;display:flex;flex-direction:column;justify-content:space-between;gap:5px;">' +
        '<div>' +
          '<div style="display:inline-block;padding:2px 9px;border-radius:999px;background:' + lv.mau2 + ';color:#fff;font-size:10.5px;font-weight:900;margin-bottom:5px;">' + lv.he + '</div>' +
          '<div>' + veHtml(lv, cap, 82) + '</div>' +
          '<div style="font-size:14.5px;font-weight:900;color:#fde047;margin-top:8px;">' + lv.ten + '</div>' +
          '<div style="font-size:11px;color:#38bdf8;font-weight:800;">' + (daMo ? TEN_CAP[cap - 1] : "Chưa triệu hồi") + '</div>' +
          '<div style="display:flex;justify-content:center;gap:4px;flex-wrap:wrap;margin:5px 0;">' +
            '<span style="background:rgba(249,115,22,.22);border:1px solid #fb923c;color:#fed7aa;border-radius:8px;padding:1px 5px;font-size:10.5px;font-weight:800;">⚔️+' + (lv.dmgPct + bD) + '%</span>' +
            '<span style="background:rgba(56,189,248,.22);border:1px solid #38bdf8;color:#bae6fd;border-radius:8px;padding:1px 5px;font-size:10.5px;font-weight:800;">🛡️+' + ((lv.defPct || 8) + bF) + '%</span>' +
            '<span style="background:rgba(234,179,8,.22);border:1px solid #facc15;color:#fef08a;border-radius:8px;padding:1px 5px;font-size:10.5px;font-weight:800;">💰+' + (lv.xuPct + bX) + '%</span>' +
            (lv.hoiTim ? '<span style="background:rgba(236,72,153,.24);border:1px solid #f472b6;color:#fbcfe8;border-radius:8px;padding:1px 5px;font-size:10.5px;font-weight:800;">💖Hồi Tim</span>' : '') +
            (lv.phanDon ? '<span style="background:rgba(168,85,247,.24);border:1px solid #c084fc;color:#e9d5ff;border-radius:8px;padding:1px 5px;font-size:10.5px;font-weight:800;">⚡Phản ' + lv.phanDon + '%</span>' : '') +
          '</div>' +
          '<div style="font-size:11px;color:#cbd5e1;line-height:1.3;">' + lv.moTa + '</div>' +
        '</div>' +
        nut +
      '</div>';
    }).join("");

    var slotThuHtml = info.lvPhu
      ? '<div style="display:flex;align-items:center;gap:10px;background:rgba(2,132,199,.22);border:2px solid #38bdf8;border-radius:16px;padding:8px 12px;">' +
          veHtml(info.lvPhu, info.capPhu, 64) +
          '<div><div style="font-size:11px;color:#7dd3fc;font-weight:900;">🛡️ THÚ THỦ SONG HÀNH</div>' +
          '<div style="font-size:15px;font-weight:900;color:#fff;">' + info.lvPhu.ten + ' · Lv.' + info.capPhu + '</div>' +
          '<div style="font-size:11px;color:#bae6fd;">Cộng dồn 100% Khiên/Hồi tim + 85% Thủ + 55% Công!</div></div>' +
        '</div>'
      : '<div style="background:rgba(30,41,59,.7);border:2px dashed #475569;border-radius:16px;padding:10px 14px;font-size:12px;color:#94a3b8;">🛡️ <b>Ô Thú Thủ song hành:</b> Triệu hồi thêm 1 Thần Thú nữa để xuất trận cùng lúc 2 Thần Thú Công + Thủ!</div>';

    var wrap = document.createElement("div");
    wrap.id = "ll-modal-linhvat";
    wrap.setAttribute("data-giu-icon", "");
    wrap.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;z-index:99998;background:rgba(10,15,34,.9);display:flex;align-items:center;justify-content:center;padding:10px;font-family:'Baloo 2',system-ui,sans-serif;";
    wrap.innerHTML =
      '<div style="background:#0f172a;color:#fff;max-width:1080px;width:100%;max-height:93vh;overflow:auto;border-radius:26px;padding:16px 18px;border:3px solid #fde047;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">' +
          '<div style="display:flex;align-items:center;gap:10px;">' +
            '<img src="/img/' + BE_CUR + '-3d.jpg" onerror="this.src=\'/img/' + BE_CUR + '.webp\'" alt="" style="width:52px;height:52px;border-radius:50%;object-fit:cover;border:3px solid ' + (BE_CUR === "lucie" ? "#f472b6" : "#38bdf8") + ';">' +
            '<div><h3 style="margin:0;color:#fde047;font-size:22px;">🐉 Thánh Điện 12 Thần Thú · 10 Cấp Tiến Hóa</h3>' +
            '<div style="font-size:13px;color:#34d399;font-weight:800;">' + (BE_CUR === "lucie" ? "Lucie (Lớp 3)" : "Lucas (Lớp 1)") + ' · 💰 ' + xu + ' xu CIECAS · 🐉 Đã triệu hồi ' + st.daMo.length + '/' + LINH_VAT.length + ' · Tổng: ' + info.moTaNgan + '</div></div>' +
          '</div>' +
          '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">' +
            '<button type="button" id="ll-lv-lucie" style="display:inline-flex;align-items:center;gap:6px;border:2px solid ' + (BE_CUR === "lucie" ? "#fde047" : "#475569") + ';background:#ec4899;color:#fff;font-weight:800;border-radius:12px;padding:4px 12px 4px 5px;cursor:pointer;"><img src="/img/lucie-3d.jpg" alt="" style="width:26px;height:26px;border-radius:50%;object-fit:cover;border:2px solid #fff;">Lucie</button>' +
            '<button type="button" id="ll-lv-lucas" style="display:inline-flex;align-items:center;gap:6px;border:2px solid ' + (BE_CUR === "lucas" ? "#fde047" : "#475569") + ';background:#0284c7;color:#fff;font-weight:800;border-radius:12px;padding:4px 12px 4px 5px;cursor:pointer;"><img src="/img/lucas-3d.jpg" alt="" style="width:26px;height:26px;border-radius:50%;object-fit:cover;border:2px solid #fff;">Lucas</button>' +
            '<button type="button" id="ll-lv-close" style="border:0;background:#ef4444;color:#fff;font-weight:900;border-radius:10px;padding:7px 14px;cursor:pointer;">Đóng</button>' +
          '</div>' +
        '</div>' +

        // Sân khấu 2 Thần Thú song hành + Cho ăn Ngọc Tiến Hóa nhanh lên Cấp 10!
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:12px;flex-wrap:wrap;background:linear-gradient(135deg,#1e1b4b,#312e81 55%,#0f172a);border:2px solid #fde047;border-radius:20px;padding:12px 14px;margin-bottom:14px;">' +
          '<div style="display:flex;align-items:center;gap:12px;flex:1;min-width:260px;">' +
            veHtml(lvHien, info.cap, 94) +
            '<div>' +
              '<div style="font-size:11px;color:#fb923c;font-weight:900;">⚔️ THÚ CÔNG CHỦ LỰC</div>' +
              '<div style="font-size:19px;font-weight:900;color:#fde047;">' + lvHien.ten + ' <span style="font-size:12px;background:' + lvHien.mau2 + ';color:#fff;padding:2px 8px;border-radius:999px;vertical-align:middle;">' + info.tenCap + '</span></div>' +
              '<div style="font-size:12px;color:#e0e7ff;font-weight:700;margin:2px 0;">✨ <b>' + lvHien.kyNangTen + '</b> · ⚔️+' + info.dmgPct + '% · 🛡️+' + info.defPct + '% · 💥Chí mạng ' + info.critPct + '% · ⚡Phản đòn ' + info.phanDon + '%</div>' +
              '<div style="display:flex;align-items:center;gap:8px;margin-top:5px;">' +
                '<div style="flex:1;min-width:150px;height:12px;background:#0f172a;border-radius:999px;border:1.5px solid #6366f1;overflow:hidden;"><div style="height:100%;width:' + pctExp + '%;background:linear-gradient(90deg,#38bdf8,#fde047,#f472b6);"></div></div>' +
                '<span style="font-size:11.5px;font-weight:800;color:#fde047;">' + (info.cap >= 10 ? "MAX CẤP 10 BẤT DIỆT!" : ("EXP " + info.exp + "/" + info.expNext)) + '</span>' +
              '</div>' +
            '</div>' +
          '</div>' +
          slotThuHtml +
          '<div style="display:flex;flex-direction:column;gap:5px;min-width:185px;">' +
            (info.cap < 10
              ? '<button type="button" id="ll-lv-feed" style="padding:9px 12px;border:0;border-radius:12px;background:linear-gradient(135deg,#fde047,#f59e0b);color:#1e1b4b;font-weight:900;font-size:13.5px;cursor:pointer;box-shadow:0 3px 0 #b45309;">🔮 Cho ăn Ngọc +55 EXP (12 xu)</button>'
              : '<div style="padding:9px 12px;border-radius:12px;background:#10b981;color:#fff;font-weight:900;font-size:13px;text-align:center;">👑 MAX CẤP 10 BẤT DIỆT!</div>') +
            '<div style="font-size:11px;color:#93c5fd;text-align:center;">Cả 2 Thần Thú Công &amp; Thủ đều tự lên cấp khi bé làm bài!</div>' +
          '</div>' +
        '</div>' +

        '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(205px,1fr));gap:10px;">' + cards + '</div>' +
      '</div>';

    wrap.addEventListener("click", function (e) {
      if (e.target === wrap) { wrap.parentNode.removeChild(wrap); return; }
      var el = e.target;
      while (el && el !== wrap && !el.getAttribute("data-lv-pick") && !el.getAttribute("data-lv-sub") && !el.getAttribute("data-lv-buy")) el = el.parentNode;
      if (!el || el === wrap) return;
      var pick = el.getAttribute("data-lv-pick");
      var sub = el.getAttribute("data-lv-sub");
      var buy = el.getAttribute("data-lv-buy");
      if (pick) {
        if (st.dangChonPhu === pick) st.dangChonPhu = st.dangChon;
        st.dangChon = pick; luuState(BE_CUR, st);
        resetTran(BE_CUR); phatMung(); capNhatDaiTrangChu(); moThanhDien(BE_CUR);
      } else if (sub) {
        if (st.dangChon === sub) {
          if (st.dangChonPhu) { var tmp = st.dangChon; st.dangChon = st.dangChonPhu; st.dangChonPhu = tmp; }
          else { alert("Hãy chọn 1 Thần Thú khác làm Thú Công trước nhé!"); return; }
        } else {
          st.dangChonPhu = sub;
        }
        luuState(BE_CUR, st);
        resetTran(BE_CUR); phatMung(); capNhatDaiTrangChu(); moThanhDien(BE_CUR);
      } else if (buy) {
        var target = timLV(buy);
        if (docXu(BE_CUR) < target.gia) {
          alert("Bé cần thêm " + (target.gia - docXu(BE_CUR)) + " xu CIECAS để triệu hồi " + target.ten + " nhé!");
          return;
        }
        doiXu(BE_CUR, -target.gia, "Triệu hồi Thần Thú " + target.ten);
        if (st.daMo.indexOf(target.id) < 0) st.daMo.push(target.id);
        if (target.vaiTro === "thu" && st.dangChon && st.dangChon !== target.id) st.dangChonPhu = target.id;
        else { if (!st.dangChonPhu && st.dangChon !== target.id) st.dangChonPhu = st.dangChon; st.dangChon = target.id; }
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
        st.exp[lvHien.id] = (st.exp[lvHien.id] || 0) + 55;
        if (info.lvPhu) st.exp[info.lvPhu.id] = (st.exp[info.lvPhu.id] || 0) + 35;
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
        if (st.dangChonPhu) st.exp[st.dangChonPhu] = (st.exp[st.dangChonPhu] || 0) + Math.round(q.exp * 0.6);
        luuState(BE_CUR, st);
        doiXu(BE_CUR, q.xu, "Điểm danh ngày " + q.ngay);
        if (root.TienHoaNV && typeof root.TienHoaNV.congExp === "function") root.TienHoaNV.congExp(BE_CUR, q.exp, 1);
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
          if (st.dangChonPhu) st.exp[st.dangChonPhu] = (st.exp[st.dangChonPhu] || 0) + Math.round(target.exp * 0.6);
          luuState(BE_CUR, st);
          doiXu(BE_CUR, target.xu, "Nhiệm vụ: " + target.ten);
          if (root.TienHoaNV && typeof root.TienHoaNV.congExp === "function") root.TienHoaNV.congExp(BE_CUR, target.exp, 1);
          phatMung(); capNhatDaiTrangChu(); moQuaHangNgay(BE_CUR);
        }
      }
    });

    document.body.appendChild(wrap);
    document.getElementById("ll-q7-close").onclick = function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); };
    document.getElementById("ll-q7-lucie").onclick = function () { moQuaHangNgay("lucie"); };
    document.getElementById("ll-q7-lucas").onclick = function () { moQuaHangNgay("lucas"); };
  }

  // ==================== DẢI LINH VẬT & TIẾN HÓA ANH HÙNG NGAY TRANG CHỦ ====================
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
      box.setAttribute("aria-label", "12 Thần Thú Đồng Hành & Tiến Hóa Anh Hùng");
      box.style.cssText = "position:relative;z-index:2;max-width:1280px;margin:10px auto 6px;padding:10px 14px;border-radius:22px;background:linear-gradient(135deg,#1e1b4b 0%,#312e81 52%,#1e3a8a 100%);border:2.5px solid #facc15;color:#fff;display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;font-family:'Baloo 2',system-ui,sans-serif;";
      header.parentNode.insertBefore(box, header.nextSibling);
    }

    function theBe(be, info, mauVien) {
      var dh = (root.VuonTrung && root.VuonTrung.danhHieu) ? root.VuonTrung.danhHieu(be) : null;
      var th = (root.TienHoaNV && root.TienHoaNV.thongTin) ? root.TienHoaNV.thongTin(be) : null;
      var phuIcon = info.lvPhu ? (' + ' + info.lvPhu.ten.split(" ").slice(0, 2).join(" ")) : '';
      return '<button type="button" data-open-lv="' + be + '" style="display:flex;align-items:center;gap:9px;background:rgba(15,23,42,.58);border:2px solid ' + mauVien + ';border-radius:16px;padding:6px 11px 6px 7px;color:#fff;cursor:pointer;text-align:left;font-family:inherit;">' +
        veHtml(info.lv, info.cap, 52) +
        '<div>' +
          '<div style="font-size:14px;font-weight:900;color:#fde047;line-height:1.15;">' + (be === "lucie" ? "Lucie" : "Lucas") + (th ? (' · Bậc ' + th.bac + ' Lv.' + th.lv) : '') + (dh ? ' <span style="font-size:11px;color:' + dh.mau + ';">' + dh.icon + '</span>' : '') + '</div>' +
          '<div style="font-size:11.5px;color:#e0f2fe;font-weight:800;line-height:1.18;">🐉 ' + info.lv.ten + phuIcon + ' (Lv.' + info.cap + ')</div>' +
          '<div style="font-size:11px;color:#bae6fd;font-weight:700;line-height:1.2;">' + info.moTaNgan + '</div>' +
        '</div>' +
      '</button>';
    }

    box.innerHTML =
      '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;flex:1;min-width:260px;">' +
        theBe("lucie", lvL, "#f472b6") +
        theBe("lucas", lvM, "#38bdf8") +
      '</div>' +
      '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' +
        '<a href="games/sach-truyen/" id="ll-home-truyen-btn" style="text-decoration:none;border:0;border-radius:13px;padding:8px 11px;background:linear-gradient(135deg,#f59e0b,#ea580c);color:#fff;font:900 13px/1.1 inherit;cursor:pointer;box-shadow:0 3px 0 #9a3412;">📖 32 Truyện Cổ Tích</a>' +
        '<button type="button" id="ll-home-evo-btn" style="border:0;border-radius:13px;padding:8px 11px;background:linear-gradient(135deg,#a855f7,#ec4899);color:#fff;font:900 13px/1.1 inherit;cursor:pointer;box-shadow:0 3px 0 #701a75;">⚡ Tiến Hóa</button>' +
        '<button type="button" id="ll-home-tb-btn" style="border:0;border-radius:13px;padding:8px 11px;background:linear-gradient(135deg,#0ea5e9,#2563eb);color:#fff;font:900 13px/1.1 inherit;cursor:pointer;box-shadow:0 3px 0 #1e3a8a;">⚒️ Rèn Đồ &amp; Học Viện</button>' +
        '<button type="button" id="ll-home-lv-btn" style="border:0;border-radius:13px;padding:8px 11px;background:linear-gradient(135deg,#fde047,#f59e0b);color:#1e1b4b;font:900 13px/1.1 inherit;cursor:pointer;box-shadow:0 3px 0 #b45309;">🐉 12 Thần Thú</button>' +
        '<button type="button" id="ll-home-thap-btn" style="border:0;border-radius:13px;padding:8px 11px;background:linear-gradient(135deg,#f97316,#dc2626);color:#fff;font:900 13px/1.1 inherit;cursor:pointer;box-shadow:0 3px 0 #991b1b;">🗼 Tháp 100 Tầng</button>' +
        '<button type="button" id="ll-home-dt-btn" style="border:0;border-radius:13px;padding:8px 11px;background:linear-gradient(135deg,#10b981,#059669);color:#fff;font:900 13px/1.1 inherit;cursor:pointer;box-shadow:0 3px 0 #065f46;">⚔️ Đấu Trường 2 Bé</button>' +
        '<button type="button" id="ll-home-q7-btn" style="border:0;border-radius:13px;padding:8px 11px;background:linear-gradient(135deg,#ec4899,#e11d48);color:#fff;font:900 13px/1.1 inherit;cursor:pointer;box-shadow:0 3px 0 #9f1239;">🎁 Quà 7 Ngày' +
          (tongQua > 0 ? ' <span style="background:#fde047;color:#1e1b4b;border-radius:999px;padding:1px 6px;margin-left:3px;font-size:11.5px;">+' + tongQua + '</span>' : '') +
        '</button>' +
      '</div>';

    var btns = box.querySelectorAll("[data-open-lv]");
    for (var i = 0; i < btns.length; i++) {
      btns[i].onclick = function () { moThanhDien(this.getAttribute("data-open-lv")); };
    }
    var bEvo = document.getElementById("ll-home-evo-btn");
    if (bEvo) bEvo.onclick = function () {
      if (root.TienHoaNV && typeof root.TienHoaNV.moDienTienHoa === "function") root.TienHoaNV.moDienTienHoa(BE_CUR);
    };
    var bTb = document.getElementById("ll-home-tb-btn");
    if (bTb) bTb.onclick = function () {
      if (root.TrangBi3D && typeof root.TrangBi3D.moXuongRen === "function") root.TrangBi3D.moXuongRen(BE_CUR);
    };
    var bThap = document.getElementById("ll-home-thap-btn");
    if (bThap) bThap.onclick = function () {
      if (root.ThapVaDauTruong && typeof root.ThapVaDauTruong.moThap === "function") root.ThapVaDauTruong.moThap(BE_CUR);
    };
    var bDt = document.getElementById("ll-home-dt-btn");
    if (bDt) bDt.onclick = function () {
      if (root.ThapVaDauTruong && typeof root.ThapVaDauTruong.moDauTruong === "function") root.ThapVaDauTruong.moDauTruong();
    };
    var bLv = document.getElementById("ll-home-lv-btn");
    if (bLv) bLv.onclick = function () { moThanhDien(BE_CUR); };
    var bQ7 = document.getElementById("ll-home-q7-btn");
    if (bQ7) bQ7.onclick = function () { moQuaHangNgay(quaL > 0 ? "lucie" : (quaM > 0 ? "lucas" : BE_CUR)); };
    if (root.VuonTrung && typeof root.VuonTrung.capNhatNutTrangChu === "function") root.VuonTrung.capNhatNutTrangChu();
    if (root.VuongQuoc && typeof root.VuongQuoc.capNhatNutTrangChu === "function") root.VuongQuoc.capNhatNutTrangChu();
    if (root.KhungKyLuc && typeof root.KhungKyLuc.capNhatNutTrangChu === "function") root.KhungKyLuc.capNhatNutTrangChu();
    if (root.SieuNangCap && typeof root.SieuNangCap.ganNutThemeTrangChu === "function") root.SieuNangCap.ganNutThemeTrangChu();
  }

  // ==================== HUY HIỆU LINH VẬT GỌN GÀNG TRONG CÁC GAME KHÁC ====================
  function ganTheTrongGame(be) {
    if (location.pathname.indexOf("/games/") < 0) return;
    if (/\/games\//.test(location.pathname)) {   // trong game thẻ này từng che đáp án và nút chọn: chỉ hiện ngoài trang chủ
      var cu = document.getElementById("ll-lv-badge-game");
      if (cu && cu.parentNode) cu.parentNode.removeChild(cu);
      return;
    }
    if (!document.getElementById("ll-lv-badge-css")) {
      var stCss = document.createElement("style");
      stCss.id = "ll-lv-badge-css";
      stCss.textContent =
        "#ll-lv-badge-game{position:fixed;right:12px;bottom:12px;z-index:900;display:flex;align-items:center;gap:7px;background:rgba(15,23,42,.86);color:#fff;padding:5px 11px 5px 6px;border-radius:999px;border:2px solid #fde047;pointer-events:none;font:800 12px/1.15 'Baloo 2',system-ui,sans-serif;}" +
        "body.q-open #ll-lv-badge-game{display:none!important;}" +
        "@media (max-width:900px),(max-aspect-ratio:4/5),(max-height:620px){#ll-lv-badge-game{display:none!important;}}";
      (document.head || document.documentElement).appendChild(stCss);
    }
    var b = be === "lucas" ? "lucas" : (be === "lucie" ? "lucie" : BE_CUR);
    var info = thongTinBuff(b);
    var el = document.getElementById("ll-lv-badge-game");
    if (!el) {
      el = document.createElement("div");
      el.id = "ll-lv-badge-game";
      el.setAttribute("data-giu-icon", "");
      document.body.appendChild(el);
      // chỉ chào vài giây rồi ẩn, để không che đáp án và nút bấm
      el.style.transition = "opacity .6s"; setTimeout(function () { el.style.opacity = "0"; }, 5000);
    }
    el.innerHTML = veHtml(info.lv, info.cap, 36) +
      '<div><div style="color:#fde047;">' + info.lv.ten + ' · Lv.' + info.cap + (info.lvPhu ? (" + " + info.lvPhu.ten.split(" ")[0]) : "") + '</div>' +
      '<div style="font-size:12.5px;color:#bae6fd;">' + info.moTaNgan + '</div></div>';
  }

  root.LinhVat = {
    DANH_SACH: LINH_VAT,
    thongTinBuff: thongTinBuff,
    resetTran: resetTran,
    dungKhien: dungKhien,
    dungGoiY: dungGoiY,
    thongTinHopThe: thongTinHopThe,
    dungHopThe: dungHopThe,
    veHopThe3D: veHopThe3D,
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
