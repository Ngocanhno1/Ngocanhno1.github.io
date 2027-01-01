/* VƯỜN ẤP TRỨNG THẦN BÍ + ALBUM 24 THẺ BÀI BẢO BỐI + QUÀ ĐỒNG ĐỘI CHỊ EM + DANH HIỆU HOÀNG GIA (30/12/2026)
   - Tương thích 100% Smart TV LG (Chrome 68 / ES5 thuần, 0 optional chaining, 0 inset, 0 backdrop-filter, 0 shadowBlur).
   - 5 bậc Trứng Thần Bí (Lục Bảo -> Pha Lê -> Hỏa Long -> Kim Cương -> Vũ Trụ): trả lời đúng câu hỏi ở BẤT KỲ game nào là tự ấp trứng!
   - Đập Trứng 3 nhát kịch tính (vết nứt lớn dần + âm thanh rắc rắc + pháo hoa) mở ra Xu CIECAS + EXP Linh Vật + Thẻ Bài Bảo Bối!
   - Album 24 Thẻ Bài Bảo Bối (4 bộ x 6 thẻ) vẽ SVG ánh kim 3D riêng từng thẻ: mỗi thẻ cộng +1% Sức mạnh & Xu vĩnh viễn (+24% max), hoàn thành mỗi bộ thưởng +50 xu!
   - Quà Đồng Đội Chị Em Hôm Nay: cả Lucie và Lucas cùng đạt >= 10 câu đúng trong ngày mở khóa Rương Đồng Đội +20 Xu cho CẢ HAI! */
