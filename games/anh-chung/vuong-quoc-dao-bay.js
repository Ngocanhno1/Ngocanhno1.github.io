/* ĐẢO BAY VƯƠNG QUỐC 12 CÔNG TRÌNH 3D + BẢN ĐỒ KHO BÁU 30 NGÀY THEO THÁNG (30/12/2026)
   - Tương thích 100% Smart TV LG (Chrome 68 / ES5 thuần, 0 optional chaining, 0 inset, 0 backdrop-filter, 0 shadowBlur).
   - Mỗi bé (Lucie & Lucas) có 1 Đảo Bay Vương Quốc vẽ SVG toàn cảnh 3D: xây & nâng cấp 12 công trình (Cấp 1 -> 3),
     mỗi ngày thu hoạch Xu Vương Quốc, và sang thăm Đảo của Chị/Em bấm Thả Tim tặng +10 xu cho CẢ HAI!
   - Bản Đồ Kho Báu 30 Chặng (Season Pass miễn phí theo tháng): mỗi câu trả lời đúng cộng +10 điểm hành trình
     (cứ 3 câu lên 1 chặng), cứ 5 chặng mở Rương Siêu Cấp (Thẻ Bài Mới, Sưởi Ấm Trứng, Xu CIECAS & EXP Linh Vật!). */
