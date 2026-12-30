/* TỦ ĐỒ 12 KHUNG & TRANG PHỤC AVATAR HOÀNG GIA + BẢNG VÀNG 6 KỶ LỤC GIA ĐÌNH + GIỌNG KHEN CÁ NHÂN HÓA (30/12/2026)
   - Tương thích 100% Smart TV LG (Chrome 68 / ES5 thuần, 0 optional chaining, 0 inset, 0 backdrop-filter, 0 shadowBlur).
   - 12 Khung & Trang Phục Avatar Hoàng Gia: chọn là đổi NGAY khung phát sáng + huy hiệu đội trên đầu Avatar Lucie & Lucas ở Trang Chủ!
   - Bảng Vàng Kỷ Lục Gia Đình lưu chuỗi đúng dài nhất, ngày chăm chỉ nhất, sát thương Boss, đợt Thủ Thành, Đảo Bay & Bộ Sưu Tập.
   - Khi bé phá kỷ lục cũ trong lúc trả lời câu hỏi -> nổ pháo hoa + hiện bảng vàng + giọng đọc khen ĐÍCH DANH "Chị Tường San" / "Em Tường Minh"! */
(function (root) {
  if (root.KhungKyLuc) return;

  var KHUNG_DS = [
    { id: "mac_dinh",  ten: "Ánh Sao Cơ Bản",       gia: 0,   badge: "⭐", vien: "#f472b6", vien2: "#38bdf8", glow: "rgba(255,255,255,.35)", moTa: "Khung cơ bản tươi sáng của hai chị em." },
    { id: "sieu_nhan", ten: "Siêu Nhân Tia Chớp",   gia: 0,   badge: "⚡", vien: "#facc15", vien2: "#ef4444", glow: "rgba(250,204,21,.5)",   moTa: "Mở sẵn miễn phí! Viền vàng tia chớp siêu ngầu." },
    { id: "hoang_gia", ten: "Vương Miện Hoàng Gia", gia: 35,  badge: "👑", vien: "#fde047", vien2: "#d97706", glow: "rgba(253,224,71,.6)",   moTa: "Vương miện vàng kim tỏa sáng rực rỡ!" },
    { id: "bang_tuyet",ten: "Công Chúa / Hoàng Tử Băng", gia: 50, badge: "❄️", vien: "#67e8f9", vien2: "#0284c7", glow: "rgba(56,189,248,.6)", moTa: "Khung pha lê băng tuyết mát lạnh lung linh." },
    { id: "ao_dai",    ten: "Áo Dài Hoa Mai Tết",   gia: 60,  badge: "🏮", vien: "#ef4444", vien2: "#facc15", glow: "rgba(239,68,68,.55)",   moTa: "Đỏ thắm hoa mai đón xuân may mắn!" },
    { id: "rong_lua",  ten: "Giáp Rồng Lửa Lạc Việt",gia: 70, badge: "🐉", vien: "#fb923c", vien2: "#dc2626", glow: "rgba(249,115,22,.6)",   moTa: "Ngọn lửa anh hùng bất khả chiến bại!" },
    { id: "bong_vang", ten: "Siêu Sao Quả Bóng Vàng",gia: 80, badge: "⚽", vien: "#4ade80", vien2: "#facc15", glow: "rgba(74,222,128,.55)",  moTa: "Dành cho vua phá lưới 60 trận Sút Phạt Đền!" },
    { id: "phi_hanh",  ten: "Phi Hành Gia Vũ Trụ",  gia: 90,  badge: "🚀", vien: "#818cf8", vien2: "#38bdf8", glow: "rgba(129,140,248,.6)",  moTa: "Vòng tinh vân khám phá các hành tinh xa!" },
    { id: "ky_lan",    ten: "Hào Quang Kỳ Lân",     gia: 110, badge: "🦄", vien: "#f472b6", vien2: "#a855f7", glow: "rgba(232,121,249,.6)",  moTa: "Sắc màu cầu vồng phép thuật siêu đáng yêu!" },
    { id: "phap_su",   ten: "Pháp Sư Tinh Tú",      gia: 130, badge: "🔮", vien: "#c084fc", vien2: "#4f46e5", glow: "rgba(192,132,252,.6)",  moTa: "Ánh sáng trí tuệ mở mọi câu đố khó!" },
    { id: "kim_cuong", ten: "Kim Cương Bất Bại",    gia: 160, canThe: 12, badge: "💎", vien: "#e0f2fe", vien2: "#0ea5e9", glow: "rgba(103,232,249,.7)", moTa: "Lấp lánh kim cương (hoặc mở FREE khi đủ 12 Thẻ Bài)!" },
    { id: "ngan_ha",   ten: "Chí Tôn Ngân Hà",      gia: 220, canThe: 18, badge: "🌌", vien: "#fde047", vien2: "#9333ea", glow: "rgba(250,204,21,.75)", moTa: "Huyền thoại tối thượng (hoặc mở FREE khi đủ 18 Thẻ Bài)!" }
  ];

  var KHEN_LUCIE = [
    "Chị Tường San xuất sắc quá!",
    "Chị Tường San thông minh tuyệt đỉnh luôn!",
    "Quá giỏi luôn chị Tường San lớp 3A6 ơi!",
    "Chị Tường San vừa tạo nên siêu chuỗi rồi!"
  ];
  var KHEN_LUCAS = [
    "Em Tường Minh siêu cừ luôn!",
    "Em Tường Minh giỏi quá đi mất!",
    "Tuyệt vời quá em Tường Minh lớp 1A5 ơi!",
    "Em Tường Minh thông minh số một!"
  ];

  var BE_CUR = (localStorage.getItem("ll_be_hien_tai") || "lucie").toLowerCase();
  if (BE_CUR !== "lucas") BE_CUR = "lucie";
  var TAB_CUR = "tudo"; // tudo | kyluc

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
        root.ViSao.dieuChinhXu(be, delta, lyDo || "Tủ Đồ Avatar");
        return;
      }
    } catch (e) {}
    localStorage.setItem("ll_ciecas_" + be, String(Math.max(0, docXu(be) + delta)));
  }

  function docTuDo(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var o = rdJson("ll_tudo_" + b, null);
    if (!o || typeof o !== "object") return { daMo: ["mac_dinh", "sieu_nhan"], dangDeo: "sieu_nhan" };
    if (!Array.isArray(o.daMo)) o.daMo = ["mac_dinh", "sieu_nhan"];
    if (!o.dangDeo) o.dangDeo = "sieu_nhan";
    return o;
  }
  function luuTuDo(be, st) { wrJson("ll_tudo_" + (be === "lucas" ? "lucas" : "lucie"), st); }

  function timKhung(id) {
    for (var i = 0; i < KHUNG_DS.length; i++) if (KHUNG_DS[i].id === id) return KHUNG_DS[i];
    return KHUNG_DS[0];
  }

  function docKyLuc(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var def = { chuoiMax: 0, ngayMax: 0, bossMax: 0, thuThanhMax: 0 };
    var o = rdJson("ll_kyluc_" + b, null);
    return (o && typeof o === "object") ? Object.assign(def, o) : def;
  }
  function luuKyLuc(be, o) { wrJson("ll_kyluc_" + (be === "lucas" ? "lucas" : "lucie"), o); }

  function capNhatKyLucChuoi(be, chuoiHien) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var kl = docKyLuc(b);
    var pha = false;
    if (chuoiHien >= 4 && chuoiHien > (kl.chuoiMax || 0)) {
      kl.chuoiMax = chuoiHien;
      pha = true;
    } else if (chuoiHien > (kl.chuoiMax || 0)) {
      kl.chuoiMax = chuoiHien;
    }
    // Cap nhat ky luc so cau dung trong 1 ngay
    var nk = rdJson("giaDinh_nhatKy", []);
    if (Array.isArray(nk)) {
      var d0 = new Date(); d0.setHours(0, 0, 0, 0);
      var t0 = d0.getTime(), hn = 0;
      for (var i = 0; i < nk.length; i++) if (nk[i] && nk[i].c === b && nk[i].ok && (nk[i].t || 0) >= t0) hn++;
      if (hn > (kl.ngayMax || 0)) kl.ngayMax = hn;
    }
    luuKyLuc(b, kl);
    if (pha) {
      try {
        if (root.NhacNen && root.NhacNen.chucMung) root.NhacNen.chucMung();
        if (root.TheGioiThuCung && root.TheGioiThuCung.phaoHoa) root.TheGioiThuCung.phaoHoa();
      } catch (e) {}
      return { pha: true, ten: b === "lucie" ? "Chị Tường San" : "Em Tường Minh", chuoi: chuoiHien };
    }
    return { pha: false, chuoi: chuoiHien };
  }

  function cauKhenDichDanh(be, chuoi) {
    var ds = be === "lucas" ? KHEN_LUCAS : KHEN_LUCIE;
    if (chuoi === 5 || chuoi === 10) return (be === "lucas" ? "Em Tường Minh" : "Chị Tường San") + " đúng liên tiếp " + chuoi + " câu rồi! Siêu đỉnh luôn!";
    return ds[Math.floor(Math.random() * ds.length)];
  }

  // Áp dụng Khung Avatar Hoàng Gia trực tiếp lên đầu Trang Chủ!
  function apDungKhungTrangChu() {
    var laTrangChu = (location.pathname === "/" || /\/index\.html$/i.test(location.pathname)) && location.pathname.indexOf("/games/") === -1;
    if (!laTrangChu) return;
    var kids = document.querySelector("header .kids");
    if (!kids) return;
    ["lucie", "lucas"].forEach(function (be) {
      var img = kids.querySelector(be === "lucie" ? ".hface.pink" : ".hface.blue");
      if (!img) return;
      var td = docTuDo(be);
      var k = timKhung(td.dangDeo);
      img.style.borderColor = k.vien;
      if (!root.CHE_DO_TV) img.style.boxShadow = "0 0 0 4px " + k.vien2 + ", 0 6px 14px " + k.glow;
      var wrap = img.parentNode;
      if (wrap && !wrap.classList.contains("ll-av-wrap")) {
        var sp = document.createElement("span");
        sp.className = "ll-av-wrap";
        sp.style.cssText = "position:relative;display:inline-flex;align-items:center;justify-content:center;cursor:pointer;";
        sp.title = "Bấm đổi Tủ Đồ Avatar của " + (be === "lucie" ? "Lucie" : "Lucas");
        sp.onclick = function () { moModal("tudo", be); };
        wrap.insertBefore(sp, img);
        sp.appendChild(img);
        var bd = document.createElement("span");
        bd.className = "ll-av-bd";
        bd.setAttribute("data-giu-icon", "");
        bd.style.cssText = "position:absolute;top:-10px;right:-6px;font-size:20px;line-height:1;background:#0f172a;border:2px solid #fde047;border-radius:50%;width:28px;height:28px;display:flex;align-items:center;justify-content:center;";
        sp.appendChild(bd);
        wrap = sp;
      }
      var bdEl = wrap ? wrap.querySelector(".ll-av-bd") : null;
      if (bdEl) { bdEl.textContent = k.badge; bdEl.style.borderColor = k.vien; }
    });
  }

  function vePreviewAvatar(be, khung, size) {
    var w = size || 72;
    return '<div style="position:relative;display:inline-flex;width:' + w + 'px;height:' + w + 'px;margin:4px auto;">' +
      '<img src="/img/' + be + '-3d.jpg" onerror="this.src=\'/img/' + be + '.webp\'" alt="" style="width:100%;height:100%;border-radius:50%;object-fit:cover;border:4px solid ' + khung.vien + ';outline:3px solid ' + khung.vien2 + ';background:#fff;">' +
      '<span style="position:absolute;top:-8px;right:-6px;width:28px;height:28px;border-radius:50%;background:#0f172a;border:2px solid ' + khung.vien + ';display:flex;align-items:center;justify-content:center;font-size:16px;">' + khung.badge + '</span>' +
    '</div>';
  }

  function moModal(tab, beMacDinh) {
    if (tab) TAB_CUR = tab;
    if (beMacDinh === "lucie" || beMacDinh === "lucas") {
      BE_CUR = beMacDinh;
      localStorage.setItem("ll_be_hien_tai", BE_CUR);
    }
    var old = document.getElementById("ll-modal-khung");
    if (old && old.parentNode) old.parentNode.removeChild(old);

    var xu = docXu(BE_CUR);
    var td = docTuDo(BE_CUR);
    var soThe = (root.VuonTrung && root.VuonTrung.buffTheBai) ? root.VuonTrung.buffTheBai(BE_CUR) : 0;

    var bodyHtml = "";
    if (TAB_CUR === "tudo") {
      bodyHtml = '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(168px,1fr));gap:10px;">' +
        KHUNG_DS.map(function (k) {
          var mo = td.daMo.indexOf(k.id) >= 0 || k.gia === 0 || (k.canThe && soThe >= k.canThe);
          if (mo && td.daMo.indexOf(k.id) < 0) { td.daMo.push(k.id); luuTuDo(BE_CUR, td); }
          var dang = td.dangDeo === k.id;
          var nut = dang
            ? '<div style="padding:7px;border-radius:10px;background:#10b981;color:#fff;font-weight:900;font-size:12.5px;">✓ ĐANG ĐEO</div>'
            : mo
              ? '<button type="button" data-wear-k="' + k.id + '" style="width:100%;padding:7px;border:0;border-radius:10px;background:#38bdf8;color:#0f172a;font-weight:900;font-size:13px;cursor:pointer;">Đeo ngay!</button>'
              : '<button type="button" data-buy-k="' + k.id + '" style="width:100%;padding:7px;border:0;border-radius:10px;background:' + (xu >= k.gia ? "#ec4899" : "#475569") + ';color:#fff;font-weight:900;font-size:12.5px;cursor:pointer;">Mở · ' + k.gia + ' xu' + (k.canThe ? (" / " + k.canThe + " thẻ") : "") + '</button>';
          return '<div style="background:' + (dang ? "linear-gradient(180deg,#1e1b4b,#312e81)" : "#1e293b") + ';border:2.5px solid ' + (dang ? "#fde047" : k.vien) + ';border-radius:16px;padding:10px;text-align:center;display:flex;flex-direction:column;justify-content:space-between;gap:5px;">' +
            '<div>' + vePreviewAvatar(BE_CUR, k, 72) +
            '<div style="font-size:14px;font-weight:900;color:#fde047;margin-top:4px;">' + k.ten + '</div>' +
            '<div style="font-size:11px;color:#cbd5e1;margin:3px 0;">' + k.moTa + '</div></div>' +
            nut + '</div>';
        }).join("") + '</div>';
    } else {
      // Tab Bảng Vàng 6 Kỷ Lục Gia Đình
      function chiSo(be) {
        var kl = docKyLuc(be);
        var bt = rdJson("bosstuan_" + be, {});
        var tt = rdJson("thuthanh_" + be, {});
        var dao = (root.VuongQuoc && root.VuongQuoc.tongCapDao) ? root.VuongQuoc.tongCapDao(be) : { so: 1, tongCap: 1 };
        var the = (root.VuonTrung && root.VuonTrung.buffTheBai) ? root.VuonTrung.buffTheBai(be) : 0;
        var hc = (root.TheGioiThuCung && root.TheGioiThuCung.soHuanChuong) ? root.TheGioiThuCung.soHuanChuong(be) : 0;
        return {
          chuoi: kl.chuoiMax || 0,
          ngay: kl.ngayMax || 0,
          boss: Math.max(kl.bossMax || 0, (bt.ha ? bt.ha.length : 0)),
          tt: Math.max(kl.thuThanhMax || 0, tt.dotMax || 0),
          dao: dao.so + " CT (Cấp " + dao.tongCap + ")",
          bst: the + " Thẻ · " + hc + " HC"
        };
      }
      var l = chiSo("lucie"), m = chiSo("lucas");
      var rows = [
        { ic: "🔥", ten: "Chuỗi trả lời đúng dài nhất", lv: l.chuoi + " câu", mv: m.chuoi + " câu" },
        { ic: "📅", ten: "Ngày học chăm chỉ nhất",       lv: l.ngay + " câu/ngày", mv: m.ngay + " câu/ngày" },
        { ic: "⚔️", ten: "Số lần hạ Boss Cuối Tuần",      lv: l.boss + " Boss", mv: m.boss + " Boss" },
        { ic: "🛡️", ten: "Đợt cao nhất Thủ Thành",        lv: "Đợt " + l.tt + "/15", mv: "Đợt " + m.tt + "/15" },
        { ic: "🏰", ten: "Đảo Bay Vương Quốc",            lv: l.dao, mv: m.dao },
        { ic: "🃏", ten: "Kho Báu Thẻ Bài & Huân Chương", lv: l.bst, mv: m.bst }
      ];
      bodyHtml =
        '<div style="background:linear-gradient(135deg,#1e1b4b,#312e81);border:2.5px solid #fde047;border-radius:20px;padding:14px;">' +
          '<div style="display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:8px;align-items:center;padding-bottom:10px;border-bottom:2px solid rgba(250,204,21,.35);text-align:center;">' +
            '<div style="text-align:left;font-weight:900;color:#fde047;font-size:16px;">🏆 HẠNG MỤC KỶ LỤC</div>' +
            '<div style="font-weight:900;color:#fbcfe8;font-size:16px;">👧 Chị Lucie (3A6)</div>' +
            '<div style="font-weight:900;color:#bae6fd;font-size:16px;">👦 Em Lucas (1A5)</div>' +
          '</div>' +
          rows.map(function (r) {
            return '<div style="display:grid;grid-template-columns:1.5fr 1fr 1fr;gap:8px;align-items:center;padding:10px 4px;border-bottom:1px solid rgba(255,255,255,.12);text-align:center;">' +
              '<div style="text-align:left;font-weight:800;font-size:14.5px;color:#fff;">' + r.ic + ' ' + r.ten + '</div>' +
              '<div style="font-weight:900;font-size:15px;color:#fde047;background:rgba(236,72,153,.22);border-radius:10px;padding:5px;">' + r.lv + '</div>' +
              '<div style="font-weight:900;font-size:15px;color:#fde047;background:rgba(14,165,233,.22);border-radius:10px;padding:5px;">' + r.mv + '</div>' +
            '</div>';
          }).join("") +
          '<div style="text-align:center;font-size:12.5px;color:#93c5fd;margin-top:10px;">✨ Hễ bé phá kỷ lục chuỗi đúng từ 4 câu trở lên sẽ nổ pháo hoa &amp; được đọc lời khen đích danh!</div>' +
        '</div>';
    }

    var wrap = document.createElement("div");
    wrap.id = "ll-modal-khung";
    wrap.setAttribute("data-giu-icon", "");
    wrap.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;z-index:99998;background:rgba(10,15,34,.88);display:flex;align-items:center;justify-content:center;padding:10px;font-family:'Baloo 2',system-ui,sans-serif;";
    wrap.innerHTML =
      '<div style="background:#0f172a;color:#fff;max-width:960px;width:100%;max-height:93vh;overflow:auto;border-radius:26px;padding:16px 18px;border:3px solid #fde047;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:10px;">' +
          '<div style="display:flex;align-items:center;gap:10px;">' +
            vePreviewAvatar(BE_CUR, timKhung(td.dangDeo), 52) +
            '<div><h3 style="margin:0;color:#fde047;font-size:21px;">👗 Tủ Đồ Avatar Hoàng Gia &amp; Bảng Vàng Kỷ Lục</h3>' +
            '<div style="font-size:13px;color:#34d399;font-weight:800;">' + (BE_CUR === "lucie" ? "Lucie (Lớp 3)" : "Lucas (Lớp 1)") + ' · 💰 ' + xu + ' xu CIECAS</div></div>' +
          '</div>' +
          '<div style="display:flex;gap:8px;align-items:center;">' +
            '<button type="button" id="ll-kl-lucie" style="border:2px solid ' + (BE_CUR === "lucie" ? "#fde047" : "#475569") + ';background:#ec4899;color:#fff;font-weight:800;border-radius:10px;padding:5px 12px;cursor:pointer;">Lucie</button>' +
            '<button type="button" id="ll-kl-lucas" style="border:2px solid ' + (BE_CUR === "lucas" ? "#fde047" : "#475569") + ';background:#0284c7;color:#fff;font-weight:800;border-radius:10px;padding:5px 12px;cursor:pointer;">Lucas</button>' +
            '<button type="button" id="ll-kl-close" style="border:0;background:#ef4444;color:#fff;font-weight:900;border-radius:10px;padding:6px 13px;cursor:pointer;">Đóng</button>' +
          '</div>' +
        '</div>' +
        '<div style="display:flex;gap:8px;flex-wrap:wrap;margin-bottom:12px;">' +
          '<button type="button" data-kltab="tudo" style="flex:1;min-width:160px;padding:9px;border-radius:13px;border:2px solid ' + (TAB_CUR === "tudo" ? "#fde047" : "#334155") + ';background:' + (TAB_CUR === "tudo" ? "#db2777" : "#1e293b") + ';color:#fff;font-weight:900;cursor:pointer;">👗 12 Khung Avatar Hoàng Gia</button>' +
          '<button type="button" data-kltab="kyluc" style="flex:1;min-width:160px;padding:9px;border-radius:13px;border:2px solid ' + (TAB_CUR === "kyluc" ? "#fde047" : "#334155") + ';background:' + (TAB_CUR === "kyluc" ? "#b45309" : "#1e293b") + ';color:#fff;font-weight:900;cursor:pointer;">🏆 Bảng Vàng Kỷ Lục Gia Đình</button>' +
        '</div>' +
        bodyHtml +
      '</div>';

    wrap.addEventListener("click", function (e) {
      if (e.target === wrap) { wrap.parentNode.removeChild(wrap); return; }
      var el = e.target;
      while (el && el !== wrap && !el.getAttribute("data-kltab") && !el.getAttribute("data-wear-k") && !el.getAttribute("data-buy-k")) el = el.parentNode;
      if (!el || el === wrap) return;
      var kt = el.getAttribute("data-kltab");
      var wk = el.getAttribute("data-wear-k");
      var bk = el.getAttribute("data-buy-k");
      if (kt) { moModal(kt, BE_CUR); return; }
      if (wk) {
        td.dangDeo = wk; luuTuDo(BE_CUR, td);
        apDungKhungTrangChu();
        try { if (root.NhacNen && root.NhacNen.chucMung) root.NhacNen.chucMung(); } catch (err) {}
        moModal("tudo", BE_CUR);
      } else if (bk) {
        var ko = timKhung(bk);
        if (docXu(BE_CUR) < ko.gia) { alert("Bé cần " + ko.gia + " xu CIECAS để mở khung " + ko.ten + " nhé!"); return; }
        doiXu(BE_CUR, -ko.gia, "Mở khung Avatar " + ko.ten);
        if (td.daMo.indexOf(ko.id) < 0) td.daMo.push(ko.id);
        td.dangDeo = ko.id; luuTuDo(BE_CUR, td);
        apDungKhungTrangChu();
        try { if (root.NhacNen && root.NhacNen.chucMung) root.NhacNen.chucMung(); if (root.TheGioiThuCung) root.TheGioiThuCung.phaoHoa(); } catch (err) {}
        moModal("tudo", BE_CUR);
      }
    });

    document.body.appendChild(wrap);
    document.getElementById("ll-kl-close").onclick = function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); };
    document.getElementById("ll-kl-lucie").onclick = function () { moModal(TAB_CUR, "lucie"); };
    document.getElementById("ll-kl-lucas").onclick = function () { moModal(TAB_CUR, "lucas"); };
  }

  function capNhatNutTrangChu() {
    var dai = document.getElementById("ll-dai-linh-vat");
    if (!dai || !dai.lastElementChild) return;
    var btn = document.getElementById("ll-home-kl-btn");
    if (!btn) {
      btn = document.createElement("button");
      btn.id = "ll-home-kl-btn";
      btn.type = "button";
      btn.style.cssText = "border:0;border-radius:14px;padding:9px 14px;background:linear-gradient(135deg,#a855f7,#7c3aed);color:#fff;font:900 14px/1.1 inherit;cursor:pointer;box-shadow:0 3px 0 #4c1d95;";
      dai.lastElementChild.appendChild(btn);
    }
    btn.innerHTML = "👗 Tủ Đồ &amp; Kỷ Lục";
    btn.onclick = function () { moModal("tudo", BE_CUR); };
    apDungKhungTrangChu();
  }

  root.KhungKyLuc = {
    mo: moModal,
    capNhatKyLucChuoi: capNhatKyLucChuoi,
    cauKhenDichDanh: cauKhenDichDanh,
    apDungKhungTrangChu: apDungKhungTrangChu,
    capNhatNutTrangChu: capNhatNutTrangChu
  };

  function boot() {
    setTimeout(capNhatNutTrangChu, 500);
    setTimeout(capNhatNutTrangChu, 1300);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", boot);
  else boot();
  window.addEventListener("dongbo", capNhatNutTrangChu);
})(window);