(function (root) {
  if (root.VuonTrung) return;

  var BAC_TRUNG = [
    { id: "luc_bao", ten: "Trứng Lục Bảo", can: 5, c1: "#a7f3d0", c2: "#10b981", c3: "#065f46", hoa: "#fde047", xuMin: 12, xuMax: 22, expMin: 40, expMax: 70 },
    { id: "pha_le", ten: "Trứng Pha Lê Băng", can: 10, c1: "#e0f2fe", c2: "#38bdf8", c3: "#0369a1", hoa: "#f5d0fe", xuMin: 18, xuMax: 32, expMin: 65, expMax: 105 },
    { id: "hoa_long", ten: "Trứng Hỏa Long", can: 15, c1: "#fef08a", c2: "#f97316", c3: "#9a3412", hoa: "#ef4444", xuMin: 26, xuMax: 42, expMin: 90, expMax: 140 },
    { id: "kim_cuong", ten: "Trứng Kim Cương", can: 20, c1: "#fae8ff", c2: "#d946ef", c3: "#701a75", hoa: "#38bdf8", xuMin: 35, xuMax: 55, expMin: 120, expMax: 180 },
    { id: "vu_tru", ten: "Trứng Vũ Trụ Huyền Thoại", can: 30, c1: "#fde047", c2: "#6366f1", c3: "#1e1b4b", hoa: "#67e8f9", xuMin: 50, xuMax: 80, expMin: 180, expMax: 260 }
  ];

  var BO_THE = [
    { id: "than_thu", ten: "Bộ 1 · Bảo Bối Thần Thú", mau: "#f97316", thuong: 50 },
    { id: "vu_khi", ten: "Bộ 2 · Vũ Khí & Siêu Xe", mau: "#38bdf8", thuong: 50 },
    { id: "ky_quan", ten: "Bộ 3 · Kỳ Quan Phép Thuật", mau: "#10b981", thuong: 50 },
    { id: "ky_niem", ten: "Bộ 4 · Siêu Nhân Lucie & Lucas", mau: "#ec4899", thuong: 50 }
  ];

  var HIEM = {
    thuong:     { ten: "Thường",     c1: "#6ee7b7", c2: "#059669", vien: "#34d399" },
    hiem:       { ten: "Hiếm",       c1: "#7dd3fc", c2: "#0284c7", vien: "#38bdf8" },
    suthi:      { ten: "Sử Thi",     c1: "#e879f9", c2: "#7c3aed", vien: "#c084fc" },
    huyenthoai: { ten: "Huyền Thoại",c1: "#fef08a", c2: "#d97706", vien: "#facc15" }
  };

  // 24 Thẻ Bài Bảo Bối với chủ đề vẽ SVG riêng biệt
  var DS_THE = [
    // Bộ 1: Bảo Bối Thần Thú
    { id: "t01", bo: "than_thu", hiem: "thuong",     ten: "Vảy Rồng Lửa",       bieu: "flame",   moTa: "Tỏa nhiệt ấm áp giúp đánh Boss mạnh hơn!" },
    { id: "t02", bo: "than_thu", hiem: "hiem",       ten: "Lông Phượng Hoàng",  bieu: "feather", moTa: "Lông băng lam lấp lánh tạo Khiên Hộ Mệnh." },
    { id: "t03", bo: "than_thu", hiem: "hiem",       ten: "Sừng Kỳ Lân Ngọc",   bieu: "horn",    moTa: "Kỳ lân chúc phúc mưa xu CIECAS đầy ví!" },
    { id: "t04", bo: "than_thu", hiem: "suthi",      ten: "Mai Sen Kim Quy",    bieu: "lotus",   moTa: "Hoa sen vàng Hồ Gươm bình tĩnh & thông thái." },
    { id: "t05", bo: "than_thu", hiem: "suthi",      ten: "Chuông Mèo Ngân Hà", bieu: "bell",    moTa: "Lắc chuông gọi may mắn từ dải ngân hà!" },
    { id: "t06", bo: "than_thu", hiem: "huyenthoai", ten: "Ngọc Lõi Vũ Trụ",    bieu: "planet",  moTa: "Trái tim quyền năng của Rồng Kỳ Lân Vũ Trụ!" },
    // Bộ 2: Vũ Khí & Siêu Xe
    { id: "t07", bo: "vu_khi",   hiem: "thuong",     ten: "Kiếm Ánh Sao",       bieu: "sword",   moTa: "Thanh kiếm ánh sáng đầu tiên của Hiệp Sĩ Nhí." },
    { id: "t08", bo: "vu_khi",   hiem: "hiem",       ten: "Búa Sấm Sét Vàng",   bieu: "bolt",    moTa: "Nổ sấm rung chuyển lâu đài quái vật!" },
    { id: "t09", bo: "vu_khi",   hiem: "hiem",       ten: "Siêu Xe Tia Chớp",   bieu: "car",     moTa: "Lướt gió 50 giải đua với động cơ Turbo!" },
    { id: "t10", bo: "vu_khi",   hiem: "suthi",      ten: "Du Thuyền Hoàng Gia",bieu: "boat",    moTa: "Chở hai chị em vượt sóng về Đảo Kẹo Ngọt." },
    { id: "t11", bo: "vu_khi",   hiem: "suthi",      ten: "Cuốc Kim Cương 35",  bieu: "pickaxe", moTa: "Đào xuyên lòng đất tìm kho báu Thợ Mỏ Nhí!" },
    { id: "t12", bo: "vu_khi",   hiem: "huyenthoai", ten: "Pháo Cầu Vồng",      bieu: "rainbow", moTa: "Tuyệt chiêu mạnh nhất đánh Boss Thần Thoại!" },
    // Bộ 3: Kỳ Quan Phép Thuật
    { id: "t13", bo: "ky_quan",  hiem: "thuong",     ten: "Tháp Rùa Hồ Gươm",   bieu: "tower",   moTa: "Biểu tượng ngàn năm văn hiến của Hà Nội." },
    { id: "t14", bo: "ky_quan",  hiem: "hiem",       ten: "Đảo Kẹo Ngọt",       bieu: "candy",   moTa: "Hòn đảo rực rỡ sắc màu của tuổi thơ." },
    { id: "t15", bo: "ky_quan",  hiem: "hiem",       ten: "Lâu Đài Pha Lê",     bieu: "castle",  moTa: "Tòa lâu đài lung linh trên Nông Trại Xanh." },
    { id: "t16", bo: "ky_quan",  hiem: "suthi",      ten: "Khinh Khí Cầu Mơ",   bieu: "balloon", moTa: "Bay lên bầu trời ngắm mây trắng bồng bềnh." },
    { id: "t17", bo: "ky_quan",  hiem: "suthi",      ten: "Cung Trăng Chú Cuội",bieu: "moon",    moTa: "Đêm rằm lung linh đèn lồng & bánh nướng." },
    { id: "t18", bo: "ky_quan",  hiem: "huyenthoai", ten: "Cổng Thiên Hà 7 Màu",bieu: "portal",  moTa: "Cánh cổng dẫn tới 1000 kho báu tri thức!" },
    // Bộ 4: Siêu Nhân Lucie & Lucas
    { id: "t19", bo: "ky_niem",  hiem: "thuong",     ten: "Đèn Lồng Hội Xuân",  bieu: "lantern", moTa: "Rực rỡ sắc đỏ Tết sum vầy bên gia đình." },
    { id: "t20", bo: "ky_niem",  hiem: "hiem",       ten: "Quả Bóng Vàng 60",   bieu: "ball",    moTa: "Siêu phẩm sút góc cao không thể cản phá!" },
    { id: "t21", bo: "ky_niem",  hiem: "hiem",       ten: "Hộp Quà Giáng Sinh", bieu: "gift",    moTa: "Món quà ấm áp bay qua đêm tuyết lung linh." },
    { id: "t22", bo: "ky_niem",  hiem: "suthi",      ten: "Hiệp Sĩ Lucie 3A6",  bieu: "lucie",   moTa: "Chị Tường San thông minh, chăm chỉ & dũng cảm!" },
    { id: "t23", bo: "ky_niem",  hiem: "suthi",      ten: "Siêu Nhân Lucas 1A5",bieu: "lucas",   moTa: "Em Tường Minh nhanh trí, vui vẻ & siêu cừ!" },
    { id: "t24", bo: "ky_niem",  hiem: "huyenthoai", ten: "Vương Miện Chị Em",  bieu: "crown",   moTa: "Tình chị em đoàn kết — sức mạnh vô địch!" }
  ];

  var BE_CUR = (localStorage.getItem("ll_be_hien_tai") || "lucie").toLowerCase();
  if (BE_CUR !== "lucas") BE_CUR = "lucie";
  var TAB_CUR = "trung"; // trung | album | thi_dua

  function homNay() {
    var d = new Date();
    var m = String(d.getMonth() + 1); if (m.length < 2) m = "0" + m;
    var ng = String(d.getDate()); if (ng.length < 2) ng = "0" + ng;
    return d.getFullYear() + "-" + m + "-" + ng;
  }

  function rdJson(k, def) {
    try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? def : v; } catch (e) { return def; }
  }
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
        root.ViSao.dieuChinhXu(be, delta, lyDo || "Vườn Trứng & Thẻ Bài");
        return;
      }
    } catch (e) {}
    localStorage.setItem("ll_ciecas_" + be, String(Math.max(0, docXu(be) + delta)));
  }

  var _vtCache = { lucie: null, lucas: null }, _vtAt = { lucie: 0, lucas: 0 };
  function _xoaVtCache() { _vtCache.lucie = _vtCache.lucas = null; _vtAt.lucie = _vtAt.lucas = 0; }
  if (root.addEventListener) {
    root.addEventListener("storage", _xoaVtCache);
    root.addEventListener("dongbo", _xoaVtCache);
  }

  function docState(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var now = Date.now();
    if (_vtCache[b] && now - _vtAt[b] < 2500) return _vtCache[b];
    var k = "ll_trung_the_" + b;
    var def = { bacIdx: 0, diemAp: 0, daNo: 0, the: [], boDaNhan: {}, dongDoiNgay: "" };
    var o = rdJson(k, null);
    var res;
    if (!o || typeof o !== "object") {
      res = def;
    } else {
      if (!Array.isArray(o.the)) o.the = [];
      if (!o.boDaNhan || typeof o.boDaNhan !== "object") o.boDaNhan = {};
      res = Object.assign(def, o);
    }
    _vtCache[b] = res;
    _vtAt[b] = now;
    return res;
  }
  function luuState(be, st) {
    var b = be === "lucas" ? "lucas" : "lucie";
    _vtCache[b] = st;
    _vtAt[b] = Date.now();
    wrJson("ll_trung_the_" + b, st);
  }

  function demCauHomNay(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var nk = rdJson("giaDinh_nhatKy", []);
    if (!Array.isArray(nk)) return { homNay: 0, tong: 0 };
    var d0 = new Date(); d0.setHours(0, 0, 0, 0);
    var t0 = d0.getTime();
    var hn = 0, tong = 0;
    for (var i = 0; i < nk.length; i++) {
      var x = nk[i];
      if (!x || x.c !== b || !x.ok) continue;
      tong++;
      if ((x.t || 0) >= t0) hn++;
    }
    return { homNay: hn, tong: tong };
  }

  function danhHieu(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var st = docState(b);
    var tk = demCauHomNay(b);
    var lvCap = (root.LinhVat && root.LinhVat.thongTinBuff) ? root.LinhVat.thongTinBuff(b).cap : 1;
    var hc = (root.TheGioiThuCung && root.TheGioiThuCung.soHuanChuong) ? root.TheGioiThuCung.soHuanChuong(b) : 0;
    if (lvCap >= 5 || st.the.length >= 16) return { icon: "👑", ten: "Huyền Thoại Vũ Trụ", mau: "#fde047" };
    if (hc >= 6 || st.the.length >= 10) return { icon: "🏆", ten: "Kiện Tướng Toàn Năng", mau: "#38bdf8" };
    if (st.the.length >= 5) return { icon: "🃏", ten: "Nhà Sưu Tầm Bảo Bối", mau: "#e879f9" };
    if (lvCap >= 3) return { icon: "🐉", ten: "Bậc Thầy Linh Vật", mau: "#fb923c" };
    if (tk.tong >= 20) return { icon: "⚔️", ten: "Hiệp Sĩ Ánh Sao", mau: "#4ade80" };
    return { icon: "🌱", ten: "Tân Binh Học Giỏi", mau: "#93c5fd" };
  }

  function buffTheBai(be) {
    var st = docState(be);
    return st.the.length; // Mỗi thẻ cộng +1% Sức mạnh & +1% Xu vĩnh viễn (tối đa +24%)!
  }

  function eggInfo(be) {
    var st = docState(be);
    var bac = BAC_TRUNG[st.bacIdx % BAC_TRUNG.length] || BAC_TRUNG[0];
    var sanSang = st.diemAp >= bac.can;
    return { st: st, bac: bac, diemAp: st.diemAp, can: bac.can, sanSang: sanSang };
  }

  function congDiemAp(be, so) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var st = docState(b);
    var bac = BAC_TRUNG[st.bacIdx % BAC_TRUNG.length] || BAC_TRUNG[0];
    var truoc = st.diemAp >= bac.can;
    st.diemAp = Math.min(bac.can, (st.diemAp || 0) + (so || 1));
    luuState(b, st);
    capNhatNutTrangChu();
    return { vuaSanSang: !truoc && st.diemAp >= bac.can, sanSang: st.diemAp >= bac.can, diemAp: st.diemAp, can: bac.can, bac: bac };
  }

  function phatTiengRac(buoc) {
    try {
      var AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return;
      var ac = root.__nhacCtx || root.__llRacCtx;
      if (!ac) { ac = new AC(); root.__llRacCtx = ac; }
      if (ac.state !== "running" && ac.resume) ac.resume().catch(function () {});
      var t = ac.currentTime;
      var osc = ac.createOscillator();
      var g = ac.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(240 + buoc * 140, t);
      osc.frequency.exponentialRampToValueAtTime(90, t + 0.12);
      g.gain.setValueAtTime(0.26, t);
      g.gain.exponentialRampToValueAtTime(0.001, t + 0.13);
      osc.connect(g); g.connect(ac.destination);
      osc.onended = function () { try { osc.disconnect(); g.disconnect(); } catch (e) {} };
      osc.start(t); osc.stop(t + 0.14);
    } catch (e) {}
  }

  function phatMung() {
    try {
      if (root.NhacNen && root.NhacNen.chucMung) root.NhacNen.chucMung();
      if (root.TheGioiThuCung && root.TheGioiThuCung.phaoHoa) root.TheGioiThuCung.phaoHoa();
    } catch (e) {}
  }

  // Vẽ Quả Trứng Thần Bí SVG 3D ánh kim + vết nứt theo số lần đập (0..3)!
  function veTrungSvg(bac, nutCap, size) {
    var w = size || 130;
    var uid = "eg_" + bac.id + "_" + nutCap + "_" + Math.floor(Math.random() * 999);
    var crack = "";
    if (nutCap >= 1) {
      crack += '<polyline points="42,56 54,66 48,76 62,84" fill="none" stroke="#1e1b4b" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/>';
    }
    if (nutCap >= 2) {
      crack += '<polyline points="78,52 66,64 74,74 58,86 64,98" fill="none" stroke="#1e1b4b" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/>' +
               '<polyline points="42,56 54,66 48,76 62,84" fill="none" stroke="#fde047" stroke-width="1.6"/>';
    }
    if (nutCap >= 3) {
      crack += '<circle cx="60" cy="70" r="34" fill="#fef08a" opacity="0.55"/>';
    }
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 132" width="' + w + '" height="' + Math.round(w * 1.1) + '">' +
      '<defs>' +
        '<radialGradient id="' + uid + '_e" cx="34%" cy="28%" r="72%">' +
          '<stop offset="0%" stop-color="#ffffff"/>' +
          '<stop offset="28%" stop-color="' + bac.c1 + '"/>' +
          '<stop offset="72%" stop-color="' + bac.c2 + '"/>' +
          '<stop offset="100%" stop-color="' + bac.c3 + '"/>' +
        '</radialGradient>' +
      '</defs>' +
      // Tổ rơm vàng êm ái dưới trứng
      '<ellipse cx="60" cy="116" rx="44" ry="11" fill="#92400e"/>' +
      '<ellipse cx="60" cy="113" rx="40" ry="8" fill="#d97706"/>' +
      '<ellipse cx="60" cy="111" rx="33" ry="5" fill="#fde047" opacity="0.7"/>' +
      // Quả trứng 3D nổi khối
      '<path d="M60,12 C86,12 98,52 96,82 C94,104 79,114 60,114 C41,114 26,104 24,82 C22,52 34,12 60,12 Z" fill="url(#' + uid + '_e)" stroke="' + bac.c3 + '" stroke-width="3.5"/>' +
      // Hoa văn phép thuật trên vỏ trứng
      '<path d="M31,74 Q45,62 60,74 Q75,86 89,74" fill="none" stroke="' + bac.hoa + '" stroke-width="4.5" stroke-linecap="round" opacity="0.85"/>' +
      '<polygon points="60,34 65,45 77,46 68,54 70,66 60,60 50,66 52,54 43,46 55,45" fill="' + bac.hoa + '" stroke="#fff" stroke-width="1.5" opacity="0.9"/>' +
      // Ánh sáng phản chiếu bóng bẩy
      '<ellipse cx="44" cy="40" rx="8" ry="16" transform="rotate(-18 44 40)" fill="#ffffff" opacity="0.48"/>' +
      crack +
      '</svg>';
  }

  // Vẽ hình minh họa riêng cho từng Thẻ Bài Bảo Bối (24 mẫu SVG Ultra-HD!)
  function veHinhTheSvg(the, daMo, size) {
    var w = size || 86;
    var hm = HIEM[the.hiem] || HIEM.thuong;
    if (!daMo) {
      return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="' + w + '" height="' + w + '">' +
        '<rect x="6" y="6" width="88" height="88" rx="16" fill="#0f172a" stroke="#334155" stroke-width="3"/>' +
        '<text x="50" y="60" text-anchor="middle" fill="#475569" font-size="38" font-weight="900">?</text></svg>';
    }
    if (the.bieu === "lucie" || the.bieu === "lucas") {
      return '<div style="width:' + w + 'px;height:' + w + 'px;margin:0 auto;border-radius:16px;overflow:hidden;border:3px solid ' + hm.vien + ';background:#1e1b4b;">' +
        '<img src="/img/' + the.bieu + '-3d.jpg" onerror="this.src=\'/img/' + the.bieu + '.webp\'" alt="" style="width:100%;height:100%;object-fit:cover;display:block;"></div>';
    }
    var uid = "cd_" + the.id + "_" + Math.floor(Math.random() * 999);
    var sym = "";
    var b = the.bieu;
    if (b === "flame") sym = '<path d="M50,16 C66,34 74,48 70,66 C67,78 59,84 50,84 C36,84 28,72 30,56 C32,42 42,36 42,26 C46,32 48,24 50,16 Z" fill="#f97316" stroke="#fde047" stroke-width="3"/><path d="M50,42 C58,52 60,64 56,74 C53,79 47,79 44,74 C40,66 43,54 50,42 Z" fill="#fef08a"/>';
    else if (b === "feather") sym = '<path d="M24,80 Q32,32 78,20 Q72,66 24,80 Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="3"/><line x1="22" y1="82" x2="74" y2="24" stroke="#ffffff" stroke-width="3.5" stroke-linecap="round"/>';
    else if (b === "horn") sym = '<polygon points="50,12 68,84 32,84" fill="#e879f9" stroke="#fef08a" stroke-width="3"/><line x1="39" y1="62" x2="64" y2="54" stroke="#fff" stroke-width="3"/><line x1="43" y1="42" x2="59" y2="36" stroke="#fff" stroke-width="3"/>';
    else if (b === "lotus") sym = '<path d="M50,24 Q64,46 50,74 Q36,46 50,24 Z" fill="#fde047" stroke="#b45309" stroke-width="2"/><path d="M50,74 Q24,62 22,40 Q42,46 50,74 Z" fill="#facc15" stroke="#b45309" stroke-width="2"/><path d="M50,74 Q76,62 78,40 Q58,46 50,74 Z" fill="#facc15" stroke="#b45309" stroke-width="2"/><ellipse cx="50" cy="78" rx="30" ry="8" fill="#10b981"/>';
    else if (b === "bell") sym = '<path d="M30,68 Q30,28 50,24 Q70,28 70,68 L78,76 H22 Z" fill="#facc15" stroke="#92400e" stroke-width="3"/><circle cx="50" cy="81" r="7" fill="#fef08a" stroke="#92400e" stroke-width="2"/>';
    else if (b === "planet") sym = '<circle cx="50" cy="50" r="24" fill="#6366f1" stroke="#fde047" stroke-width="3"/><ellipse cx="50" cy="50" rx="40" ry="12" transform="rotate(-22 50 50)" fill="none" stroke="#67e8f9" stroke-width="4"/>';
    else if (b === "sword") sym = '<polygon points="78,18 68,42 40,70 30,60 58,32" fill="#e0f2fe" stroke="#0284c7" stroke-width="2.5"/><line x1="26" y1="54" x2="46" y2="74" stroke="#facc15" stroke-width="7" stroke-linecap="round"/><line x1="22" y1="78" x2="36" y2="64" stroke="#7c3aed" stroke-width="7" stroke-linecap="round"/>';
    else if (b === "bolt") sym = '<polygon points="58,14 28,54 48,54 40,86 74,44 54,44" fill="#fde047" stroke="#f59e0b" stroke-width="3" stroke-linejoin="round"/>';
    else if (b === "car") sym = '<path d="M16,64 L24,44 L44,38 L68,42 L84,56 L84,68 H16 Z" fill="#ef4444" stroke="#fff" stroke-width="2.5"/><polygon points="32,45 46,41 62,45 64,53 30,53" fill="#38bdf8"/><circle cx="30" cy="69" r="9" fill="#0f172a" stroke="#fde047" stroke-width="3"/><circle cx="70" cy="69" r="9" fill="#0f172a" stroke="#fde047" stroke-width="3"/>';
    else if (b === "boat") sym = '<polygon points="48,18 48,58 76,58" fill="#fef08a" stroke="#f59e0b" stroke-width="2"/><polygon points="44,26 44,58 24,58" fill="#f472b6" stroke="#db2777" stroke-width="2"/><path d="M16,62 H84 L74,78 H26 Z" fill="#0284c7" stroke="#fff" stroke-width="2.5"/>';
    else if (b === "pickaxe") sym = '<line x1="24" y1="78" x2="66" y2="36" stroke="#d97706" stroke-width="8" stroke-linecap="round"/><path d="M36,22 Q64,20 80,62 L68,54 Q58,34 38,34 Z" fill="#38bdf8" stroke="#e0f2fe" stroke-width="2.5"/>';
    else if (b === "rainbow") sym = '<path d="M16,74 A34,34 0 0,1 84,74" fill="none" stroke="#ef4444" stroke-width="8"/><path d="M23,74 A27,27 0 0,1 77,74" fill="none" stroke="#facc15" stroke-width="7"/><path d="M30,74 A20,20 0 0,1 70,74" fill="none" stroke="#22c55e" stroke-width="7"/><path d="M37,74 A13,13 0 0,1 63,74" fill="none" stroke="#38bdf8" stroke-width="7"/>';
    else if (b === "tower") sym = '<rect x="26" y="64" width="48" height="16" rx="4" fill="#10b981"/><rect x="34" y="42" width="32" height="24" fill="#fef3c7" stroke="#92400e" stroke-width="2"/><polygon points="28,44 50,24 72,44" fill="#dc2626" stroke="#fde047" stroke-width="2"/><polygon points="34,30 50,16 66,30" fill="#dc2626" stroke="#fde047" stroke-width="2"/>';
    else if (b === "candy") sym = '<line x1="50" y1="54" x2="50" y2="86" stroke="#fff" stroke-width="6" stroke-linecap="round"/><circle cx="50" cy="40" r="24" fill="#ec4899" stroke="#fff" stroke-width="3"/><path d="M50,40 m-14,0 a14,14 0 1,1 28,0 a10,10 0 1,1 -20,0" fill="none" stroke="#fef08a" stroke-width="4" stroke-linecap="round"/>';
    else if (b === "castle") sym = '<rect x="26" y="48" width="48" height="34" fill="#e0f2fe" stroke="#3b82f6" stroke-width="2.5"/><polygon points="22,48 34,26 46,48" fill="#ec4899"/><polygon points="54,48 66,26 78,48" fill="#ec4899"/><polygon points="38,44 50,16 62,44" fill="#facc15"/><path d="M43,82 V64 A7,7 0 0,1 57,64 V82 Z" fill="#1e3a8a"/>';
    else if (b === "balloon") sym = '<circle cx="50" cy="40" r="24" fill="#f97316" stroke="#fff" stroke-width="2.5"/><path d="M50,16 Q62,40 50,64 Q38,40 50,16 Z" fill="#fde047"/><line x1="40" y1="62" x2="44" y2="74" stroke="#fff" stroke-width="2"/><line x1="60" y1="62" x2="56" y2="74" stroke="#fff" stroke-width="2"/><rect x="42" y="74" width="16" height="12" rx="3" fill="#92400e" stroke="#fde047" stroke-width="2"/>';
    else if (b === "moon") sym = '<path d="M62,22 A28,28 0 1,0 76,68 A22,22 0 1,1 62,22 Z" fill="#fde047" stroke="#f59e0b" stroke-width="2.5"/><polygon points="68,26 71,33 78,34 73,39 74,46 68,42 62,46 63,39 58,34 65,33" fill="#ffffff"/>';
    else if (b === "portal") sym = '<circle cx="50" cy="50" r="32" fill="none" stroke="#38bdf8" stroke-width="6"/><circle cx="50" cy="50" r="22" fill="none" stroke="#e879f9" stroke-width="5"/><circle cx="50" cy="50" r="12" fill="#fde047"/>';
    else if (b === "lantern") sym = '<ellipse cx="50" cy="48" rx="22" ry="20" fill="#ef4444" stroke="#fde047" stroke-width="3"/><rect x="40" y="22" width="20" height="7" fill="#facc15"/><line x1="50" y1="68" x2="50" y2="84" stroke="#fde047" stroke-width="4"/>';
    else if (b === "ball") sym = '<circle cx="50" cy="50" r="28" fill="#fef08a" stroke="#b45309" stroke-width="3"/><polygon points="50,35 62,44 58,58 42,58 38,44" fill="#1e293b"/>';
    else if (b === "gift") sym = '<rect x="24" y="40" width="52" height="40" rx="6" fill="#ec4899" stroke="#fff" stroke-width="2.5"/><rect x="20" y="32" width="60" height="12" rx="4" fill="#f472b6" stroke="#fff" stroke-width="2"/><rect x="45" y="32" width="10" height="48" fill="#fde047"/>';
    else sym = '<polygon points="20,72 28,34 42,50 50,24 58,50 72,34 80,72" fill="#fde047" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/><circle cx="50" cy="24" r="5" fill="#38bdf8"/>';

    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100" width="' + w + '" height="' + w + '">' +
      '<defs><linearGradient id="' + uid + '_b" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0%" stop-color="' + hm.c1 + '" stop-opacity="0.35"/>' +
        '<stop offset="100%" stop-color="' + hm.c2 + '" stop-opacity="0.88"/>' +
      '</linearGradient></defs>' +
      '<rect x="4" y="4" width="92" height="92" rx="16" fill="url(#' + uid + '_b)" stroke="' + hm.vien + '" stroke-width="3"/>' +
      sym + '</svg>';
  }

  function rutTheNgauNhien(be) {
    var st = docState(be);
    var chuaCo = [];
    for (var i = 0; i < DS_THE.length; i++) {
      if (st.the.indexOf(DS_THE[i].id) < 0) chuaCo.push(DS_THE[i]);
    }
    if (chuaCo.length > 0) {
      var pick = chuaCo[Math.floor(Math.random() * chuaCo.length)];
      st.the.push(pick.id);
      luuState(be, st);
      return { the: pick, moi: true };
    }
    var oldPick = DS_THE[Math.floor(Math.random() * DS_THE.length)];
    doiXu(be, 15, "Đổi thẻ trùng sang 15 xu");
    return { the: oldPick, moi: false };
  }

  // ==================== MODAL VƯỜN TRỨNG + ALBUM 24 THẺ BÀI + THI ĐUA CHỊ EM ====================
  function moModal(tab, beMacDinh) {
    if (tab) TAB_CUR = tab;
    if (beMacDinh === "lucie" || beMacDinh === "lucas") {
      BE_CUR = beMacDinh;
      localStorage.setItem("ll_be_hien_tai", BE_CUR);
    }
    var old = document.getElementById("ll-modal-trung");
    if (old && old.parentNode) old.parentNode.removeChild(old);

    var st = docState(BE_CUR);
    var xu = docXu(BE_CUR);
    var eg = eggInfo(BE_CUR);
    var dh = danhHieu(BE_CUR);
    var pctAp = Math.min(100, Math.round((eg.diemAp / eg.can) * 100));

    var bodyHtml = "";
    if (TAB_CUR === "trung") {
      bodyHtml =
        '<div style="background:linear-gradient(135deg,#1e1b4b,#312e81 55%,#0f172a);border:2.5px solid ' + (eg.sanSang ? "#fde047" : "#6366f1") + ';border-radius:22px;padding:18px;text-align:center;">' +
          '<div style="display:inline-block;padding:3px 12px;border-radius:999px;background:' + eg.bac.c2 + ';color:#fff;font-size:12.5px;font-weight:900;margin-bottom:6px;">🥚 ' + eg.bac.ten + ' (Đã nở ' + st.daNo + ' quả)</div>' +
          '<div id="ll-egg-stage" style="margin:6px auto;cursor:' + (eg.sanSang ? "pointer" : "default") + ';">' + veTrungSvg(eg.bac, eg.sanSang ? 1 : 0, 148) + '</div>' +
          '<div id="ll-egg-status" style="font-size:16px;font-weight:900;color:' + (eg.sanSang ? "#fde047" : "#bae6fd") + ';margin:6px 0;">' +
            (eg.sanSang ? "🎉 TRỨNG ĐÃ NỨT VỎ! Bấm nút bên dưới 3 lần để ĐẬP TRỨNG nhận báu vật!" : ("Trả lời đúng thêm " + (eg.can - eg.diemAp) + " câu ở bất kỳ game nào để trứng nở nhé!")) +
          '</div>' +
          '<div style="max-width:380px;margin:8px auto 12px;">' +
            '<div style="height:16px;background:#0f172a;border-radius:999px;border:2px solid #fde047;overflow:hidden;"><div style="height:100%;width:' + pctAp + '%;background:linear-gradient(90deg,#34d399,#fde047);"></div></div>' +
            '<div style="font-size:12.5px;color:#cbd5e1;font-weight:800;margin-top:4px;">Độ ấm ấp trứng: ' + eg.diemAp + ' / ' + eg.can + ' câu đúng</div>' +
          '</div>' +
          '<div id="ll-egg-result" style="margin:10px auto;"></div>' +
          '<div style="display:flex;justify-content:center;gap:10px;flex-wrap:wrap;">' +
            (eg.sanSang
              ? '<button type="button" id="ll-btn-dap-trung" style="padding:12px 26px;border:0;border-radius:16px;background:linear-gradient(135deg,#fde047,#f59e0b);color:#1e1b4b;font-weight:900;font-size:18px;cursor:pointer;box-shadow:0 4px 0 #b45309;">🔨 ĐẬP TRỨNG NGAY! (0/3)</button>'
              : '<button type="button" id="ll-btn-ap-nhanh" style="padding:10px 18px;border:0;border-radius:14px;background:' + (xu >= 15 ? "linear-gradient(135deg,#ec4899,#db2777)" : "#475569") + ';color:#fff;font-weight:900;font-size:14px;cursor:pointer;">🔥 Sưởi ấm nhanh +3 câu (15 xu)</button>') +
          '</div>' +
          '<div style="font-size:12px;color:#94a3b8;margin-top:10px;">Phần thưởng trong trứng: 🪙 ' + eg.bac.xuMin + '–' + eg.bac.xuMax + ' xu CIECAS · 🔮 ' + eg.bac.expMin + '–' + eg.bac.expMax + ' EXP Linh Vật · 🃏 1 Thẻ Bài Bảo Bối MỚI!</div>' +
        '</div>';
    } else if (TAB_CUR === "album") {
      var boHtml = BO_THE.map(function (bo) {
        var dsBo = DS_THE.filter(function (t) { return t.bo === bo.id; });
        var coSo = 0;
        for (var k = 0; k < dsBo.length; k++) if (st.the.indexOf(dsBo[k].id) >= 0) coSo++;
        var duBo = coSo >= dsBo.length;
        var daNhanBo = !!st.boDaNhan[bo.id];
        return '<div style="margin-bottom:14px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:7px;padding:6px 10px;border-radius:12px;background:#1e293b;border-left:5px solid ' + bo.mau + ';">' +
            '<span style="font-weight:900;font-size:14.5px;color:#fde047;">' + bo.ten + ' (' + coSo + '/' + dsBo.length + ')</span>' +
            (duBo && !daNhanBo
              ? '<button type="button" data-claim-bo="' + bo.id + '" style="border:0;border-radius:10px;padding:5px 12px;background:#fde047;color:#1e1b4b;font-weight:900;font-size:12.5px;cursor:pointer;">🎁 NHẬN RƯƠNG BỘ +' + bo.thuong + ' XU!</button>'
              : daNhanBo ? '<span style="color:#4ade80;font-weight:800;font-size:12px;">✓ Đã hoàn thành bộ!</span>'
                         : '<span style="color:#94a3b8;font-size:12px;">Hoàn thành đủ 6 thẻ thưởng +' + bo.thuong + ' xu</span>') +
          '</div>' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(145px,1fr));gap:8px;">' +
            dsBo.map(function (t) {
              var mo = st.the.indexOf(t.id) >= 0;
              var hm = HIEM[t.hiem] || HIEM.thuong;
              return '<div style="background:' + (mo ? "linear-gradient(180deg,#1e1b4b,#0f172a)" : "#1e293b") + ';border:2px solid ' + (mo ? hm.vien : "#334155") + ';border-radius:15px;padding:8px;text-align:center;">' +
                '<div style="font-size:10px;font-weight:900;color:' + (mo ? hm.c1 : "#64748b") + ';margin-bottom:4px;">' + hm.ten.toUpperCase() + '</div>' +
                veHinhTheSvg(t, mo, 76) +
                '<div style="font-size:12.5px;font-weight:900;color:' + (mo ? "#fde047" : "#64748b") + ';margin-top:4px;">' + (mo ? t.ten : "???") + '</div>' +
                '<div style="font-size:10.5px;color:#94a3b8;line-height:1.25;margin-top:2px;">' + (mo ? t.moTa : "Đập Trứng hoặc mở Gói Thẻ") + '</div>' +
              '</div>';
            }).join("") +
          '</div>' +
        '</div>';
      }).join("");

      bodyHtml =
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;background:#1e1b4b;border:2px solid #818cf8;border-radius:16px;padding:10px 14px;margin-bottom:12px;">' +
          '<div><div style="font-weight:900;color:#fde047;font-size:15px;">🃏 Sức Mạnh Album: +' + st.the.length + '% Sát thương &amp; Xu (vĩnh viễn!)</div>' +
          '<div style="font-size:12px;color:#cbd5e1;">Đã sưu tầm ' + st.the.length + '/24 Thẻ Bảo Bối · Mỗi thẻ mới tăng thêm sức mạnh cho Linh Vật!</div></div>' +
          '<button type="button" id="ll-btn-mua-the" style="border:0;border-radius:12px;padding:9px 14px;background:' + (xu >= 25 && st.the.length < 24 ? "linear-gradient(135deg,#fde047,#f59e0b)" : "#475569") + ';color:' + (xu >= 25 && st.the.length < 24 ? "#1e1b4b" : "#cbd5e1") + ';font-weight:900;font-size:13.5px;cursor:pointer;">✨ Mở Gói Thẻ Mới (25 xu)</button>' +
        '</div>' + boHtml;
    } else {
      // Tab Thi đua Chị Em Hôm Nay & Rương Đồng Đội
      var lTk = demCauHomNay("lucie"), mTk = demCauHomNay("lucas");
      var lDh = danhHieu("lucie"), mDh = danhHieu("lucas");
      var hn = homNay();
      var caHaiDat = lTk.homNay >= 10 && mTk.homNay >= 10;
      var stL = docState("lucie"), stM = docState("lucas");
      var daNhanDd = stL.dongDoiNgay === hn && stM.dongDoiNgay === hn;
      var maxBar = Math.max(10, lTk.homNay, mTk.homNay);

      bodyHtml =
        '<div style="background:linear-gradient(135deg,#1e1b4b,#312e81);border:2.5px solid #fde047;border-radius:20px;padding:16px;">' +
          '<div style="text-align:center;font-size:18px;font-weight:900;color:#fde047;margin-bottom:12px;">👑 ĐẤU TRƯỜNG CHĂM CHỈ HÔM NAY &amp; RƯƠNG ĐỒNG ĐỘI</div>' +
          '<div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:14px;">' +
            '<div style="background:rgba(15,23,42,.65);border:2px solid #f472b6;border-radius:16px;padding:12px;text-align:center;">' +
              '<img src="/img/lucie-3d.jpg" onerror="this.src=\'/img/lucie.webp\'" alt="" style="width:68px;height:68px;border-radius:50%;object-fit:cover;border:3px solid #f472b6;">' +
              '<div style="font-size:16px;font-weight:900;color:#fbcfe8;margin-top:4px;">' + (lTk.homNay >= mTk.homNay && lTk.homNay > 0 ? "👑 " : "") + 'Chị Lucie (Lớp 3)</div>' +
              '<div style="font-size:12px;color:' + lDh.mau + ';font-weight:800;">' + lDh.icon + ' ' + lDh.ten + '</div>' +
              '<div style="font-size:26px;font-weight:900;color:#fde047;margin:4px 0;">' + lTk.homNay + ' câu đúng</div>' +
              '<div style="height:12px;background:#0f172a;border-radius:999px;overflow:hidden;"><div style="height:100%;width:' + Math.min(100, Math.round(lTk.homNay / maxBar * 100)) + '%;background:linear-gradient(90deg,#ec4899,#fde047);"></div></div>' +
            '</div>' +
            '<div style="background:rgba(15,23,42,.65);border:2px solid #38bdf8;border-radius:16px;padding:12px;text-align:center;">' +
              '<img src="/img/lucas-3d.jpg" onerror="this.src=\'/img/lucas.webp\'" alt="" style="width:68px;height:68px;border-radius:50%;object-fit:cover;border:3px solid #38bdf8;">' +
              '<div style="font-size:16px;font-weight:900;color:#bae6fd;margin-top:4px;">' + (mTk.homNay > lTk.homNay ? "👑 " : "") + 'Em Lucas (Lớp 1)</div>' +
              '<div style="font-size:12px;color:' + mDh.mau + ';font-weight:800;">' + mDh.icon + ' ' + mDh.ten + '</div>' +
              '<div style="font-size:26px;font-weight:900;color:#fde047;margin:4px 0;">' + mTk.homNay + ' câu đúng</div>' +
              '<div style="height:12px;background:#0f172a;border-radius:999px;overflow:hidden;"><div style="height:100%;width:' + Math.min(100, Math.round(mTk.homNay / maxBar * 100)) + '%;background:linear-gradient(90deg,#38bdf8,#fde047);"></div></div>' +
            '</div>' +
          '</div>' +
          '<div style="background:rgba(15,23,42,.72);border:2px solid ' + (caHaiDat && !daNhanDd ? "#fde047" : "#475569") + ';border-radius:16px;padding:12px;text-align:center;">' +
            '<div style="font-size:15.5px;font-weight:900;color:#fde047;">🎁 RƯƠNG ĐỒNG ĐỘI CHỊ EM (+20 XU &amp; +50 EXP CHO CẢ HAI!)</div>' +
            '<div style="font-size:13px;color:#cbd5e1;margin:4px 0 10px;">Điều kiện: Cả chị Lucie (' + Math.min(10, lTk.homNay) + '/10) và em Lucas (' + Math.min(10, mTk.homNay) + '/10) cùng giải đúng 10 câu hôm nay!</div>' +
            (daNhanDd ? '<span style="display:inline-block;padding:7px 16px;border-radius:12px;background:#065f46;color:#6ee7b7;font-weight:900;">✓ Hai chị em đã cùng mở Rương Đồng Đội hôm nay!</span>'
              : caHaiDat ? '<button type="button" id="ll-btn-dongdoi" style="padding:10px 22px;border:0;border-radius:14px;background:linear-gradient(135deg,#fde047,#f59e0b);color:#1e1b4b;font-weight:900;font-size:16px;cursor:pointer;box-shadow:0 4px 0 #b45309;">🎉 MỞ RƯƠNG ĐỒNG ĐỘI NGAY!</button>'
                         : '<span style="display:inline-block;padding:7px 14px;border-radius:12px;background:#334155;color:#cbd5e1;font-weight:800;font-size:13px;">Hai chị em cùng cố lên đạt 10 câu nhé!</span>') +
          '</div>' +
        '</div>';
    }

    var wrap = document.createElement("div");
    wrap.id = "ll-modal-trung";
    wrap.setAttribute("data-giu-icon", "");
    wrap.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;z-index:99998;background:rgba(10,15,34,.88);display:flex;align-items:center;justify-content:center;padding:10px;font-family:'Baloo 2',system-ui,sans-serif;";
    wrap.innerHTML =
      '<div style="background:#0f172a;color:#fff;max-width:980px;width:100%;max-height:93vh;overflow:auto;border-radius:26px;padding:16px 18px;border:3px solid #fde047;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">' +
          '<div style="display:flex;align-items:center;gap:10px;">' +
            '<img src="/img/' + BE_CUR + '-3d.jpg" onerror="this.src=\'/img/' + BE_CUR + '.webp\'" alt="" style="width:50px;height:50px;border-radius:50%;object-fit:cover;border:3px solid ' + (BE_CUR === "lucie" ? "#f472b6" : "#38bdf8") + ';">' +
            '<div><h3 style="margin:0;color:#fde047;font-size:21px;">🥚 Vườn Trứng Thần Bí &amp; Album 24 Thẻ Bài</h3>' +
            '<div style="font-size:13px;color:#34d399;font-weight:800;">' + (BE_CUR === "lucie" ? "Lucie" : "Lucas") + ' · ' + dh.icon + ' ' + dh.ten + ' · 💰 ' + xu + ' xu</div></div>' +
          '</div>' +
          '<div style="display:flex;gap:8px;align-items:center;flex-wrap:wrap;">' +
            '<button type="button" id="ll-vt-lucie" style="border:2px solid ' + (BE_CUR === "lucie" ? "#fde047" : "#475569") + ';background:#ec4899;color:#fff;font-weight:800;border-radius:10px;padding:5px 12px;cursor:pointer;">Lucie</button>' +
            '<button type="button" id="ll-vt-lucas" style="border:2px solid ' + (BE_CUR === "lucas" ? "#fde047" : "#475569") + ';background:#0284c7;color:#fff;font-weight:800;border-radius:10px;padding:5px 12px;cursor:pointer;">Lucas</button>' +
            '<button type="button" id="ll-vt-close" style="border:0;background:#ef4444;color:#fff;font-weight:900;border-radius:10px;padding:6px 13px;cursor:pointer;">Đóng</button>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">' +
          '<button type="button" data-vtab="trung" style="flex:1;min-width:140px;padding:9px;border-radius:13px;border:2px solid ' + (TAB_CUR === "trung" ? "#fde047" : "#334155") + ';background:' + (TAB_CUR === "trung" ? "#047857" : "#1e293b") + ';color:#fff;font-weight:900;cursor:pointer;">🥚 Vườn Ấp Trứng' + (eg.sanSang ? " · ✨NỞ!" : "") + '</button>' +
          '<button type="button" data-vtab="album" style="flex:1;min-width:140px;padding:9px;border-radius:13px;border:2px solid ' + (TAB_CUR === "album" ? "#fde047" : "#334155") + ';background:' + (TAB_CUR === "album" ? "#6d28d9" : "#1e293b") + ';color:#fff;font-weight:900;cursor:pointer;">🃏 Album 24 Thẻ (' + st.the.length + '/24)</button>' +
          '<button type="button" data-vtab="thi_dua" style="flex:1;min-width:140px;padding:9px;border-radius:13px;border:2px solid ' + (TAB_CUR === "thi_dua" ? "#fde047" : "#334155") + ';background:' + (TAB_CUR === "thi_dua" ? "#be123c" : "#1e293b") + ';color:#fff;font-weight:900;cursor:pointer;">👑 Thi Đua Chị Em</button>' +
        '</div>' +
        bodyHtml +
      '</div>';

    var dapDem = 0;
    function xuLyDapTrung() {
      var btn = document.getElementById("ll-btn-dap-trung");
      if (!btn || btn.disabled) return;
      dapDem++;
      phatTiengRac(dapDem);
      var stage = document.getElementById("ll-egg-stage");
      if (stage) stage.innerHTML = veTrungSvg(eg.bac, Math.min(3, dapDem), 148);
      if (dapDem < 3) {
        btn.textContent = "🔨 ĐẬP MẠNH LÊN! (" + dapDem + "/3)";
        return;
      }
      btn.disabled = true;
      var xuRw = eg.bac.xuMin + Math.floor(Math.random() * (eg.bac.xuMax - eg.bac.xuMin + 1));
      var expRw = eg.bac.expMin + Math.floor(Math.random() * (eg.bac.expMax - eg.bac.expMin + 1));
      doiXu(BE_CUR, xuRw, "Đập " + eg.bac.ten);
      try {
        var lvSt = rdJson("ll_linhvat_" + BE_CUR, { daMo: ["rong_lua"], dangChon: "rong_lua", exp: {} });
        if (!lvSt.exp) lvSt.exp = {};
        lvSt.exp[lvSt.dangChon || "rong_lua"] = (lvSt.exp[lvSt.dangChon || "rong_lua"] || 0) + expRw;
        wrJson("ll_linhvat_" + BE_CUR, lvSt);
      } catch (e) {}
      var rut = rutTheNgauNhien(BE_CUR);
      var st2 = docState(BE_CUR);
      st2.diemAp = 0;
      st2.daNo = (st2.daNo || 0) + 1;
      st2.bacIdx = (st2.bacIdx + 1) % BAC_TRUNG.length;
      luuState(BE_CUR, st2);
      phatMung();
      capNhatNutTrangChu();
      if (root.LinhVat && root.LinhVat.capNhatDaiTrangChu) root.LinhVat.capNhatDaiTrangChu();

      var resEl = document.getElementById("ll-egg-result");
      if (resEl) {
        resEl.innerHTML =
          '<div style="background:#0f172a;border:2.5px solid #fde047;border-radius:18px;padding:12px;max-width:440px;margin:0 auto;">' +
            '<div style="font-size:17px;font-weight:900;color:#fde047;margin-bottom:6px;">🎉 CHÚC MỪNG! TRỨNG NỞ RA BÁU VẬT!</div>' +
            '<div style="display:flex;align-items:center;justify-content:center;gap:12px;">' +
              veHinhTheSvg(rut.the, true, 82) +
              '<div style="text-align:left;">' +
                '<div style="font-size:15px;font-weight:900;color:#38bdf8;">🃏 ' + rut.the.ten + (rut.moi ? ' <span style="background:#ec4899;color:#fff;padding:1px 6px;border-radius:6px;font-size:11px;">MỚI!</span>' : ' (+15 xu)') + '</div>' +
                '<div style="font-size:13.5px;color:#4ade80;font-weight:800;">🪙 +' + xuRw + ' xu CIECAS</div>' +
                '<div style="font-size:13.5px;color:#fde047;font-weight:800;">🔮 +' + expRw + ' EXP Linh Vật</div>' +
              '</div>' +
            '</div>' +
          '</div>';
      }
      btn.textContent = "🥚 Ấp Quả Trứng Mới Tiếp Theo!";
      btn.disabled = false;
      btn.onclick = function () { moModal("trung", BE_CUR); };
    }

    wrap.addEventListener("click", function (e) {
      if (e.target === wrap) { wrap.parentNode.removeChild(wrap); return; }
      var el = e.target;
      while (el && el !== wrap && !el.getAttribute("data-vtab") && !el.getAttribute("data-claim-bo")) el = el.parentNode;
      if (!el || el === wrap) return;
      var vt = el.getAttribute("data-vtab");
      var cb = el.getAttribute("data-claim-bo");
      if (vt) { moModal(vt, BE_CUR); return; }
      if (cb && !st.boDaNhan[cb]) {
        st.boDaNhan[cb] = homNay();
        luuState(BE_CUR, st);
        doiXu(BE_CUR, 50, "Hoàn thành bộ Thẻ Bài Bảo Bối");
        phatMung(); moModal("album", BE_CUR);
      }
    });

    document.body.appendChild(wrap);
    document.getElementById("ll-vt-close").onclick = function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); };
    document.getElementById("ll-vt-lucie").onclick = function () { moModal(TAB_CUR, "lucie"); };
    document.getElementById("ll-vt-lucas").onclick = function () { moModal(TAB_CUR, "lucas"); };
    var bDap = document.getElementById("ll-btn-dap-trung");
    if (bDap) bDap.onclick = xuLyDapTrung;
    var stageEl = document.getElementById("ll-egg-stage");
    if (stageEl && eg.sanSang) stageEl.onclick = xuLyDapTrung;
    var bAp = document.getElementById("ll-btn-ap-nhanh");
    if (bAp) bAp.onclick = function () {
      if (docXu(BE_CUR) < 15) { alert("Bé cần 15 xu CIECAS để sưởi ấm nhanh nhé!"); return; }
      doiXu(BE_CUR, -15, "Sưởi ấm Trứng Thần Bí");
      congDiemAp(BE_CUR, 3);
      phatTiengRac(2);
      moModal("trung", BE_CUR);
    };
    var bMuaThe = document.getElementById("ll-btn-mua-the");
    if (bMuaThe) bMuaThe.onclick = function () {
      if (st.the.length >= DS_THE.length) { alert("Chúc mừng! Bé đã sưu tầm đủ cả 24/24 Thẻ Bảo Bối rồi!"); return; }
      if (docXu(BE_CUR) < 25) { alert("Bé cần 25 xu CIECAS để mở Gói Thẻ Mới nhé!"); return; }
      doiXu(BE_CUR, -25, "Mở Gói Thẻ Bảo Bối");
      var r = rutTheNgauNhien(BE_CUR);
      phatMung();
      alert("🎉 Chúc mừng! Bé mở được thẻ MỚI: " + r.the.ten + " (+1% Sức mạnh & Xu vĩnh viễn!)");
      if (root.LinhVat && root.LinhVat.capNhatDaiTrangChu) root.LinhVat.capNhatDaiTrangChu();
      moModal("album", BE_CUR);
    };
    var bDd = document.getElementById("ll-btn-dongdoi");
    if (bDd) bDd.onclick = function () {
      var hn2 = homNay();
      var sL = docState("lucie"), sM = docState("lucas");
      sL.dongDoiNgay = hn2; sM.dongDoiNgay = hn2;
      luuState("lucie", sL); luuState("lucas", sM);
      doiXu("lucie", 20, "Rương Đồng Đội Chị Em");
      doiXu("lucas", 20, "Rương Đồng Đội Chị Em");
      phatMung();
      capNhatNutTrangChu();
      moModal("thi_dua", BE_CUR);
    };
  }

  // Gắn nút "🥚 Trứng & 24 Thẻ Bài" ngay trên Dải Linh Vật Trang Chủ!
  function capNhatNutTrangChu() {
    var dai = document.getElementById("ll-dai-linh-vat");
    if (!dai) return;
    var egL = eggInfo("lucie"), egM = eggInfo("lucas");
    var coNo = egL.sanSang || egM.sanSang;
    var btn = document.getElementById("ll-home-egg-btn");
    var targetWrap = dai.lastElementChild;
    if (!targetWrap) return;
    if (!btn) {
      btn = document.createElement("button");
      btn.id = "ll-home-egg-btn";
      btn.type = "button";
      btn.style.cssText = "border:0;border-radius:14px;padding:9px 14px;background:linear-gradient(135deg,#10b981,#059669);color:#fff;font:900 14px/1.1 inherit;cursor:pointer;box-shadow:0 3px 0 #065f46;";
      targetWrap.appendChild(btn);
    }
    btn.innerHTML = "🥚 Trứng &amp; 24 Thẻ" + (coNo ? ' <span style="background:#fde047;color:#1e1b4b;border-radius:999px;padding:1px 7px;margin-left:4px;font-size:12px;">NỞ!</span>' : '');
    btn.onclick = function () { moModal("trung", egL.sanSang ? "lucie" : (egM.sanSang ? "lucas" : BE_CUR)); };
  }

  root.VuonTrung = {
    mo: moModal,
    congDiemAp: congDiemAp,
    eggInfo: eggInfo,
    buffTheBai: buffTheBai,
    danhHieu: danhHieu,
    capNhatNutTrangChu: capNhatNutTrangChu
  };

  function boot() {
    setTimeout(capNhatNutTrangChu, 350);
    setTimeout(capNhatNutTrangChu, 1100);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  window.addEventListener("dongbo", capNhatNutTrangChu);
})(window);