(function (root) {
  if (root.VuongQuoc) return;

  var CONG_TRINH = [
    { id: "laudai",   ten: "Lâu Đài Pha Lê",       gia: 0,   icon: "🏰", x: 320, y: 128, mau: "#818cf8", moTa: "Trung tâm Vương Quốc lấp lánh của bé!" },
    { id: "daiphun",  ten: "Đài Phun Cầu Vồng",    gia: 30,  icon: "⛲", x: 210, y: 175, mau: "#38bdf8", moTa: "Phun nước 7 sắc cầu vồng tươi mát." },
    { id: "anhdao",   ten: "Vườn Hoa Anh Đào",     gia: 40,  icon: "🌸", x: 432, y: 172, mau: "#f472b6", moTa: "Cánh hoa hồng bay rợp góc đảo." },
    { id: "vongquay", ten: "Vòng Quay Mặt Trời",   gia: 55,  icon: "🎡", x: 128, y: 136, mau: "#fbbf24", moTa: "Ngắm toàn cảnh mây trời từ trên cao!" },
    { id: "khunglong",ten: "Công Viên Khủng Long", gia: 70,  icon: "🦕", x: 514, y: 142, mau: "#34d399", moTa: "Khu vui chơi khủng long hiền lành siêu vui!" },
    { id: "nhakeo",   ten: "Ngôi Nhà Kẹo Ngọt",    gia: 85,  icon: "🏠", x: 165, y: 222, mau: "#fb7185", moTa: "Mái nhà bằng bánh quy & kem dâu." },
    { id: "thienvan", ten: "Đài Thiên Văn Sao",    gia: 100, icon: "🔭", x: 472, y: 222, mau: "#a78bfa", moTa: "Ngắm sao băng & dải ngân hà lung linh." },
    { id: "thaplv",   ten: "Tháp Hộ Mệnh Linh Vật",gia: 120, icon: "🐉", x: 320, y: 232, mau: "#f97316", moTa: "Tiếp sức mạnh cho 8 Linh Vật Thần Thú!" },
    { id: "benthuyen",ten: "Bến Du Thuyền Mây",    gia: 140, icon: "⛵", x: 84,  y: 196, mau: "#0ea5e9", moTa: "Đón gió mây đi phiêu lưu khắp nơi." },
    { id: "sanbong",  ten: "Sân Vận Động Mini",    gia: 160, icon: "🏟️", x: 556, y: 196, mau: "#22c55e", moTa: "Nơi luyện Cú Sút Vàng vô địch!" },
    { id: "phithuyen",ten: "Sân Đỗ Phi Thuyền",    gia: 190, icon: "🚀", x: 245, y: 92,  mau: "#e879f9", moTa: "Sẵn sàng bay vào vũ trụ khám phá!" },
    { id: "tuongdai", ten: "Tượng Đài Hoàng Kim",  gia: 240, icon: "👑", x: 396, y: 92,  mau: "#fde047", moTa: "Biểu tượng Chí Tôn: +10 xu thu nhập mỗi ngày!" }
  ];

  // Tạo 30 mốc Bản Đồ Kho Báu Theo Tháng
  var MOC_30 = [];
  for (var m0 = 1; m0 <= 30; m0++) {
    var loai = "xu";
    var xu = 6 + Math.floor(m0 * 0.8);
    var exp = 15 + m0 * 2;
    var nhan = "+" + xu + " xu";
    var icon = "🪙";
    var sieu = (m0 % 5 === 0);
    if (m0 === 5)  { xu = 25; exp = 50;  icon = "🎁"; nhan = "Rương 5: +25 xu"; }
    if (m0 === 10) { loai = "the"; xu = 30; exp = 70; icon = "🃏"; nhan = "Rương 10: +1 Thẻ MỚI & 30 xu"; }
    if (m0 === 15) { loai = "trung"; xu = 40; exp = 90; icon = "🥚"; nhan = "Rương 15: Ấp ĐẦY Trứng & 40 xu"; }
    if (m0 === 20) { loai = "the"; xu = 50; exp = 120; icon = "🃏"; nhan = "Rương 20: +1 Thẻ MỚI & 50 xu"; }
    if (m0 === 25) { xu = 70; exp = 160; icon = "💎"; nhan = "Rương 25: +70 xu & 160 EXP"; }
    if (m0 === 30) { loai = "vua"; xu = 120; exp = 300; icon = "👑"; nhan = "VUA KHO BÁU: +120 xu & 2 Thẻ!"; }
    MOC_30.push({ moc: m0, canDiem: m0 * 30, loai: loai, xu: xu, exp: exp, icon: icon, nhan: nhan, sieu: sieu });
  }

  var BE_CUR = (localStorage.getItem("ll_be_hien_tai") || "lucie").toLowerCase();
  if (BE_CUR !== "lucas") BE_CUR = "lucie";
  var TAB_CUR = "dao"; // dao | bando
  var XEM_DAO = BE_CUR;

  function homNay() {
    var d = new Date();
    var m = String(d.getMonth() + 1); if (m.length < 2) m = "0" + m;
    var ng = String(d.getDate()); if (ng.length < 2) ng = "0" + ng;
    return d.getFullYear() + "-" + m + "-" + ng;
  }
  function thangNay() {
    var d = new Date();
    var m = String(d.getMonth() + 1); if (m.length < 2) m = "0" + m;
    return d.getFullYear() + "-" + m;
  }
  function rdJson(k, def) { try { var v = JSON.parse(localStorage.getItem(k)); return v == null ? def : v; } catch (e) { return def; } }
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
        root.ViSao.dieuChinhXu(be, delta, lyDo || "Đảo Bay Vương Quốc");
        return;
      }
    } catch (e) {}
    localStorage.setItem("ll_ciecas_" + be, String(Math.max(0, docXu(be) + delta)));
  }

  function docState(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var k = "ll_vuongquoc_" + b;
    var def = { ct: { laudai: 1 }, thuNgay: "", thamNgay: "", timNhan: 0, thang: thangNay(), diemThang: 0, mocNhan: {} };
    var o = rdJson(k, null);
    if (!o || typeof o !== "object") return def;
    if (!o.ct || typeof o.ct !== "object") o.ct = { laudai: 1 };
    if (!o.ct.laudai) o.ct.laudai = 1;
    if (o.thang !== thangNay()) { o.thang = thangNay(); o.diemThang = 0; o.mocNhan = {}; }
    if (!o.mocNhan || typeof o.mocNhan !== "object") o.mocNhan = {};
    return Object.assign(def, o);
  }
  function luuState(be, st) { wrJson("ll_vuongquoc_" + (be === "lucas" ? "lucas" : "lucie"), st); }

  function tongCapDao(be) {
    var st = docState(be), t = 0, so = 0;
    for (var k in st.ct) if (st.ct[k] > 0) { so++; t += st.ct[k]; }
    return { so: so, tongCap: t };
  }

  function thuNhapNgay(be) {
    var st = docState(be), sum = 0;
    for (var k in st.ct) if (st.ct[k] > 0) sum += st.ct[k] * 2;
    if (st.ct.tuongdai > 0) sum += 10;
    return Math.max(4, sum);
  }

  function congDiemHanhTrinh(be, diem) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var st = docState(b);
    st.diemThang = (st.diemThang || 0) + (diem || 10);
    luuState(b, st);
    capNhatNutTrangChu();
    return st.diemThang;
  }

  function demQuaChoNhan(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var st = docState(b), hn = homNay(), dem = 0;
    if (st.thuNgay !== hn) dem++;
    for (var i = 0; i < MOC_30.length; i++) {
      var m = MOC_30[i];
      if (st.diemThang >= m.canDiem && !st.mocNhan[m.moc]) dem++;
    }
    return dem;
  }

  function phatMung() {
    try {
      if (root.NhacNen && root.NhacNen.chucMung) root.NhacNen.chucMung();
      if (root.TheGioiThuCung && root.TheGioiThuCung.phaoHoa) root.TheGioiThuCung.phaoHoa();
    } catch (e) {}
  }

  // Vẽ Toàn Cảnh Đảo Bay 3D SVG siêu sắc nét theo các công trình đã xây!
  function veDaoBaySvg(be, st) {
    var laChi = be === "lucie";
    var items = "";
    for (var i = 0; i < CONG_TRINH.length; i++) {
      var c = CONG_TRINH[i];
      var cap = st.ct[c.id] || 0;
      if (cap <= 0) {
        items += '<g transform="translate(' + c.x + ',' + c.y + ')" opacity="0.45">' +
          '<ellipse cx="0" cy="10" rx="22" ry="8" fill="#1e293b" stroke="#94a3b8" stroke-width="1.5" stroke-dasharray="4 3"/>' +
          '<text x="0" y="6" text-anchor="middle" fill="#cbd5e1" font-size="14" font-weight="800">+</text></g>';
        continue;
      }
      var sc = 1 + (cap - 1) * 0.14;
      var glow = cap >= 3 ? '<circle cx="0" cy="-6" r="28" fill="' + c.mau + '" opacity="0.28"/>' : '';
      var stars = cap === 1 ? "★" : (cap === 2 ? "★★" : "★★★");
      var hinh = "";
      if (c.id === "laudai") {
        hinh = '<rect x="-24" y="-22" width="48" height="30" rx="4" fill="#e0e7ff" stroke="#4338ca" stroke-width="2.2"/>' +
          '<polygon points="-28,-22 -16,-44 -4,-22" fill="#ec4899"/><polygon points="4,-22 16,-44 28,-22" fill="#ec4899"/>' +
          '<polygon points="-12,-26 0,-54 12,-26" fill="#fde047" stroke="#b45309" stroke-width="1.8"/>' +
          '<path d="M-8,8 V-8 A8,8 0 0,1 8,-8 V8 Z" fill="#312e81"/>';
      } else if (c.id === "vongquay") {
        hinh = '<circle cx="0" cy="-22" r="20" fill="none" stroke="#fde047" stroke-width="3.5"/>' +
          '<circle cx="0" cy="-22" r="10" fill="none" stroke="#f472b6" stroke-width="2"/>' +
          '<line x1="0" y1="-22" x2="-12" y2="8" stroke="#fff" stroke-width="3"/><line x1="0" y1="-22" x2="12" y2="8" stroke="#fff" stroke-width="3"/>' +
          '<circle cx="0" cy="-42" r="4" fill="#ef4444"/><circle cx="20" cy="-22" r="4" fill="#38bdf8"/><circle cx="-20" cy="-22" r="4" fill="#22c55e"/>';
      } else if (c.id === "phithuyen") {
        hinh = '<ellipse cx="0" cy="6" rx="22" ry="7" fill="#475569" stroke="#38bdf8" stroke-width="2"/>' +
          '<path d="M0,-38 C12,-24 12,-4 8,4 H-8 C-12,-4 -12,-24 0,-38 Z" fill="#f8fafc" stroke="#4f46e5" stroke-width="2"/>' +
          '<polygon points="-8,-4 -17,6 -8,4" fill="#ec4899"/><polygon points="8,-4 17,6 8,4" fill="#ec4899"/>' +
          '<circle cx="0" cy="-16" r="5" fill="#38bdf8"/>';
      } else if (c.id === "tuongdai") {
        hinh = '<rect x="-18" y="-4" width="36" height="12" rx="4" fill="#78350f" stroke="#fde047" stroke-width="2"/>' +
          '<polygon points="-16,-4 -12,-28 -4,-16 0,-34 4,-16 12,-28 16,-4" fill="#fde047" stroke="#b45309" stroke-width="2.2"/>' +
          '<circle cx="0" cy="-35" r="4" fill="#38bdf8"/>';
      } else {
        hinh = '<circle cx="0" cy="-10" r="20" fill="' + c.mau + '" stroke="#ffffff" stroke-width="2.5"/>' +
          '<text x="0" y="-3" text-anchor="middle" font-size="22">' + c.icon + '</text>';
      }
      items += '<g transform="translate(' + c.x + ',' + c.y + ') scale(' + sc.toFixed(2) + ')">' +
        glow +
        '<ellipse cx="0" cy="10" rx="24" ry="8" fill="rgba(15,23,42,0.34)"/>' +
        hinh +
        '<rect x="-22" y="10" width="44" height="13" rx="6" fill="rgba(15,23,42,0.85)" stroke="#fde047" stroke-width="1"/>' +
        '<text x="0" y="19.5" text-anchor="middle" fill="#fde047" font-size="9" font-weight="900">' + stars + '</text>' +
      '</g>';
    }

    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 310" style="width:100%;height:auto;max-height:280px;display:block;border-radius:18px;border:2.5px solid #fde047;">' +
      '<defs>' +
        '<linearGradient id="vqSky" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="' + (laChi ? "#3b0764" : "#0c4a6e") + '"/>' +
          '<stop offset="55%" stop-color="' + (laChi ? "#9d174d" : "#0284c7") + '"/>' +
          '<stop offset="100%" stop-color="' + (laChi ? "#fbcfe8" : "#bae6fd") + '"/>' +
        '</linearGradient>' +
        '<linearGradient id="vqGrass" x1="0" y1="0" x2="0" y2="1">' +
          '<stop offset="0%" stop-color="#86efac"/><stop offset="100%" stop-color="#16a34a"/>' +
        '</linearGradient>' +
      '</defs>' +
      '<rect width="640" height="310" fill="url(#vqSky)"/>' +
      // Cầu vồng nền & mây bồng bềnh
      '<path d="M90,150 A230,150 0 0,1 550,150" fill="none" stroke="#fde047" stroke-width="8" opacity="0.25"/>' +
      '<path d="M104,150 A216,136 0 0,1 536,150" fill="none" stroke="#f472b6" stroke-width="7" opacity="0.25"/>' +
      '<path d="M118,150 A202,122 0 0,1 522,150" fill="none" stroke="#38bdf8" stroke-width="7" opacity="0.25"/>' +
      '<g fill="#ffffff" opacity="0.65">' +
        '<ellipse cx="90" cy="56" rx="34" ry="13"/><ellipse cx="112" cy="50" rx="22" ry="11"/>' +
        '<ellipse cx="545" cy="64" rx="38" ry="14"/><ellipse cx="520" cy="58" rx="22" ry="11"/>' +
      '</g>' +
      // Đáy đá nổi 3D của Đảo Bay + thác nước cầu vồng đổ xuống mây!
      '<polygon points="62,188 578,188 495,286 320,304 148,282" fill="#78350f" stroke="#451a03" stroke-width="3"/>' +
      '<polygon points="118,195 320,296 245,274 140,224" fill="#92400e"/>' +
      '<polygon points="520,195 320,296 420,276 490,224" fill="#451a03" opacity="0.5"/>' +
      '<path d="M292,235 Q310,272 302,310 H336 Q344,272 326,235 Z" fill="#38bdf8" opacity="0.82"/>' +
      // Mặt cỏ xanh ngọc hình bầu dục rộng
      '<ellipse cx="320" cy="182" rx="272" ry="96" fill="#15803d"/>' +
      '<ellipse cx="320" cy="174" rx="268" ry="92" fill="url(#vqGrass)" stroke="#bbf7d0" stroke-width="3"/>' +
      // Lối đi đá lát vòng tròn giữa đảo
      '<ellipse cx="320" cy="176" rx="145" ry="48" fill="none" stroke="#fef3c7" stroke-width="10" opacity="0.65"/>' +
      items +
    '</svg>';
  }

  function moModal(tab, beMacDinh) {
    if (tab) TAB_CUR = tab;
    if (beMacDinh === "lucie" || beMacDinh === "lucas") {
      BE_CUR = beMacDinh;
      XEM_DAO = beMacDinh;
      localStorage.setItem("ll_be_hien_tai", BE_CUR);
    }
    var old = document.getElementById("ll-modal-vuongquoc");
    if (old && old.parentNode) old.parentNode.removeChild(old);

    var xu = docXu(BE_CUR);
    var stCua = docState(BE_CUR);
    var stXem = docState(XEM_DAO);
    var hn = homNay();
    var laNhaMinh = (XEM_DAO === BE_CUR);
    var kia = BE_CUR === "lucie" ? "lucas" : "lucie";

    var bodyHtml = "";
    if (TAB_CUR === "dao") {
      var tn = thuNhapNgay(BE_CUR);
      var daThu = stCua.thuNgay === hn;
      var daTham = stCua.thamNgay === hn;
      var tc = tongCapDao(XEM_DAO);

      var cards = CONG_TRINH.map(function (c) {
        var cap = stXem.ct[c.id] || 0;
        var giaNang = cap === 0 ? c.gia : Math.round((c.gia || 35) * (cap === 1 ? 0.8 : 1.2));
        var nut = "";
        if (!laNhaMinh) {
          nut = '<div style="font-size:12px;color:' + (cap > 0 ? "#4ade80" : "#64748b") + ';font-weight:800;">' + (cap > 0 ? ("Đã xây Cấp " + cap + " ★") : "Chưa xây") + '</div>';
        } else if (cap >= 3) {
          nut = '<div style="padding:6px;border-radius:10px;background:#065f46;color:#6ee7b7;font-weight:900;font-size:12px;">👑 Tối đa Cấp 3!</div>';
        } else if (cap === 0) {
          nut = '<button type="button" data-build="' + c.id + '" style="width:100%;padding:7px;border:0;border-radius:10px;background:' + (xu >= giaNang ? "linear-gradient(135deg,#fde047,#f59e0b)" : "#475569") + ';color:' + (xu >= giaNang ? "#1e1b4b" : "#cbd5e1") + ';font-weight:900;font-size:12.5px;cursor:pointer;">🔨 Xây ngay (' + giaNang + ' xu)</button>';
        } else {
          nut = '<button type="button" data-build="' + c.id + '" style="width:100%;padding:7px;border:0;border-radius:10px;background:' + (xu >= giaNang ? "linear-gradient(135deg,#38bdf8,#2563eb)" : "#475569") + ';color:#fff;font-weight:900;font-size:12.5px;cursor:pointer;">⬆️ Nâng Cấp ' + (cap + 1) + ' (' + giaNang + ' xu)</button>';
        }
        return '<div style="background:#1e293b;border:2px solid ' + (cap > 0 ? c.mau : "#334155") + ';border-radius:15px;padding:9px;text-align:center;display:flex;flex-direction:column;justify-content:space-between;gap:5px;">' +
          '<div><div style="font-size:28px;">' + c.icon + '</div>' +
          '<div style="font-size:13.5px;font-weight:900;color:#fde047;">' + c.ten + '</div>' +
          '<div style="font-size:11px;color:#cbd5e1;margin:2px 0;">' + c.moTa + '</div>' +
          '<div style="font-size:11px;color:#34d399;font-weight:800;">' + (cap > 0 ? ("Cấp " + cap + " · +" + (cap * 2 + (c.id === "tuongdai" ? 10 : 0)) + " xu/ngày") : "Chưa xây") + '</div></div>' +
          nut + '</div>';
      }).join("");

      bodyHtml =
        '<div style="margin-bottom:10px;">' + veDaoBaySvg(XEM_DAO, stXem) + '</div>' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;background:#1e1b4b;border:2px solid #818cf8;border-radius:16px;padding:10px 14px;margin-bottom:12px;">' +
          '<div>' +
            '<div style="font-weight:900;font-size:15px;color:#fde047;">🏝️ Đảo của ' + (XEM_DAO === "lucie" ? "Chị Lucie" : "Em Lucas") + ' · ' + tc.so + '/12 Công trình · ❤️ ' + (stXem.timNhan || 0) + ' Tim</div>' +
            '<div style="font-size:12px;color:#bae6fd;">Thu nhập Vương Quốc hôm nay: <b>+' + tn + ' xu CIECAS/ngày</b></div>' +
          '</div>' +
          '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
            (laNhaMinh
              ? (daThu ? '<span style="padding:7px 12px;border-radius:12px;background:#065f46;color:#6ee7b7;font-weight:900;font-size:12.5px;">✓ Đã thu ' + tn + ' xu hôm nay</span>'
                       : '<button type="button" id="ll-vq-thu" style="border:0;border-radius:12px;padding:8px 14px;background:linear-gradient(135deg,#fde047,#f59e0b);color:#1e1b4b;font-weight:900;font-size:13.5px;cursor:pointer;box-shadow:0 3px 0 #b45309;">💰 Thu Hoạch +' + tn + ' xu!</button>') +
                '<button type="button" id="ll-vq-tham" style="border:0;border-radius:12px;padding:8px 14px;background:linear-gradient(135deg,#ec4899,#db2777);color:#fff;font-weight:900;font-size:13.5px;cursor:pointer;">✈️ Sang thăm Đảo ' + (kia === "lucie" ? "Lucie" : "Lucas") + '</button>'
              : (daTham ? '<span style="padding:7px 12px;border-radius:12px;background:#065f46;color:#6ee7b7;font-weight:900;font-size:12.5px;">✓ Đã thả tim tặng quà hôm nay!</span>'
                        : '<button type="button" id="ll-vq-tim" style="border:0;border-radius:12px;padding:8px 16px;background:linear-gradient(135deg,#ec4899,#e11d48);color:#fff;font-weight:900;font-size:14px;cursor:pointer;box-shadow:0 3px 0 #9f1239;">❤️ Thả Tim Tặng +10 xu Cho Cả Hai!</button>') +
                '<button type="button" id="ll-vq-venha" style="border:0;border-radius:12px;padding:8px 14px;background:#38bdf8;color:#0f172a;font-weight:900;font-size:13.5px;cursor:pointer;">🏠 Về Đảo của mình</button>') +
          '</div>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:9px;">' + cards + '</div>';
    } else {
      // Tab Bản Đồ Kho Báu 30 Chặng Tháng Này
      var diem = stCua.diemThang || 0;
      var changHien = Math.min(30, Math.floor(diem / 30));
      var pct = Math.min(100, Math.round((diem / 900) * 100));

      var o30 = MOC_30.map(function (m) {
        var dat = diem >= m.canDiem;
        var da = !!stCua.mocNhan[m.moc];
        return '<div style="background:' + (m.sieu ? "linear-gradient(180deg,#581c87,#1e1b4b)" : (dat ? "#064e3b" : "#1e293b")) + ';border:2px solid ' + (dat && !da ? "#fde047" : (m.sieu ? "#e879f9" : (da ? "#34d399" : "#334155"))) + ';border-radius:14px;padding:8px 6px;text-align:center;">' +
          '<div style="font-size:10.5px;font-weight:900;color:' + (m.sieu ? "#fde047" : "#93c5fd") + ';">CHẶNG ' + m.moc + '</div>' +
          '<div style="font-size:24px;margin:2px 0;">' + m.icon + '</div>' +
          '<div style="font-size:11px;font-weight:800;color:#fff;min-height:26px;">' + m.nhan + '</div>' +
          (da ? '<span style="font-size:10.5px;color:#6ee7b7;font-weight:900;">✓ Đã mở</span>'
              : dat ? '<button type="button" data-pass="' + m.moc + '" style="width:100%;padding:5px;border:0;border-radius:8px;background:#fde047;color:#1e1b4b;font-weight:900;font-size:11px;cursor:pointer;">🎁 NHẬN!</button>'
                    : '<span style="font-size:10.5px;color:#94a3b8;">Cần ' + m.canDiem + ' đ</span>') +
        '</div>';
      }).join("");

      bodyHtml =
        '<div style="background:linear-gradient(135deg,#1e1b4b,#312e81);border:2px solid #fde047;border-radius:18px;padding:12px 16px;margin-bottom:12px;">' +
          '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;">' +
            '<div style="font-size:16px;font-weight:900;color:#fde047;">🗺️ BẢN ĐỒ KHO BÁU THÁNG ' + thangNay() + ' · Đang ở Chặng ' + changHien + '/30</div>' +
            '<div style="font-size:13px;color:#4ade80;font-weight:800;">Điểm hành trình: ' + diem + '/900 (Mỗi câu đúng +10 điểm!)</div>' +
          '</div>' +
          '<div style="height:14px;background:#0f172a;border-radius:999px;border:1.5px solid #fde047;margin-top:8px;overflow:hidden;"><div style="height:100%;width:' + pct + '%;background:linear-gradient(90deg,#38bdf8,#e879f9,#fde047);"></div></div>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(122px,1fr));gap:8px;">' + o30 + '</div>';
    }

    var wrap = document.createElement("div");
    wrap.id = "ll-modal-vuongquoc";
    wrap.setAttribute("data-giu-icon", "");
    wrap.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;z-index:99998;background:rgba(10,15,34,.88);display:flex;align-items:center;justify-content:center;padding:10px;font-family:'Baloo 2',system-ui,sans-serif;";
    wrap.innerHTML =
      '<div style="background:#0f172a;color:#fff;max-width:1020px;width:100%;max-height:93vh;overflow:auto;border-radius:26px;padding:16px 18px;border:3px solid #fde047;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">' +
          '<div style="display:flex;align-items:center;gap:10px;">' +
            '<img src="/img/' + BE_CUR + '-3d.jpg" onerror="this.src=\'/img/' + BE_CUR + '.webp\'" alt="" style="width:48px;height:48px;border-radius:50%;object-fit:cover;border:3px solid ' + (BE_CUR === "lucie" ? "#f472b6" : "#38bdf8") + ';">' +
            '<div><h3 style="margin:0;color:#fde047;font-size:21px;">🏰 Đảo Bay Vương Quốc &amp; Bản Đồ 30 Ngày</h3>' +
            '<div style="font-size:13px;color:#34d399;font-weight:800;">' + (BE_CUR === "lucie" ? "Lucie (Lớp 3)" : "Lucas (Lớp 1)") + ' · 💰 ' + xu + ' xu CIECAS</div></div>' +
          '</div>' +
          '<div style="display:flex;gap:8px;align-items:center;">' +
            '<button type="button" id="ll-vq-lucie" style="border:2px solid ' + (BE_CUR === "lucie" ? "#fde047" : "#475569") + ';background:#ec4899;color:#fff;font-weight:800;border-radius:10px;padding:5px 12px;cursor:pointer;">Lucie</button>' +
            '<button type="button" id="ll-vq-lucas" style="border:2px solid ' + (BE_CUR === "lucas" ? "#fde047" : "#475569") + ';background:#0284c7;color:#fff;font-weight:800;border-radius:10px;padding:5px 12px;cursor:pointer;">Lucas</button>' +
            '<button type="button" id="ll-vq-close" style="border:0;background:#ef4444;color:#fff;font-weight:900;border-radius:10px;padding:6px 13px;cursor:pointer;">Đóng</button>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">' +
          '<button type="button" data-vqtab="dao" style="flex:1;min-width:160px;padding:9px;border-radius:13px;border:2px solid ' + (TAB_CUR === "dao" ? "#fde047" : "#334155") + ';background:' + (TAB_CUR === "dao" ? "#0369a1" : "#1e293b") + ';color:#fff;font-weight:900;cursor:pointer;">🏰 Đảo Bay 12 Công Trình</button>' +
          '<button type="button" data-vqtab="bando" style="flex:1;min-width:160px;padding:9px;border-radius:13px;border:2px solid ' + (TAB_CUR === "bando" ? "#fde047" : "#334155") + ';background:' + (TAB_CUR === "bando" ? "#7c3aed" : "#1e293b") + ';color:#fff;font-weight:900;cursor:pointer;">🗺️ Bản Đồ Kho Báu 30 Chặng</button>' +
        '</div>' +
        bodyHtml +
      '</div>';

    wrap.addEventListener("click", function (e) {
      if (e.target === wrap) { wrap.parentNode.removeChild(wrap); return; }
      var el = e.target;
      while (el && el !== wrap && !el.getAttribute("data-vqtab") && !el.getAttribute("data-build") && !el.getAttribute("data-pass")) el = el.parentNode;
      if (!el || el === wrap) return;
      var vt = el.getAttribute("data-vqtab");
      var bd = el.getAttribute("data-build");
      var ps = el.getAttribute("data-pass");
      if (vt) { TAB_CUR = vt; XEM_DAO = BE_CUR; moModal(TAB_CUR, BE_CUR); return; }
      if (bd) {
        var cObj = null;
        for (var i = 0; i < CONG_TRINH.length; i++) if (CONG_TRINH[i].id === bd) cObj = CONG_TRINH[i];
        if (!cObj) return;
        var cap0 = stCua.ct[bd] || 0;
        var cost = cap0 === 0 ? cObj.gia : Math.round((cObj.gia || 35) * (cap0 === 1 ? 0.8 : 1.2));
        if (docXu(BE_CUR) < cost) { alert("Bé cần " + cost + " xu CIECAS để xây/nâng cấp " + cObj.ten + " nhé!"); return; }
        doiXu(BE_CUR, -cost, "Xây " + cObj.ten + " Cấp " + (cap0 + 1));
        stCua.ct[bd] = Math.min(3, cap0 + 1);
        luuState(BE_CUR, stCua);
        phatMung(); capNhatNutTrangChu(); moModal("dao", BE_CUR);
        return;
      }
      if (ps) {
        var mNum = Number(ps);
        var mObj = MOC_30[mNum - 1];
        if (!mObj || stCua.diemThang < mObj.canDiem || stCua.mocNhan[mNum]) return;
        stCua.mocNhan[mNum] = hn;
        luuState(BE_CUR, stCua);
        doiXu(BE_CUR, mObj.xu, "Kho Báu Tháng Chặng " + mNum);
        try {
          var lvSt = rdJson("ll_linhvat_" + BE_CUR, { daMo: ["rong_lua"], dangChon: "rong_lua", exp: {} });
          if (!lvSt.exp) lvSt.exp = {};
          lvSt.exp[lvSt.dangChon || "rong_lua"] = (lvSt.exp[lvSt.dangChon || "rong_lua"] || 0) + mObj.exp;
          wrJson("ll_linhvat_" + BE_CUR, lvSt);
        } catch (err) {}
        if (mObj.loai === "trung" && root.VuonTrung && root.VuonTrung.congDiemAp) root.VuonTrung.congDiemAp(BE_CUR, 30);
        if ((mObj.loai === "the" || mObj.loai === "vua") && root.VuonTrung) {
          var stT = rdJson("ll_trung_the_" + BE_CUR, { bacIdx: 0, diemAp: 0, daNo: 0, the: [], boDaNhan: {} });
          var soRut = mObj.loai === "vua" ? 2 : 1;
          for (var r0 = 0; r0 < soRut; r0++) {
            for (var ti = 1; ti <= 24; ti++) {
              var tid = "t" + (ti < 10 ? "0" + ti : ti);
              if (stT.the.indexOf(tid) < 0) { stT.the.push(tid); break; }
            }
          }
          wrJson("ll_trung_the_" + BE_CUR, stT);
        }
        phatMung(); capNhatNutTrangChu(); moModal("bando", BE_CUR);
      }
    });

    document.body.appendChild(wrap);
    document.getElementById("ll-vq-close").onclick = function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); };
    document.getElementById("ll-vq-lucie").onclick = function () { moModal(TAB_CUR, "lucie"); };
    document.getElementById("ll-vq-lucas").onclick = function () { moModal(TAB_CUR, "lucas"); };
    var bThu = document.getElementById("ll-vq-thu");
    if (bThu) bThu.onclick = function () {
      var tn2 = thuNhapNgay(BE_CUR);
      stCua.thuNgay = hn; luuState(BE_CUR, stCua);
      doiXu(BE_CUR, tn2, "Thu hoạch Xu Đảo Bay Vương Quốc");
      phatMung(); capNhatNutTrangChu(); moModal("dao", BE_CUR);
    };
    var bTham = document.getElementById("ll-vq-tham");
    if (bTham) bTham.onclick = function () { XEM_DAO = kia; moModal("dao"); };
    var bVe = document.getElementById("ll-vq-venha");
    if (bVe) bVe.onclick = function () { XEM_DAO = BE_CUR; moModal("dao"); };
    var bTim = document.getElementById("ll-vq-tim");
    if (bTim) bTim.onclick = function () {
      stCua.thamNgay = hn; luuState(BE_CUR, stCua);
      var stKia = docState(kia);
      stKia.timNhan = (stKia.timNhan || 0) + 1; luuState(kia, stKia);
      doiXu(BE_CUR, 10, "Sang thăm thả tim Đảo của chị/em");
      doiXu(kia, 10, "Nhận tim từ Đảo của chị/em");
      phatMung(); capNhatNutTrangChu(); moModal("dao");
    };
  }

  function capNhatNutTrangChu() {
    var dai = document.getElementById("ll-dai-linh-vat");
    if (!dai || !dai.lastElementChild) return;
    var qTong = demQuaChoNhan("lucie") + demQuaChoNhan("lucas");
    var btn = document.getElementById("ll-home-vq-btn");
    if (!btn) {
      btn = document.createElement("button");
      btn.id = "ll-home-vq-btn";
      btn.type = "button";
      btn.style.cssText = "border:0;border-radius:14px;padding:9px 14px;background:linear-gradient(135deg,#0ea5e9,#4f46e5);color:#fff;font:900 14px/1.1 inherit;cursor:pointer;box-shadow:0 3px 0 #312e81;";
      dai.lastElementChild.appendChild(btn);
    }
    btn.innerHTML = "🏰 Đảo Bay &amp; 30 Ngày" + (qTong > 0 ? ' <span style="background:#fde047;color:#1e1b4b;border-radius:999px;padding:1px 7px;margin-left:4px;font-size:12px;">+' + qTong + '</span>' : '');
    btn.onclick = function () { moModal("dao", BE_CUR); };
  }

  root.VuongQuoc = {
    mo: moModal,
    congDiemHanhTrinh: congDiemHanhTrinh,
    tongCapDao: tongCapDao,
    capNhatNutTrangChu: capNhatNutTrangChu
  };

  function boot() {
    setTimeout(capNhatNutTrangChu, 450);
    setTimeout(capNhatNutTrangChu, 1250);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  window.addEventListener("dongbo", capNhatNutTrangChu);
})(window);
