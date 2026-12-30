/* THẾ GIỚI THÚ CƯNG + TỦ HUÂN HUY CHƯƠNG VINH DANH (20 HUÂN CHƯƠNG) + VÒNG QUAY MAY MẮN (BẢN ULTIMATE 30/12/2026)
   - 10 Bé Thú Cưng Tiến Hóa 5 Cấp + 6 Phụ Kiện Thời Trang mở khóa từ Huân Chương.
   - 20 Huân Huy Chương vẽ SVG ánh kim đa lớp (Đồng -> Bạc -> Vàng -> Bạch Kim -> Kim Cương) trưng bày TRỰC TIẾP trên màn hình Nhà Thú Cưng!
   - Tự tổng hợp thành tích thật từ toàn bộ 20 game; nhận thưởng Xu CIECAS + phụ kiện thú cưng + nhạc kèn ăn mừng + pháo hoa.
   - Tối ưu tuyệt đối cho Smart TV LG (Chrome 68 / ES5, không backdrop-filter, không shadowBlur, focus vàng rõ nét). */
(function (root) {
  if (root.TheGioiThuCung) return;

  var PETS = [
    { id: "cun_bong", ten: "Cún Bông Vàng", gia: 0, mau1: "#fde047", mau2: "#eab308", tai: "#ca8a04", loai: "dog", cau: ["Gâu gâu! Cố lên nhé!", "Bé giỏi quá đi!", "Hôm nay sưu tầm thêm Huân Chương nhé!"] },
    { id: "meo_may", ten: "Mèo Mây Hồng", gia: 25, mau1: "#fbcfe8", mau2: "#f472b6", tai: "#db2777", loai: "cat", cau: ["Meo meo! Tuyệt vời!", "Tặng bé 1 trái tim!", "Học vui quá nè!"] },
    { id: "tho_pha_le", ten: "Thỏ Pha Lê", gia: 45, mau1: "#bae6fd", mau2: "#38bdf8", tai: "#0284c7", loai: "rabbit", cau: ["Nhảy cao nào!", "Bé thông minh quá!", "Siêu sao xuất sắc!"] },
    { id: "cao_sao", ten: "Cáo Sao Băng", gia: 70, mau1: "#fdba74", mau2: "#f97316", tai: "#c2410c", loai: "fox", cau: ["Nhanh như sao băng!", "Đỉnh cao trí tuệ!", "Tiến lên nào bạn nhỏ!"] },
    { id: "gau_truc_vo_si", ten: "Gấu Trúc Võ Sĩ", gia: 90, mau1: "#f8fafc", mau2: "#334155", tai: "#0f172a", loai: "panda", cau: ["Hây da! Quyền pháp học giỏi!", "Bình tĩnh là chiến thắng!", "Siêu tập trung nào!"] },
    { id: "rong_luc_bao", ten: "Rồng Lục Bảo", gia: 110, mau1: "#6ee7b7", mau2: "#10b981", tai: "#047857", loai: "dragon", cau: ["Gầm nhẹ cổ vũ bé!", "Báu vật đang chờ!", "Mạnh mẽ lên nào!"] },
    { id: "chim_canh_cut", ten: "Cánh Cụt Hoàng Tử", gia: 135, mau1: "#93c5fd", mau2: "#1d4ed8", tai: "#1e3a8a", loai: "penguin", cau: ["Lạch bạch thật vui!", "Mát lạnh sảng khoái!", "Cùng chinh phục 50 màn nhé!"] },
    { id: "ky_lan", ten: "Kỳ Lân Cầu Vồng", gia: 160, mau1: "#e9d5ff", mau2: "#a855f7", tai: "#ec4899", loai: "unicorn", cau: ["Phép màu cầu vồng!", "Huyền thoại xuất hiện!", "Không gì làm khó được bé!"] },
    { id: "phuong_hoang", ten: "Phượng Hoàng Lửa", gia: 210, mau1: "#fecaca", mau2: "#ef4444", tai: "#f59e0b", loai: "phoenix", cau: ["Rực cháy đam mê học tập!", "Vỗ cánh bay thật cao!", "Hào quang chiến thắng!"] },
    { id: "su_tu_hoang_kim", ten: "Sư Tử Hoàng Kim", gia: 260, mau1: "#fef08a", mau2: "#d97706", tai: "#b45309", loai: "lion", cau: ["Vua của mọi Huân Chương!", "Dũng cảm số 1!", "Huyền thoại Lucie & Lucas!"] },
    { id: "rong_pha_le", ten: "Rồng Pha Lê Băng", gia: 310, mau1: "#cffafe", mau2: "#06b6d4", tai: "#0284c7", loai: "ice_dragon", cau: ["Lấp lánh như kim cương!", "Sức mạnh băng giá siêu đẳng!", "Phá đảo 60 màn nào!"] },
    { id: "ky_lan_ngan_ha", ten: "Kỳ Lân Ngân Hà", gia: 380, mau1: "#f5d0fe", mau2: "#9333ea", tai: "#facc15", loai: "galaxy_unicorn", cau: ["Ánh sao thiên hà chiếu rọi!", "Thần thú Vũ Trụ tối thượng!", "Lucie & Lucas vô địch!"] }
  ];

  // 8 Phụ kiện thời trang Ultra-HD mở khóa miễn phí theo số Huân Huy Chương đạt được
  var PHU_KIEN = [
    { id: "khong", ten: "Tự nhiên", canHc: 0, icon: "✨" },
    { id: "no_do", ten: "Nơ Hoàng Gia", canHc: 1, icon: "🎀" },
    { id: "kinh_sao", ten: "Kính Râm Siêu Sao", canHc: 3, icon: "🕶️" },
    { id: "ao_choang", ten: "Áo Choàng Anh Hùng", canHc: 6, icon: "🦸" },
    { id: "canh_thien_than", ten: "Cánh Thiên Thần", canHc: 9, icon: "🪽" },
    { id: "vuong_mien_kc", ten: "Vương Miện Kim Cương", canHc: 12, icon: "💎" },
    { id: "kiem_anh_sao", ten: "Kiếm Ánh Sao Mini", canHc: 15, icon: "⚔️" },
    { id: "sieu_xe_mini", ten: "Siêu Xe Tia Chớp Mini", canHc: 18, icon: "🏎️" }
  ];

  // 5 bậc quý hiếm của Huân Huy Chương
  var BAC_HC = {
    dong:      { ten: "Đồng",        c1: "#f59e0b", c2: "#b45309", c3: "#78350f", ruy: "#dc2626", ruy2: "#991b1b" },
    bac:       { ten: "Bạc",         c1: "#f8fafc", c2: "#94a3b8", c3: "#475569", ruy: "#2563eb", ruy2: "#1e3a8a" },
    vang:      { ten: "Vàng",        c1: "#fef08a", c2: "#f59e0b", c3: "#92400e", ruy: "#e11d48", ruy2: "#881337" },
    bachkim:   { ten: "Bạch Kim",    c1: "#e0f2fe", c2: "#38bdf8", c3: "#0369a1", ruy: "#7c3aed", ruy2: "#4c1d95" },
    kimcuong:  { ten: "Kim Cương",   c1: "#f5d0fe", c2: "#e879f9", c3: "#701a75", ruy: "#f59e0b", ruy2: "#be123c" }
  };

  var O_VONG_QUAY = [
    { nhan: "+8 CIECAS", xu: 8, mau: "#38bdf8" },
    { nhan: "+12 CIECAS", xu: 12, mau: "#34d399" },
    { nhan: "+18 CIECAS", xu: 18, mau: "#fbbf24" },
    { nhan: "+25 CIECAS", xu: 25, mau: "#f472b6" },
    { nhan: "+10 CIECAS", xu: 10, mau: "#a78bfa" },
    { nhan: "+35 CIECAS", xu: 35, mau: "#fb923c" },
    { nhan: "+15 CIECAS", xu: 15, mau: "#2dd4bf" },
    { nhan: "RƯƠNG +50", xu: 50, mau: "#ef4444" }
  ];

  var BE = (localStorage.getItem("ll_be_hien_tai") || "lucie").toLowerCase();
  if (BE !== "lucas") BE = "lucie";
  var TAB_HIEN_TAI = "huan_chuong"; // huan_chuong | thu_cung | phu_kien

  function homNay() {
    var d = new Date();
    var m = String(d.getMonth() + 1); if (m.length < 2) m = "0" + m;
    var ng = String(d.getDate()); if (ng.length < 2) ng = "0" + ng;
    return d.getFullYear() + "-" + m + "-" + ng;
  }

  function rdJson(k, def) {
    try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? def : v; } catch (e) { return def; }
  }

  function chenCss() {
    if (document.getElementById("ll-pet-wheel-css")) return;
    var st = document.createElement("style");
    st.id = "ll-pet-wheel-css";
    st.textContent = [
      "@keyframes llPetHop { 0%,100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-6px) scale(1.04); } }",
      "@keyframes llMedalGlow { 0%,100% { transform: scale(1); } 50% { transform: scale(1.05); } }",
      ".ll-pet-anim { animation: llPetHop 2.2s ease-in-out infinite; }",
      ".ll-hc-pulse { animation: llMedalGlow 1.6s ease-in-out infinite; }",
      "button, a, [role='button'] { touch-action: manipulation; }",
      "button:focus-visible, a:focus-visible, [role='button']:focus-visible { outline: 4px solid #fde047 !important; outline-offset: 2px !important; box-shadow: 0 0 0 6px rgba(245,158,11,.45) !important; }",
      "@media (max-width: 720px) { #ll-pet-companion { display: none !important; } }"
    ].join("\n");
    (document.head || document.documentElement).appendChild(st);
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
        root.ViSao.dieuChinhXu(be, delta, lyDo || (delta > 0 ? "Thưởng" : "Mua"));
        return;
      }
      if (root.ViSao) {
        if (delta > 0 && typeof root.ViSao.cong === "function") { root.ViSao.cong(be, delta, lyDo || "Thưởng"); return; }
        if (delta < 0 && typeof root.ViSao.tru === "function") { root.ViSao.tru(be, -delta, lyDo || "Mua"); return; }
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

  function docPetState(be) {
    var k = "ll_pet_state_" + be;
    var def = { da_mua: ["cun_bong"], dang_chon: "cun_bong", cap: { cun_bong: 1 }, ngay_quay: "", quay_them: {}, phu_kien: "khong", da_nhan_hc: {}, vuot_ve: 0 };
    try {
      var o = JSON.parse(localStorage.getItem(k) || "null");
      if (o && Array.isArray(o.da_mua)) {
        if (!o.cap) o.cap = { cun_bong: 1 };
        if (!o.da_nhan_hc) o.da_nhan_hc = {};
        if (!o.quay_them) o.quay_them = {};
        if (!o.phu_kien) o.phu_kien = "khong";
        return Object.assign(def, o);
      }
    } catch (e) {}
    return def;
  }

  function luuPetState(be, st) { try { localStorage.setItem("ll_pet_state_" + be, JSON.stringify(st)); } catch (e) {} }

  function timPet(id) {
    for (var i = 0; i < PETS.length; i++) if (PETS[i].id === id) return PETS[i];
    return PETS[0];
  }

  function phatTiengVui() {
    try {
      if (root.NhacNen && typeof root.NhacNen.chucMung === "function") root.NhacNen.chucMung();
      if (root.AmThanhChung && typeof root.AmThanhChung.thang === "function") root.AmThanhChung.thang();
    } catch (e) {}
  }

  function banPhaoHoa() {
    try {
      var cv = document.createElement("canvas");
      cv.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;width:100vw;height:100vh;pointer-events:none;z-index:100000;";
      cv.width = window.innerWidth; cv.height = window.innerHeight;
      document.body.appendChild(cv);
      var ctx = cv.getContext("2d");
      var colors = ["#fde047", "#f472b6", "#38bdf8", "#34d399", "#fb923c", "#e879f9"];
      var parts = [];
      var so = root.CHE_DO_TV ? 36 : 75;
      for (var i = 0; i < so; i++) {
        parts.push({
          x: cv.width * (0.18 + Math.random() * 0.64),
          y: cv.height * 0.34,
          vx: (Math.random() - 0.5) * 14,
          vy: -Math.random() * 11 - 3,
          r: 5 + Math.random() * 5,
          c: colors[i % colors.length],
          a: 1
        });
      }
      var frame = 0;
      function step() {
        frame++;
        ctx.clearRect(0, 0, cv.width, cv.height);
        for (var j = 0; j < parts.length; j++) {
          var p = parts[j];
          p.x += p.vx; p.y += p.vy; p.vy += 0.32; p.a -= 0.015;
          if (p.a > 0) {
            ctx.globalAlpha = p.a;
            ctx.fillStyle = p.c;
            ctx.fillRect(p.x, p.y, p.r, p.r * 1.4);
          }
        }
        if (frame < 75) requestAnimationFrame(step);
        else if (cv.parentNode) cv.parentNode.removeChild(cv);
      }
      requestAnimationFrame(step);
    } catch (e) {}
  }

  // ==================== TỔNG HỢP CHỈ SỐ & 20 HUÂN HUY CHƯƠNG VINH DANH ====================
  function thongKeBe(be) {
    var nk = rdJson("giaDinh_nhatKy", []);
    if (!Array.isArray(nk)) nk = [];
    var dung = 0, toan = 0, tv = 0, anh = 0, dungHomNay = 0;
    var homNayMs = new Date(); homNayMs.setHours(0, 0, 0, 0);
    var t0 = homNayMs.getTime();
    for (var i = 0; i < nk.length; i++) {
      var x = nk[i];
      if (!x || x.c !== be || !x.ok) continue;
      dung++;
      if (x.t >= t0) dungHomNay++;
      var s = String(x.s || "");
      if (/toán/i.test(s)) toan++;
      else if (/tiếng việt|đọc|tập làm văn/i.test(s)) tv++;
      else if (/anh|english/i.test(s)) anh++;
    }
    var bt = rdJson("bosstuan_" + be, {});
    var bossHa = Array.isArray(bt.ha) ? bt.ha.length : 0;
    var bossCapMax = 0;
    if (Array.isArray(bt.ha)) for (var bi = 0; bi < bt.ha.length; bi++) if ((bt.ha[bi].cap || 0) > bossCapMax) bossCapMax = bt.ha[bi].cap;
    var pd = rdJson("phatden_" + be, {});
    var pq = rdJson("phatqua_" + be, {});
    var nt = rdJson("nongtrai_" + be, {});
    var ht = rdJson("hoichotet_" + be, {});
    var htSao = 0;
    if (ht && ht.sao) { for (var k in ht.sao) htSao += (+ht.sao[k] || 0); }
    var htDo = Array.isArray(ht.do) ? ht.do.length : 0;
    var ot = rdJson("onthi_hk1_v3_" + be, {});
    var fl = rdJson("flyers_" + be, {});
    var flBai = fl.bai || 0;
    if (!flBai) {
      var hub = rdJson("fff_tv_hub_state_v1", null);
      var ten = be === "lucie" ? "Lucie" : "Lucas";
      if (hub && hub.profiles && hub.profiles[ten] && Array.isArray(hub.profiles[ten].completedUnits)) flBai = hub.profiles[ten].completedUnits.length;
    }
    var tmCup = Object.keys(rdJson("thomo_cup_" + be, {})).length;
    var dx = rdJson("duaXe_" + be, {});
    var dt = rdJson("duaThuyen_" + be, {});
    var st = rdJson("sachtruyen_" + be, {});
    var soTruyen = st && st.truyen ? Object.keys(st.truyen).length : 0;
    var petSt = docPetState(be);
    var petMaxCap = 1;
    for (var pk in petSt.cap) if ((petSt.cap[pk] || 1) > petMaxCap) petMaxCap = petSt.cap[pk];

    return {
      dung: dung, dungHomNay: dungHomNay, toan: toan, tv: tv, anh: anh + flBai * 3,
      bossHa: bossHa, bossCapMax: bossCapMax,
      pdMan: pd.man || 1, pdCup: pd.cup || 0,
      pqMan: pq.man || 1, pqCup: pq.cup || 0,
      ntCap: nt.cap || 1,
      htSao: htSao, htDo: htDo,
      otSao: ot.stars || 0,
      tongCupTocDo: tmCup + (dx.vang || 0) + (dt.dongDoi || 0) + (dt.nhat || 0),
      soTruyen: soTruyen,
      soPet: petSt.da_mua ? petSt.da_mua.length : 1,
      petMaxCap: petMaxCap
    };
  }

  function tinhDanhSachHuanChuong(be) {
    var k = thongKeBe(be);
    var ds = [
      { id: "khoi_hanh", ten: "Huân Chương Khởi Hành", bac: "dong", xu: 10, bieu: "star", moTa: "Trả lời đúng 10 câu hỏi đầu tiên", hien: k.dung, muc: 10 },
      { id: "cham_chi", ten: "Huy Chương Chăm Chỉ", bac: "bac", xu: 20, bieu: "book", moTa: "Trả lời đúng 50 câu hỏi", hien: k.dung, muc: 50 },
      { id: "hoc_ba", ten: "Huân Chương Học Bá Nhí", bac: "vang", xu: 40, bieu: "crown", moTa: "Trả lời đúng 150 câu hỏi", hien: k.dung, muc: 150 },
      { id: "thien_tai", ten: "Thiên Tài Toàn Năng", bac: "kimcuong", xu: 80, bieu: "gem", moTa: "Trả lời đúng 400 câu hỏi", hien: k.dung, muc: 400 },
      { id: "than_dong_toan", ten: "Thần Đồng Toán Học", bac: "vang", xu: 30, bieu: "calc", moTa: "Trả lời đúng 50 câu Toán", hien: k.toan, muc: 50 },
      { id: "trang_nguyen_tv", ten: "Trạng Nguyên Tiếng Việt", bac: "vang", xu: 30, bieu: "quill", moTa: "Trả lời đúng 50 câu Tiếng Việt", hien: k.tv, muc: 50 },
      { id: "su_gia_anh", ten: "Sứ Giả Tiếng Anh", bac: "vang", xu: 30, bieu: "globe", moTa: "Đúng 40 câu Tiếng Anh / Flyers", hien: k.anh, muc: 40 },
      { id: "tho_san_boss", ten: "Thợ Săn Boss Cuối Tuần", bac: "bac", xu: 25, bieu: "sword", moTa: "Hạ gục 1 Boss Cuối Tuần", hien: k.bossHa, muc: 1 },
      { id: "dung_si_rong", ten: "Dũng Sĩ Diệt Rồng", bac: "kimcuong", xu: 60, bieu: "shield", moTa: "Hạ 3 Boss hoặc đạt cấp Bạch Kim", hien: Math.max(k.bossHa, k.bossCapMax >= 4 ? 3 : 0), muc: 3 },
      { id: "giay_vang", ten: "Chiếc Giày Vàng", bac: "vang", xu: 30, bieu: "ball", moTa: "Vượt trận 10 Sút Phạt Đền", hien: k.pdMan, muc: 10 },
      { id: "vua_san_co", ten: "Vua Sân Cỏ Vô Địch", bac: "bachkim", xu: 50, bieu: "trophy", moTa: "Vượt trận 25 Sút Phạt Đền", hien: k.pdMan, muc: 25 },
      { id: "noel_toc_do", ten: "Ông Già Noel Tốc Độ", bac: "vang", xu: 30, bieu: "gift", moTa: "Vượt màn 10 Xe Trượt Phát Quà", hien: k.pqMan, muc: 10 },
      { id: "ky_si_cuc_quang", ten: "Kỵ Sĩ Bắc Cực Quang", bac: "bachkim", xu: 50, bieu: "star", moTa: "Vượt màn 25 Xe Trượt Phát Quà", hien: k.pqMan, muc: 25 },
      { id: "nghe_nhan_tet", ten: "Nghệ Nhân Hội Xuân", bac: "vang", xu: 30, bieu: "lantern", moTa: "Đạt 6 sao hoặc 8 món Hội Chợ Tết", hien: Math.max(k.htSao, k.htDo), muc: 6 },
      { id: "chu_trai_phu_ho", ten: "Chủ Trại Phú Hộ", bac: "vang", xu: 35, bieu: "leaf", moTa: "Nông Trại đạt Cấp 8 trở lên", hien: k.ntCap, muc: 8 },
      { id: "de_che_nong_trai", ten: "Đế Chế Nông Trại Xanh", bac: "kimcuong", xu: 65, bieu: "crown", moTa: "Nông Trại đạt Cấp 18 trở lên", hien: k.ntCap, muc: 18 },
      { id: "cao_thu_on_tap", ten: "Cao Thủ Ôn Tập Học Kỳ", bac: "vang", xu: 30, bieu: "book", moTa: "Tích lũy 15 sao Ôn tập Học kỳ", hien: k.otSao, muc: 15 },
      { id: "tay_dua_tho_mo", ten: "Nhà Vô Địch Khám Phá", bac: "bac", xu: 25, bieu: "trophy", moTa: "Đạt 2 cúp Thợ Mỏ / Đua Xe / Thuyền", hien: k.tongCupTocDo, muc: 2 },
      { id: "ban_thu_cung", ten: "Người Bạn Thú Cưng", bac: "vang", xu: 30, bieu: "heart", moTa: "Nuôi 3 thú cưng hoặc tiến hóa Cấp 3", hien: Math.max(k.soPet, k.petMaxCap), muc: 3 }
    ];
    var daDat = 0;
    for (var i = 0; i < ds.length; i++) {
      ds[i].dat = ds[i].hien >= ds[i].muc;
      if (ds[i].dat) daDat++;
    }
    ds.push({ id: "sao_vang_huyen_thoai", ten: "Huân Chương Sao Vàng Huyền Thoại", bac: "kimcuong", xu: 100, bieu: "gem", moTa: "Mở khóa từ 12 Huân Huy Chương bất kỳ", hien: daDat, muc: 12, dat: daDat >= 12 });
    return { ds: ds, daDat: daDat + (daDat >= 12 ? 1 : 0), k: k };
  }

  // Vẽ Huân Huy Chương SVG ánh kim đa lớp siêu sắc nét (0 lag trên TV LG!)
  function veHuanChuongSvg(hc, size, daMo) {
    var w = size || 84;
    var b = BAC_HC[hc.bac] || BAC_HC.vang;
    var uid = "hc_" + hc.id + "_" + w;
    var c1 = daMo ? b.c1 : "#64748b";
    var c2 = daMo ? b.c2 : "#475569";
    var c3 = daMo ? b.c3 : "#1e293b";
    var r1 = daMo ? b.ruy : "#334155";
    var r2 = daMo ? b.ruy2 : "#1e293b";

    // Biểu tượng tâm huy chương sắc nét
    var sym = "";
    var icCol = daMo ? "#fffef0" : "#94a3b8";
    if (hc.bieu === "crown") {
      sym = '<polygon points="40,74 44,54 52,63 60,50 68,63 76,54 80,74" fill="' + icCol + '" stroke="' + c3 + '" stroke-width="2"/>';
    } else if (hc.bieu === "sword") {
      sym = '<path d="M46,77 L74,49 M66,49 L74,49 L74,57 M49,64 L59,74" stroke="' + icCol + '" stroke-width="4.5" stroke-linecap="round" fill="none"/>';
    } else if (hc.bieu === "shield") {
      sym = '<path d="M60,48 L75,54 L73,69 Q60,81 47,69 L45,54 Z" fill="' + icCol + '" stroke="' + c3 + '" stroke-width="2"/>';
    } else if (hc.bieu === "trophy") {
      sym = '<path d="M49,51 H71 V62 Q71,71 60,73 Q49,71 49,62 Z M55,73 H65 V79 H51 V82 H69 V79 H65" fill="' + icCol + '"/>';
    } else if (hc.bieu === "heart") {
      sym = '<path d="M60,78 C43,66 43,51 53,51 C57,51 60,55 60,55 C60,55 63,51 67,51 C77,51 77,66 60,78 Z" fill="' + icCol + '"/>';
    } else if (hc.bieu === "gem") {
      sym = '<polygon points="60,47 76,59 60,81 44,59" fill="' + icCol + '" stroke="' + c3 + '" stroke-width="2"/><polyline points="44,59 60,63 76,59" fill="none" stroke="' + c2 + '" stroke-width="2"/>';
    } else if (hc.bieu === "ball") {
      sym = '<circle cx="60" cy="64" r="14" fill="' + icCol + '" stroke="' + c3 + '" stroke-width="2"/><polygon points="60,56 66,61 64,68 56,68 54,61" fill="' + c3 + '"/>';
    } else if (hc.bieu === "book") {
      sym = '<path d="M44,54 Q52,50 60,55 Q68,50 76,54 V75 Q68,71 60,75 Q52,71 44,75 Z" fill="' + icCol + '" stroke="' + c3 + '" stroke-width="2"/><line x1="60" y1="55" x2="60" y2="75" stroke="' + c3 + '" stroke-width="2"/>';
    } else if (hc.bieu === "leaf") {
      sym = '<path d="M47,75 Q46,52 73,50 Q73,74 47,75 Z" fill="' + icCol + '"/><path d="M47,75 Q58,64 68,55" stroke="' + c3 + '" stroke-width="2.5" fill="none"/>';
    } else if (hc.bieu === "gift") {
      sym = '<rect x="47" y="57" width="26" height="20" rx="3" fill="' + icCol + '"/><line x1="60" y1="57" x2="60" y2="77" stroke="' + r1 + '" stroke-width="4"/><line x1="47" y1="65" x2="73" y2="65" stroke="' + r1 + '" stroke-width="4"/>';
    } else if (hc.bieu === "lantern") {
      sym = '<ellipse cx="60" cy="64" rx="13" ry="11" fill="' + icCol + '" stroke="' + r1 + '" stroke-width="2"/><rect x="54" y="50" width="12" height="4" fill="' + c3 + '"/><line x1="60" y1="75" x2="60" y2="82" stroke="' + icCol + '" stroke-width="3"/>';
    } else {
      sym = '<polygon points="60,47 64.5,58 76.5,59 67.5,67 70,79 60,73 50,79 52.5,67 43.5,59 55.5,58" fill="' + icCol + '" stroke="' + c3 + '" stroke-width="1.8"/>';
    }

    var tia = daMo && (hc.bac === "vang" || hc.bac === "bachkim" || hc.bac === "kimcuong")
      ? '<circle cx="60" cy="64" r="39" fill="none" stroke="' + c1 + '" stroke-width="2.5" stroke-dasharray="4 5" opacity="0.85"/>'
      : "";

    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 116" width="' + w + '" height="' + Math.round(w * 0.96) + '">' +
      '<defs>' +
        '<linearGradient id="' + uid + '_g" x1="0" y1="0" x2="1" y2="1">' +
          '<stop offset="0%" stop-color="' + c1 + '"/>' +
          '<stop offset="52%" stop-color="' + c2 + '"/>' +
          '<stop offset="100%" stop-color="' + c3 + '"/>' +
        '</linearGradient>' +
        '<linearGradient id="' + uid + '_r" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="' + r1 + '"/>' +
          '<stop offset="100%" stop-color="' + r2 + '"/>' +
        '</linearGradient>' +
      '</defs>' +
      // Dải ruy-băng lụa đuôi én phía trên
      '<polygon points="34,6 54,6 62,36 44,36" fill="url(#' + uid + '_r)" stroke="#fde68a" stroke-width="1.5"/>' +
      '<polygon points="86,6 66,6 58,36 76,36" fill="url(#' + uid + '_r)" stroke="#fde68a" stroke-width="1.5"/>' +
      '<rect x="44" y="29" width="32" height="7" rx="3.5" fill="' + c1 + '" stroke="' + c3 + '" stroke-width="1.5"/>' +
      // Vành huy chương nổi khối kim loại
      tia +
      '<circle cx="60" cy="64" r="34" fill="url(#' + uid + '_g)" stroke="' + c3 + '" stroke-width="3"/>' +
      '<circle cx="60" cy="64" r="27" fill="' + c2 + '" stroke="' + c1 + '" stroke-width="2.5"/>' +
      // Ánh sáng phản chiếu trên mặt huy chương
      '<path d="M39,52 A26,26 0 0,1 81,52 Q60,60 39,52 Z" fill="#ffffff" opacity="' + (daMo ? "0.28" : "0.08") + '"/>' +
      sym +
      // Ngôi sao nhỏ đính chân huy chương
      (daMo ? '<polygon points="60,92 62.5,98 69,98.5 64,102.5 65.5,109 60,105.5 54.5,109 56,102.5 51,98.5 57.5,98" fill="' + c1 + '" stroke="' + c3 + '" stroke-width="1.2"/>' : '') +
      '</svg>';
  }

  // Vẽ 10 Bé Thú Cưng SVG sắc nét + Tiến hóa 5 cấp + Phụ kiện thời trang từ Huân Chương!
  function vePetSvg(pet, cap, size, phuKien) {
    var w = size || 84;
    var pk = phuKien || "khong";
    var ears = "";
    if (pet.loai === "rabbit") {
      ears = '<ellipse cx="44" cy="24" rx="9" ry="22" fill="' + pet.mau1 + '" stroke="' + pet.tai + '" stroke-width="3"/>' +
             '<ellipse cx="76" cy="24" rx="9" ry="22" fill="' + pet.mau1 + '" stroke="' + pet.tai + '" stroke-width="3"/>';
    } else if (pet.loai === "unicorn" || pet.loai === "galaxy_unicorn") {
      var hornCol = pet.loai === "galaxy_unicorn" ? "#67e8f9" : "#fde047";
      ears = '<polygon points="60,2 51,32 69,32" fill="' + hornCol + '" stroke="#f59e0b" stroke-width="2.5"/>' +
             '<polygon points="32,36 42,16 52,34" fill="' + pet.mau1 + '" stroke="' + pet.tai + '" stroke-width="3"/>' +
             '<polygon points="88,36 78,16 68,34" fill="' + pet.mau1 + '" stroke="' + pet.tai + '" stroke-width="3"/>' +
             (pet.loai === "galaxy_unicorn" ? '<circle cx="60" cy="4" r="4" fill="#fde047"/><circle cx="24" cy="44" r="3" fill="#67e8f9"/><circle cx="96" cy="44" r="3" fill="#fde047"/>' : '');
    } else if (pet.loai === "dragon" || pet.loai === "phoenix" || pet.loai === "ice_dragon") {
      var wingC = pet.loai === "ice_dragon" ? "#38bdf8" : pet.tai;
      var hornC = pet.loai === "ice_dragon" ? "#e0f2fe" : "#fde047";
      ears = '<path d="M22,68 Q2,38 14,88 Z" fill="' + wingC + '" stroke="#fff" stroke-width="1.5"/><path d="M98,68 Q118,38 106,88 Z" fill="' + wingC + '" stroke="#fff" stroke-width="1.5"/>' +
             '<polygon points="36,34 42,12 52,32" fill="' + hornC + '" stroke="' + wingC + '" stroke-width="1.5"/><polygon points="84,34 78,12 68,32" fill="' + hornC + '" stroke="' + wingC + '" stroke-width="1.5"/>';
    } else if (pet.loai === "panda") {
      ears = '<circle cx="34" cy="34" r="12" fill="#0f172a"/><circle cx="86" cy="34" r="12" fill="#0f172a"/>';
    } else if (pet.loai === "penguin") {
      ears = '<ellipse cx="24" cy="70" rx="8" ry="18" transform="rotate(20 24 70)" fill="#1d4ed8"/><ellipse cx="96" cy="70" rx="8" ry="18" transform="rotate(-20 96 70)" fill="#1d4ed8"/>';
    } else if (pet.loai === "lion") {
      ears = '<circle cx="60" cy="64" r="44" fill="#d97706" stroke="#92400e" stroke-width="3"/>' +
             '<circle cx="35" cy="34" r="10" fill="#fde047" stroke="#b45309" stroke-width="2.5"/><circle cx="85" cy="34" r="10" fill="#fde047" stroke="#b45309" stroke-width="2.5"/>';
    } else {
      ears = '<polygon points="28,44 38,16 54,34" fill="' + pet.tai + '"/><polygon points="92,44 82,16 66,34" fill="' + pet.tai + '"/>';
    }

    var aura = cap >= 6
      ? '<circle cx="60" cy="64" r="57" fill="none" stroke="#38bdf8" stroke-width="4" stroke-dasharray="9 4"/><circle cx="60" cy="64" r="51" fill="none" stroke="#e879f9" stroke-width="3" stroke-dasharray="6 4"/><circle cx="60" cy="64" r="45" fill="none" stroke="#fde047" stroke-width="2" stroke-dasharray="4 4"/>'
      : (cap >= 5
        ? '<circle cx="60" cy="64" r="56" fill="none" stroke="#e879f9" stroke-width="3.5" stroke-dasharray="7 4"/><circle cx="60" cy="64" r="50" fill="none" stroke="#fde047" stroke-width="2.5" stroke-dasharray="5 5"/>'
        : (cap >= 3 ? '<circle cx="60" cy="64" r="54" fill="none" stroke="#fde047" stroke-width="3" stroke-dasharray="6 5"/>' : ""));

    // Cánh thiên thần (Cấp 4+ hoặc phụ kiện)
    var wings = (cap >= 4 || pk === "canh_thien_than")
      ? '<path d="M24,62 Q4,38 12,72 Q16,82 28,74 Z" fill="#fff" stroke="#38bdf8" stroke-width="2"/><path d="M96,62 Q116,38 108,72 Q104,82 92,74 Z" fill="#fff" stroke="#38bdf8" stroke-width="2"/>'
      : "";
    // Áo choàng anh hùng
    var cape = pk === "ao_choang"
      ? '<path d="M26,76 Q14,104 38,108 L82,108 Q106,104 94,76 Z" fill="#dc2626" stroke="#fde047" stroke-width="2.5"/>'
      : "";
    // Vương miện (Cấp 2+ hoặc Vương miện Kim Cương)
    var crown = "";
    if (pk === "vuong_mien_kc" || cap >= 5) {
      crown = '<polygon points="42,29 48,10 60,20 72,10 78,29" fill="#38bdf8" stroke="#fde047" stroke-width="2.5"/><polygon points="60,8 65,16 60,22 55,16" fill="#f5d0fe"/>';
    } else if (cap >= 2) {
      crown = '<polygon points="46,28 52,14 60,22 68,14 74,28" fill="#fde047" stroke="#b45309" stroke-width="2"/>';
    }
    var noDo = pk === "no_do"
      ? '<polygon points="60,96 46,89 46,103" fill="#ec4899" stroke="#9d174d" stroke-width="1.5"/><polygon points="60,96 74,89 74,103" fill="#ec4899" stroke="#9d174d" stroke-width="1.5"/><circle cx="60" cy="96" r="4" fill="#fde047"/>'
      : "";
    var kinh = pk === "kinh_sao"
      ? '<rect x="33" y="52" width="22" height="14" rx="5" fill="#0f172a" stroke="#fde047" stroke-width="2.2"/><rect x="65" y="52" width="22" height="14" rx="5" fill="#0f172a" stroke="#fde047" stroke-width="2.2"/><line x1="55" y1="58" x2="65" y2="58" stroke="#fde047" stroke-width="2.5"/>'
      : "";
    var matGautruc = pet.loai === "panda"
      ? '<ellipse cx="45" cy="60" rx="10" ry="8" fill="#0f172a"/><ellipse cx="75" cy="60" rx="10" ry="8" fill="#0f172a"/>'
      : "";
    var mom = pet.loai === "penguin"
      ? '<polygon points="54,68 66,68 60,77" fill="#f97316"/>'
      : '<path d="M52,72 Q60,80 68,72" fill="none" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>';

    var kiemSao = pk === "kiem_anh_sao"
      ? '<g transform="translate(96,76) rotate(22)"><polygon points="0,-28 5,-18 3,6 -3,6 -5,-18" fill="#e0f2fe" stroke="#0284c7" stroke-width="1.5"/><rect x="-8" y="4" width="16" height="5" rx="2" fill="#facc15" stroke="#b45309" stroke-width="1.2"/><rect x="-2.5" y="9" width="5" height="10" rx="2" fill="#1e3a8a"/><circle cx="0" cy="-29" r="3.5" fill="#fde047"/></g>'
      : "";
    var sieuXe = pk === "sieu_xe_mini"
      ? '<g transform="translate(18,92)"><path d="M4,14 L10,6 L28,4 L42,10 L46,16 H2 Z" fill="#ef4444" stroke="#fff" stroke-width="1.5"/><path d="M14,7 L27,6 L34,11 H12 Z" fill="#38bdf8"/><circle cx="13" cy="17" r="4.5" fill="#111827" stroke="#fde047" stroke-width="1.4"/><circle cx="36" cy="17" r="4.5" fill="#111827" stroke="#fde047" stroke-width="1.4"/></g>'
      : "";

    return '<svg class="ll-pet-anim" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="' + w + '" height="' + w + '">' +
      aura + cape + wings + ears +
      '<circle cx="60" cy="66" r="36" fill="' + pet.mau1 + '" stroke="' + pet.mau2 + '" stroke-width="4"/>' +
      '<ellipse cx="60" cy="80" rx="22" ry="14" fill="#fff" fill-opacity="0.5"/>' +
      crown + matGautruc +
      '<circle cx="46" cy="60" r="6" fill="#1e293b"/><circle cx="74" cy="60" r="6" fill="#1e293b"/>' +
      '<circle cx="48" cy="58" r="2.2" fill="#fff"/><circle cx="76" cy="58" r="2.2" fill="#fff"/>' +
      kinh +
      '<ellipse cx="36" cy="70" rx="6" ry="3.5" fill="#fda4af"/><ellipse cx="84" cy="70" rx="6" ry="3.5" fill="#fda4af"/>' +
      mom + noDo + kiemSao + sieuXe +
      '</svg>';
  }

  function demThuongChoNhan(be) {
    var st = docPetState(be);
    var res = tinhDanhSachHuanChuong(be);
    var dem = 0;
    for (var i = 0; i < res.ds.length; i++) {
      if (res.ds[i].dat && !st.da_nhan_hc[res.ds[i].id]) dem++;
    }
    return { choNhan: dem, daDat: res.daDat, tong: res.ds.length, res: res };
  }

  // ==================== VÒNG QUAY MAY MẮN SIÊU RƯƠNG ====================
  function moVongQuayModal() {
    var old = document.getElementById("ll-modal-vong-quay");
    if (old) old.parentNode.removeChild(old);
    var st = docPetState(BE);
    var hn = homNay();
    var k = thongKeBe(BE);
    var luotThuongHoc = Math.floor((k.dungHomNay || 0) / 10);
    var daQuaySo = (st.ngay_quay === hn ? 1 : 0) + (st.quay_them[hn] || 0);
    var conLuot = Math.max(0, (1 + Math.min(3, luotThuongHoc)) - daQuaySo);

    var wrap = document.createElement("div");
    wrap.id = "ll-modal-vong-quay";
    wrap.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;z-index:99998;background:rgba(15,23,42,.82);display:flex;align-items:center;justify-content:center;padding:12px;font-family:'Baloo 2',system-ui,sans-serif;";

    var segs = O_VONG_QUAY.map(function (o, i) {
      var a1 = (i * 45 - 90) * Math.PI / 180, a2 = ((i + 1) * 45 - 90) * Math.PI / 180;
      var x1 = 130 + 116 * Math.cos(a1), y1 = 130 + 116 * Math.sin(a1);
      var x2 = 130 + 116 * Math.cos(a2), y2 = 130 + 116 * Math.sin(a2);
      var mid = (i * 45 + 22.5 - 90) * Math.PI / 180;
      var tx = 130 + 75 * Math.cos(mid), ty = 130 + 75 * Math.sin(mid);
      return '<path d="M130,130 L' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' A116,116 0 0,1 ' + x2.toFixed(1) + ',' + y2.toFixed(1) + ' Z" fill="' + o.mau + '" stroke="#fff" stroke-width="3"/>' +
             '<text x="' + tx.toFixed(1) + '" y="' + ty.toFixed(1) + '" text-anchor="middle" dominant-baseline="middle" fill="#fff" font-size="11" font-weight="800">' + o.nhan + '</text>';
    }).join("");
    var den = "";
    for (var d0 = 0; d0 < 16; d0++) {
      var ad = d0 * Math.PI / 8;
      den += '<circle cx="' + (130 + 123 * Math.cos(ad)).toFixed(1) + '" cy="' + (130 + 123 * Math.sin(ad)).toFixed(1) + '" r="4" fill="' + (d0 % 2 === 0 ? "#fde047" : "#ffffff") + '"/>';
    }

    var ruongSvg = '<svg viewBox="0 0 64 52" width="44" height="36" style="vertical-align:middle;margin-right:6px;"><defs><linearGradient id="rg1" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#fef08a"/><stop offset="50%" stop-color="#f59e0b"/><stop offset="100%" stop-color="#92400e"/></linearGradient><linearGradient id="rg2" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#e0f2fe"/><stop offset="55%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0369a1"/></linearGradient></defs><rect x="6" y="18" width="52" height="28" rx="6" fill="url(#rg2)" stroke="#fef08a" stroke-width="3"/><path d="M6,20 Q32,4 58,20 Z" fill="url(#rg1)" stroke="#fff" stroke-width="2"/><rect x="26" y="20" width="12" height="14" rx="3" fill="url(#rg1)" stroke="#78350f" stroke-width="1.5"/><circle cx="32" cy="27" r="2.6" fill="#0f172a"/><polygon points="32,2 35,9 42,10 36,14 38,20 32,16 26,20 28,14 22,10 29,9" fill="#fde047"/></svg>';
    wrap.innerHTML =
      '<div style="background:#0f172a;color:#fff;max-width:460px;width:100%;border-radius:26px;padding:20px;border:3px solid #fde047;text-align:center;box-shadow:0 12px 0 rgba(0,0,0,.35);">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
          '<h3 style="margin:0;color:#fde047;font-size:20px;display:flex;align-items:center;">' + ruongSvg + 'Vòng Quay Siêu Rương</h3>' +
          '<button id="ll-dong-vq" style="border:none;background:#ef4444;color:#fff;font-weight:800;border-radius:10px;padding:6px 12px;cursor:pointer;">Đóng</button>' +
        '</div>' +
        '<div style="display:flex;justify-content:center;gap:8px;margin-bottom:8px;">' +
          '<button id="ll-vq-lucie" style="display:inline-flex;align-items:center;gap:6px;border:2px solid ' + (BE === "lucie" ? "#fde047" : "#475569") + ';background:#ec4899;color:#fff;font-weight:800;border-radius:12px;padding:4px 12px 4px 5px;cursor:pointer;"><img src="/img/lucie-3d.jpg" alt="" style="width:28px;height:28px;border-radius:50%;object-fit:cover;border:2px solid #fff;">Lucie (' + docXu("lucie") + ' xu)</button>' +
          '<button id="ll-vq-lucas" style="display:inline-flex;align-items:center;gap:6px;border:2px solid ' + (BE === "lucas" ? "#fde047" : "#475569") + ';background:#0284c7;color:#fff;font-weight:800;border-radius:12px;padding:4px 12px 4px 5px;cursor:pointer;"><img src="/img/lucas-3d.jpg" alt="" style="width:28px;height:28px;border-radius:50%;object-fit:cover;border:2px solid #fff;">Lucas (' + docXu("lucas") + ' xu)</button>' +
        '</div>' +
        '<div style="font-size:13px;color:#93c5fd;font-weight:700;margin-bottom:4px;">Hôm nay bé còn <b style="color:#fde047;">' + conLuot + ' lượt quay</b> (Mỗi 10 câu đúng thưởng thêm 1 lượt!)</div>' +
        '<div style="position:relative;width:260px;height:260px;margin:8px auto;">' +
          '<div style="position:absolute;top:-8px;left:50%;transform:translateX(-50%);width:0;height:0;border-left:13px solid transparent;border-right:13px solid transparent;border-top:24px solid #fde047;z-index:5;"></div>' +
          '<svg id="ll-wheel-svg" viewBox="0 0 260 260" width="260" height="260" style="transition:transform 3.4s cubic-bezier(.17,.67,.12,.99);"><circle cx="130" cy="130" r="127" fill="#1e1b4b" stroke="#f59e0b" stroke-width="4"/>' + den + segs + '<circle cx="130" cy="130" r="24" fill="#0f172a" stroke="#fde047" stroke-width="4"/><text x="130" y="134" text-anchor="middle" fill="#fde047" font-size="14" font-weight="900">★</text></svg>' +
        '</div>' +
        '<div id="ll-vq-kq" style="min-height:24px;font-weight:800;color:#34d399;margin:8px 0;">' + (conLuot > 0 ? "Quay ngay để săn Rương +50 xu CIECAS!" : "Giải thêm 10 câu đúng hôm nay để nhận thêm lượt quay nhé!") + '</div>' +
        '<button id="ll-nut-quay" ' + (conLuot <= 0 ? "disabled" : "") + ' style="width:100%;padding:12px;border:none;border-radius:14px;background:' + (conLuot <= 0 ? "#475569" : "linear-gradient(135deg,#fde047,#f59e0b)") + ';color:#0f172a;font-weight:900;font-size:17px;cursor:pointer;box-shadow:' + (conLuot <= 0 ? "none" : "0 4px 0 #b45309") + ';">' + (conLuot <= 0 ? "Hết lượt quay hiện tại" : "QUAY NGAY! (" + conLuot + " lượt)") + '</button>' +
      '</div>';

    wrap.addEventListener("click", function (e) { if (e.target === wrap) wrap.parentNode.removeChild(wrap); });
    document.body.appendChild(wrap);
    document.getElementById("ll-dong-vq").onclick = function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); };
    document.getElementById("ll-vq-lucie").onclick = function () { BE = "lucie"; localStorage.setItem("ll_be_hien_tai", "lucie"); capNhatPetMini(); moVongQuayModal(); };
    document.getElementById("ll-vq-lucas").onclick = function () { BE = "lucas"; localStorage.setItem("ll_be_hien_tai", "lucas"); capNhatPetMini(); moVongQuayModal(); };

    var nut = document.getElementById("ll-nut-quay");
    if (nut && conLuot > 0) {
      nut.onclick = function () {
        nut.disabled = true;
        var winIdx = Math.floor(Math.random() * O_VONG_QUAY.length);
        var deg = 360 * 5 + (360 - (winIdx * 45 + 22.5));
        document.getElementById("ll-wheel-svg").style.transform = "rotate(" + deg + "deg)";
        setTimeout(function () {
          var prize = O_VONG_QUAY[winIdx];
          doiXu(BE, prize.xu, "Vòng Quay Siêu Rương");
          if (st.ngay_quay !== hn) st.ngay_quay = hn;
          else st.quay_them[hn] = (st.quay_them[hn] || 0) + 1;
          luuPetState(BE, st);
          phatTiengVui();
          banPhaoHoa();
          document.getElementById("ll-vq-kq").textContent = "🎉 CHÚC MỪNG! Bé nhận được +" + prize.xu + " xu CIECAS!";
          nut.textContent = "Đã nhận +" + prize.xu + " CIECAS!";
          capNhatPetMini();
        }, 3500);
      };
    }
  }

  // ==================== NHÀ THÚ CƯNG + KỆ HUÂN HUY CHƯƠNG VINH DANH ====================
  function moTuThuCungModal(tabMacDinh) {
    if (tabMacDinh) TAB_HIEN_TAI = tabMacDinh;
    var old = document.getElementById("ll-modal-pet");
    if (old) old.parentNode.removeChild(old);
    var st = docPetState(BE);
    var xu = docXu(BE);
    var petHien = timPet(st.dang_chon);
    var capHien = st.cap[petHien.id] || 1;
    var hcInfo = demThuongChoNhan(BE);
    var capLabel = { 1: "Cấp 1 · Sơ Sinh", 2: "Cấp 2 · Siêu Nhí", 3: "Cấp 3 · Hiệp Sĩ", 4: "Cấp 4 · Hoàng Gia", 5: "Cấp 5 · Thần Thoại", 6: "Cấp 6 · Thần Thú Vũ Trụ" };
    var giaCap = { 1: 10, 2: 15, 3: 25, 4: 40, 5: 65 };

    // Chọn tối đa 5 Huân Huy Chương đẹp nhất bé đã đạt để trưng bày ngay trên sân khấu thú cưng!
    var topHc = [];
    for (var ti = hcInfo.res.ds.length - 1; ti >= 0; ti--) {
      if (hcInfo.res.ds[ti].dat) {
        topHc.push(hcInfo.res.ds[ti]);
        if (topHc.length >= 5) break;
      }
    }
    var keVinhDanhHtml = topHc.length
      ? topHc.map(function (h) {
          return '<div title="' + h.ten + '" style="text-align:center;width:62px;">' + veHuanChuongSvg(h, 54, true) + '<div style="font-size:10px;color:#fef08a;font-weight:800;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + h.ten.replace(/^Huân Chương |^Huy Chương /i, "") + '</div></div>';
        }).join("")
      : '<div style="font-size:13px;color:#cbd5e1;padding:12px 6px;">Chơi game và trả lời đúng câu hỏi để sưu tầm <b>20 Huân Huy Chương</b> sáng lấp lánh đặt lên kệ này nhé!</div>';

    // Nội dung từng tab
    var tabBody = "";
    if (TAB_HIEN_TAI === "huan_chuong") {
      tabBody = '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(178px,1fr));gap:10px;">' +
        hcInfo.res.ds.map(function (h) {
          var b = BAC_HC[h.bac] || BAC_HC.vang;
          var daNhan = !!st.da_nhan_hc[h.id];
          var pct = Math.min(100, Math.round((h.hien / h.muc) * 100));
          var nutHtml = "";
          if (h.dat && !daNhan) {
            nutHtml = '<button data-claim="' + h.id + '" class="ll-hc-pulse" style="width:100%;padding:7px;border:0;border-radius:10px;background:linear-gradient(135deg,#fde047,#f59e0b);color:#1e1b4b;font-weight:900;font-size:12px;cursor:pointer;box-shadow:0 3px 0 #b45309;">🎁 NHẬN +' + h.xu + ' XU!</button>';
          } else if (h.dat && daNhan) {
            nutHtml = '<div style="padding:5px;border-radius:10px;background:rgba(16,185,129,.22);border:1px solid #34d399;color:#6ee7b7;font-weight:800;font-size:11px;">✓ ĐÃ VINH DANH (+' + h.xu + ' xu)</div>';
          } else {
            nutHtml = '<div style="background:#0f172a;border-radius:999px;height:10px;overflow:hidden;border:1px solid #334155;margin-bottom:4px;"><div style="height:100%;width:' + pct + '%;background:linear-gradient(90deg,#38bdf8,#facc15);"></div></div>' +
                      '<div style="font-size:11px;color:#94a3b8;font-weight:700;">Tiến độ: ' + Math.min(h.hien, h.muc) + '/' + h.muc + ' · Thưởng +' + h.xu + ' xu</div>';
          }
          return '<div style="background:' + (h.dat ? "linear-gradient(180deg,#1e1b4b,#0f172a)" : "#1e293b") + ';border:2px solid ' + (h.dat ? b.c1 : "#334155") + ';border-radius:18px;padding:10px;text-align:center;">' +
            '<div style="display:inline-block;font-size:10px;font-weight:900;padding:2px 8px;border-radius:999px;background:' + (h.dat ? b.c2 : "#334155") + ';color:#fff;margin-bottom:4px;">Bậc ' + b.ten + '</div>' +
            '<div>' + veHuanChuongSvg(h, 78, h.dat) + '</div>' +
            '<div style="font-weight:900;font-size:13px;color:' + (h.dat ? "#fde047" : "#cbd5e1") + ';margin-top:2px;">' + h.ten + '</div>' +
            '<div style="font-size:11px;color:#94a3b8;min-height:28px;margin:3px 0 6px;">' + h.moTa + '</div>' +
            nutHtml + '</div>';
        }).join("") + '</div>';
    } else if (TAB_HIEN_TAI === "thu_cung") {
      tabBody = '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:10px;">' +
        PETS.map(function (p) {
          var daCo = st.da_mua.indexOf(p.id) !== -1 || p.gia === 0;
          var dangChon = st.dang_chon === p.id;
          var cap = st.cap[p.id] || 1;
          var gCap = giaCap[cap] || 20;
          var btn = dangChon
            ? (cap < 6
                ? '<button data-feed="' + p.id + '" style="width:100%;padding:7px;border:none;border-radius:10px;background:linear-gradient(135deg,#fde047,#f59e0b);color:#0f172a;font-weight:900;cursor:pointer;">⭐ Tiến hóa Cấp ' + (cap + 1) + ' (' + gCap + ' xu)</button>'
                : '<button disabled style="width:100%;padding:7px;border:none;border-radius:10px;background:#10b981;color:#fff;font-weight:900;">👑 Tối đa Cấp 6 Vũ Trụ!</button>')
            : daCo
              ? '<button data-pick="' + p.id + '" style="width:100%;padding:7px;border:none;border-radius:10px;background:#38bdf8;color:#0f172a;font-weight:800;cursor:pointer;">Dẫn đi chơi</button>'
              : '<button data-buy="' + p.id + '" style="width:100%;padding:7px;border:none;border-radius:10px;background:' + (xu >= p.gia ? "#ec4899" : "#475569") + ';color:#fff;font-weight:800;cursor:pointer;">Nhận nuôi ' + p.gia + ' xu</button>';

          return '<div style="background:#1e293b;border:2px solid ' + (dangChon ? "#fde047" : p.mau2) + ';border-radius:16px;padding:10px;text-align:center;">' +
            vePetSvg(p, cap, 76, dangChon ? st.phu_kien : "khong") +
            '<div style="font-weight:800;font-size:13px;color:#fde047;">' + p.ten + '</div>' +
            '<div style="font-size:11px;color:#cbd5e1;margin:3px 0 7px;">' + (daCo ? (capLabel[cap] || "Cấp 1") : "Chưa nhận nuôi") + '</div>' +
            btn + '</div>';
        }).join("") + '</div>';
    } else {
      tabBody = '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:10px;">' +
        PHU_KIEN.map(function (pk) {
          var mo = hcInfo.daDat >= pk.canHc;
          var dangDeo = st.phu_kien === pk.id;
          return '<div style="background:#1e293b;border:2px solid ' + (dangDeo ? "#fde047" : (mo ? "#38bdf8" : "#334155")) + ';border-radius:16px;padding:12px;text-align:center;">' +
            '<div style="font-size:34px;margin-bottom:4px;">' + pk.icon + '</div>' +
            '<div style="font-weight:900;font-size:14px;color:#fde047;">' + pk.ten + '</div>' +
            '<div style="font-size:11px;color:#94a3b8;margin:4px 0 8px;">' + (pk.canHc === 0 ? "Mặc định" : "Cần " + pk.canHc + " Huân Chương") + '</div>' +
            (dangDeo
              ? '<button disabled style="width:100%;padding:7px;border:0;border-radius:10px;background:#10b981;color:#fff;font-weight:800;">Đang đeo ✓</button>'
              : mo
                ? '<button data-wear="' + pk.id + '" style="width:100%;padding:7px;border:0;border-radius:10px;background:#38bdf8;color:#0f172a;font-weight:900;cursor:pointer;">Đeo cho Thú Cưng</button>'
                : '<button disabled style="width:100%;padding:7px;border:0;border-radius:10px;background:#334155;color:#94a3b8;font-weight:800;">🔒 Đạt ' + hcInfo.daDat + '/' + pk.canHc + '</button>') +
            '</div>';
        }).join("") + '</div>';
    }

    var wrap = document.createElement("div");
    wrap.id = "ll-modal-pet";
    wrap.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;z-index:99998;background:rgba(10,15,34,.86);display:flex;align-items:center;justify-content:center;padding:10px;font-family:'Baloo 2',system-ui,sans-serif;";
    wrap.innerHTML =
      '<div style="background:#0f172a;color:#fff;max-width:960px;width:100%;max-height:92vh;overflow:auto;border-radius:26px;padding:16px 18px;border:3px solid #facc15;box-shadow:0 12px 0 rgba(0,0,0,.4);">' +
        // Header chọn bé (kèm chân dung 3D Pixar giống hệt 2 con)
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">' +
          '<div style="display:flex;align-items:center;gap:10px;">' +
            '<img src="/img/' + BE + '-3d.jpg" alt="" style="width:52px;height:52px;border-radius:50%;object-fit:cover;border:3px solid ' + (BE === "lucie" ? "#f472b6" : "#38bdf8") + ';box-shadow:0 3px 0 rgba(0,0,0,.35);">' +
            '<div><h3 style="margin:0;color:#fde047;font-size:21px;">🏅 Nhà Thú Cưng &amp; Tủ Huân Huy Chương</h3>' +
            '<div style="font-size:13.5px;color:#34d399;font-weight:800;">' + (BE === "lucie" ? "Lucie (Lớp 3)" : "Lucas (Lớp 1)") + ' · 💰 ' + xu + ' xu CIECAS · 🏅 ' + hcInfo.daDat + '/' + hcInfo.tong + ' Huân Chương</div></div>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">' +
            '<button id="ll-pet-lucie" style="display:inline-flex;align-items:center;gap:6px;border:2px solid ' + (BE === "lucie" ? "#fde047" : "#475569") + ';background:#ec4899;color:#fff;font-weight:800;border-radius:12px;padding:4px 12px 4px 5px;cursor:pointer;"><img src="/img/lucie-3d.jpg" alt="" style="width:26px;height:26px;border-radius:50%;object-fit:cover;border:2px solid #fff;">Lucie</button>' +
            '<button id="ll-pet-lucas" style="display:inline-flex;align-items:center;gap:6px;border:2px solid ' + (BE === "lucas" ? "#fde047" : "#475569") + ';background:#0284c7;color:#fff;font-weight:800;border-radius:12px;padding:4px 12px 4px 5px;cursor:pointer;"><img src="/img/lucas-3d.jpg" alt="" style="width:26px;height:26px;border-radius:50%;object-fit:cover;border:2px solid #fff;">Lucas</button>' +
            '<button id="ll-dong-pet" style="border:none;background:#ef4444;color:#fff;font-weight:800;border-radius:10px;padding:7px 13px;cursor:pointer;">Đóng</button>' +
          '</div>' +
        '</div>' +

        // Sân khấu chính: Thú cưng đang nuôi + Kệ trưng bày Huân Huy Chương lấp lánh ngay bên cạnh!
        '<div style="display:flex;align-items:center;justify-content:space-between;gap:14px;flex-wrap:wrap;background:linear-gradient(135deg,#1e1b4b,#312e81 55%,#1e3a8a);border:2px solid #818cf8;border-radius:20px;padding:12px 16px;margin-bottom:12px;">' +
          '<div style="display:flex;align-items:center;gap:12px;">' +
            '<div style="background:rgba(255,255,255,.1);border-radius:50%;padding:4px;border:2px solid #fde047;">' + vePetSvg(petHien, capHien, 92, st.phu_kien) + '</div>' +
            '<div>' +
              '<div style="font-size:18px;font-weight:900;color:#fde047;">' + petHien.ten + '</div>' +
              '<div style="font-size:12.5px;color:#e0e7ff;font-weight:700;margin-bottom:6px;">' + (capLabel[capHien] || "Cấp 1") + ' · ❤️ ' + (st.vuot_ve || 0) + ' lượt vuốt ve</div>' +
              '<div style="display:flex;gap:6px;flex-wrap:wrap;">' +
                '<button id="ll-pet-hug" type="button" style="border:0;border-radius:999px;padding:5px 12px;background:#ec4899;color:#fff;font-weight:800;font-size:12px;cursor:pointer;">❤️ Vuốt ve</button>' +
                (capHien < 6 ? '<button data-feed="' + petHien.id + '" type="button" style="border:0;border-radius:999px;padding:5px 12px;background:#facc15;color:#1e1b4b;font-weight:900;font-size:12px;cursor:pointer;">⭐ Tiến hóa (' + (giaCap[capHien] || 20) + ' xu)</button>' : '<span style="padding:5px 10px;border-radius:999px;background:#10b981;color:#fff;font-weight:800;font-size:12px;">👑 Cấp 6 Thần Thú Vũ Trụ</span>') +
              '</div>' +
            '</div>' +
          '</div>' +
          '<div style="flex:1;min-width:250px;background:rgba(15,23,42,.55);border:1.5px solid rgba(250,204,21,.45);border-radius:16px;padding:8px 12px;">' +
            '<div style="font-size:12px;font-weight:900;color:#fde047;margin-bottom:4px;display:flex;justify-content:space-between;"><span>🏆 KỆ HUÂN HUY CHƯƠNG VINH DANH</span><span>' + hcInfo.daDat + '/20</span></div>' +
            '<div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;">' + keVinhDanhHtml + '</div>' +
          '</div>' +
        '</div>' +

        // 3 Tab điều hướng rõ nét chuẩn TV LG
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">' +
          '<button data-tab="huan_chuong" style="flex:1;min-width:150px;padding:9px 12px;border-radius:14px;border:2px solid ' + (TAB_HIEN_TAI === "huan_chuong" ? "#fde047" : "#334155") + ';background:' + (TAB_HIEN_TAI === "huan_chuong" ? "#b45309" : "#1e293b") + ';color:#fff;font-weight:900;font-size:14px;cursor:pointer;">🏅 Tủ Huân Huy Chương (' + hcInfo.daDat + '/20)' + (hcInfo.choNhan > 0 ? ' · 🎁' + hcInfo.choNhan : '') + '</button>' +
          '<button data-tab="thu_cung" style="flex:1;min-width:150px;padding:9px 12px;border-radius:14px;border:2px solid ' + (TAB_HIEN_TAI === "thu_cung" ? "#fde047" : "#334155") + ';background:' + (TAB_HIEN_TAI === "thu_cung" ? "#0369a1" : "#1e293b") + ';color:#fff;font-weight:900;font-size:14px;cursor:pointer;">🐾 12 Bé Thú Cưng (' + st.da_mua.length + '/' + PETS.length + ')</button>' +
          '<button data-tab="phu_kien" style="flex:1;min-width:150px;padding:9px 12px;border-radius:14px;border:2px solid ' + (TAB_HIEN_TAI === "phu_kien" ? "#fde047" : "#334155") + ';background:' + (TAB_HIEN_TAI === "phu_kien" ? "#7c3aed" : "#1e293b") + ';color:#fff;font-weight:900;font-size:14px;cursor:pointer;">👑 8 Phụ Kiện Ultra-HD</button>' +
        '</div>' +

        tabBody +
      '</div>';

    wrap.addEventListener("click", function (e) {
      if (e.target === wrap) { wrap.parentNode.removeChild(wrap); return; }
      var el = e.target;
      while (el && el !== wrap && !el.getAttribute("data-tab") && !el.getAttribute("data-pick") && !el.getAttribute("data-buy") && !el.getAttribute("data-feed") && !el.getAttribute("data-claim") && !el.getAttribute("data-wear")) {
        el = el.parentNode;
      }
      if (!el || el === wrap) return;
      var tab = el.getAttribute("data-tab");
      var pick = el.getAttribute("data-pick");
      var buy = el.getAttribute("data-buy");
      var feed = el.getAttribute("data-feed");
      var claim = el.getAttribute("data-claim");
      var wear = el.getAttribute("data-wear");

      if (tab) {
        TAB_HIEN_TAI = tab; moTuThuCungModal();
      } else if (pick) {
        st.dang_chon = pick; luuPetState(BE, st); capNhatPetMini(); moTuThuCungModal();
      } else if (wear) {
        st.phu_kien = wear; luuPetState(BE, st); phatTiengVui(); capNhatPetMini(); moTuThuCungModal();
      } else if (claim) {
        var found = null;
        for (var ci = 0; ci < hcInfo.res.ds.length; ci++) if (hcInfo.res.ds[ci].id === claim) found = hcInfo.res.ds[ci];
        if (found && found.dat && !st.da_nhan_hc[claim]) {
          st.da_nhan_hc[claim] = homNay();
          luuPetState(BE, st);
          doiXu(BE, found.xu, "Huân chương: " + found.ten);
          phatTiengVui(); banPhaoHoa(); capNhatPetMini(); capNhatBadgeNut(); moTuThuCungModal();
        }
      } else if (buy) {
        var p = timPet(buy);
        if (docXu(BE) < p.gia) { alert("Bé cần thêm " + (p.gia - docXu(BE)) + " xu CIECAS nhé!"); return; }
        doiXu(BE, -p.gia, "Nhận nuôi " + p.ten);
        if (st.da_mua.indexOf(p.id) === -1) st.da_mua.push(p.id);
        st.cap[p.id] = 1; st.dang_chon = p.id; luuPetState(BE, st);
        phatTiengVui(); banPhaoHoa(); capNhatPetMini(); moTuThuCungModal();
      } else if (feed) {
        var curC = st.cap[feed] || 1;
        var cost = giaCap[curC] || 20;
        if (docXu(BE) < cost) { alert("Bé cần " + cost + " xu CIECAS để cho thú cưng tiến hóa Cấp " + (curC + 1) + " nhé!"); return; }
        doiXu(BE, -cost, "Tiến hóa thú cưng Cấp " + (curC + 1));
        st.cap[feed] = Math.min(6, curC + 1);
        luuPetState(BE, st);
        phatTiengVui(); banPhaoHoa(); capNhatPetMini(); moTuThuCungModal();
      }
    });

    document.body.appendChild(wrap);
    document.getElementById("ll-dong-pet").onclick = function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); };
    document.getElementById("ll-pet-lucie").onclick = function () { BE = "lucie"; localStorage.setItem("ll_be_hien_tai", "lucie"); capNhatPetMini(); moTuThuCungModal(); };
    document.getElementById("ll-pet-lucas").onclick = function () { BE = "lucas"; localStorage.setItem("ll_be_hien_tai", "lucas"); capNhatPetMini(); moTuThuCungModal(); };
    var hug = document.getElementById("ll-pet-hug");
    if (hug) hug.onclick = function () {
      st.vuot_ve = (st.vuot_ve || 0) + 1;
      luuPetState(BE, st);
      phatTiengVui();
      moTuThuCungModal();
    };
  }

  function capNhatPetMini() {
    var laTrangChu = (location.pathname === "/" || /\/index\.html$/i.test(location.pathname)) && location.pathname.indexOf("/games/") === -1;
    if (!laTrangChu || window.innerWidth < 680) return;
    try { if (sessionStorage.getItem("ll_an_pet_mini") === "1") return; } catch (e) {}
    var st = docPetState(BE);
    var pet = timPet(st.dang_chon);
    var cap = st.cap[pet.id] || 1;
    var hc = demThuongChoNhan(BE);
    var box = document.getElementById("ll-pet-companion");
    if (!box) {
      box = document.createElement("div");
      box.id = "ll-pet-companion";
      box.style.cssText = "position:fixed;right:14px;bottom:14px;z-index:9960;display:flex;align-items:center;gap:7px;background:rgba(15,23,42,.9);color:#fff;padding:5px 10px 5px 6px;border-radius:22px;border:2px solid #fde047;cursor:pointer;font:700 12px/1.2 'Baloo 2',system-ui,sans-serif;box-shadow:0 4px 0 rgba(0,0,0,.3);";
      box.onclick = function (e) {
        if (e.target && e.target.id === "ll-pet-hide") {
          e.stopPropagation();
          try { sessionStorage.setItem("ll_an_pet_mini", "1"); } catch (x) {}
          if (box.parentNode) box.parentNode.removeChild(box);
          return;
        }
        moTuThuCungModal("huan_chuong");
      };
      document.body.appendChild(box);
    }
    var cau = hc.choNhan > 0 ? ("🎁 Có " + hc.choNhan + " Huân Chương chờ nhận thưởng!") : pet.cau[Math.floor(Date.now() / 15000) % pet.cau.length];
    box.innerHTML = vePetSvg(pet, cap, 38, st.phu_kien) +
      '<div><div style="color:#fde047;">' + pet.ten + ' • Lv.' + cap + ' • 🏅' + hc.daDat + '/20</div>' +
      '<div style="font-size:10.5px;color:' + (hc.choNhan > 0 ? "#4ade80" : "#e2e8f0") + ';">' + cau + '</div></div>' +
      '<button id="ll-pet-hide" type="button" title="Ẩn tạm" style="border:0;background:transparent;color:#94a3b8;font-weight:800;font-size:13px;padding:2px 4px;cursor:pointer;">✕</button>';
  }

  function capNhatBadgeNut() {
    var b = document.getElementById("ll-btn-thu-cung");
    if (!b) return;
    var hc = demThuongChoNhan(BE);
    b.innerHTML = "🏅 Thú Cưng &amp; Huân Chương" + (hc.choNhan > 0 ? ' <span style="background:#fde047;color:#1e1b4b;border-radius:999px;padding:0 6px;margin-left:3px;font-size:12px;">+' + hc.choNhan + '</span>' : "");
  }

  function ganNutTrangChu() {
    var bar = document.getElementById("ll-dai-nhiem-vu");
    if (!bar || document.getElementById("ll-btn-vong-quay")) return;
    var wrap = document.createElement("span");
    wrap.style.cssText = "display:flex;align-items:center;gap:8px;flex-wrap:wrap;";
    wrap.innerHTML =
      '<button id="ll-btn-vong-quay" style="border:none;background:linear-gradient(135deg,#ec4899,#f43f5e);color:#fff;font-weight:800;border-radius:12px;padding:6px 12px;cursor:pointer;box-shadow:0 3px 0 #be123c;">🎡 Vòng Quay Siêu Rương</button>' +
      '<button id="ll-btn-thu-cung" style="border:none;background:linear-gradient(135deg,#10b981,#0284c7);color:#fff;font-weight:800;border-radius:12px;padding:6px 12px;cursor:pointer;box-shadow:0 3px 0 #0369a1;">🏅 Thú Cưng &amp; Huân Chương</button>' +
      '<a id="ll-btn-on-tap-hk" href="/games/on-thi-hk1/" style="display:inline-flex;align-items:center;text-decoration:none;background:#eef2ff;color:#3730a3;font-weight:800;border-radius:12px;padding:6px 12px;border:1px solid #c7d2fe;box-shadow:0 3px 0 #c7d2fe;">📚 Ôn tập Học kỳ</a>' +
      '<a href="/trang-thai/" style="display:inline-flex;align-items:center;text-decoration:none;background:#0f172a;color:#fde047;font-weight:800;border-radius:12px;padding:6px 12px;border:1px solid #334155;box-shadow:0 3px 0 #020617;">Tiến Độ &amp; Log</a>';
    bar.appendChild(wrap);
    document.getElementById("ll-btn-vong-quay").onclick = moVongQuayModal;
    document.getElementById("ll-btn-thu-cung").onclick = function () { moTuThuCungModal("huan_chuong"); };
    capNhatBadgeNut();
  }

  chenCss();
  root.TheGioiThuCung = {
    moVongQuay: moVongQuayModal,
    moThuCung: moTuThuCungModal,
    moHuanChuong: function () { moTuThuCungModal("huan_chuong"); },
    soHuanChuong: function (be) { return demThuongChoNhan(be === "lucas" ? "lucas" : "lucie").daDat; },
    phaoHoa: banPhaoHoa
  };

  function init() {
    capNhatPetMini();
    ganNutTrangChu();
    setTimeout(ganNutTrangChu, 600);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})(window);
