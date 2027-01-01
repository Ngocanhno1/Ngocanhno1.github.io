/* HỆ THỐNG RÈN & TIẾN HÓA TRANG BỊ 3D (4 Ô PHÁT SÁNG) + HỌC VIỆN BIẾN HÌNH VŨ KHÍ THEO MÔN HỌC (31/12/2026)
   - Tương thích 100% Smart TV LG (webOS 5 / Chrome 68 / ES5 thuần, 0 optional chaining, 0 inset, 0 backdrop-filter, 0 shadowBlur).
   - 4 món Trang Bị 3D (Vũ Khí, Giáp, Áo Choàng, Vương Miện) rèn & tiến hóa Lv.1 -> Lv.10 bằng Mảnh Tinh Thạch & Xu CIECAS,
     phát sáng thật ngay trên người Lucie & Lucas trong trận đấu!
   - Học Viện Tam Môn: Toán cường hóa Búa Sấm Sét, Tiếng Việt cường hóa Kiếm Ánh Sao, Tiếng Anh cường hóa Cung Pha Lê;
     học đủ cả 3 môn trong ngày kích hoạt COMBO HỘI TỤ TAM MÔN (+45% Công, +30% Xu cả ngày)! */
(function (root) {
  if (root.TrangBi3D) return;

  var O_TRANG_BI = [
    {
      id: "vukhi", tenLucie: "Kiếm Pha Lê Ánh Sao", tenLucas: "Đại Đao Hỏa Long", ic: "⚔️",
      mau: "#f43f5e", rgb: "244,63,94", giaXu: 16, giaManh: 2,
      moTa: "Tăng mạnh +10% Công & +2.5% Chí Mạng mỗi cấp · Tỏa hào quang vũ khí 3D!"
    },
    {
      id: "giap", tenLucie: "Giáp Tuyết Kim Cương", tenLucas: "Giáp Lôi Thần Bất Diệt", ic: "🛡️",
      mau: "#0ea5e9", rgb: "14,165,233", giaXu: 16, giaManh: 2,
      moTa: "Tăng +5% Phòng Thủ & thêm Khiên Chắn Boss (ở Lv.3/6/9) · Vòng giáp lục giác 3D!"
    },
    {
      id: "aochoang", tenLucie: "Áo Choàng Ngân Hà", tenLucas: "Áo Choàng Phượng Hoàng", ic: "🧥",
      mau: "#a855f7", rgb: "168,85,247", giaXu: 18, giaManh: 2,
      moTa: "Tăng tốc độ xe/làm chậm Boss +3%/cấp & +6% Công · Dải lụa sao bay 3D!"
    },
    {
      id: "vuongmien", tenLucie: "Vương Miện Tinh Tú", tenLucas: "Vương Miện Long Vương", ic: "👑",
      mau: "#eab308", rgb: "234,179,8", giaXu: 20, giaManh: 3,
      moTa: "Tăng +8% Xu CIECAS & tỷ lệ rơi Mảnh Tinh Thạch · Vương miện 3D lấp lánh trên đầu!"
    }
  ];

  var BAC_REN = [
    { min: 1,  ten: "Đồng Ánh Kim",  mau: "#fb923c" },
    { min: 3,  ten: "Bạc Pha Lê",    mau: "#38bdf8" },
    { min: 5,  ten: "Hoàng Kim 3D",  mau: "#facc15" },
    { min: 7,  ten: "Kim Cương Tím", mau: "#e879f9" },
    { min: 9,  ten: "THẦN THOẠI",    mau: "#34d399" },
    { min: 10, ten: "CHÍ TÔN CẦU VỒNG", mau: "#fde047" }
  ];

  // Học Viện Biến Hình Vũ Khí Theo Môn Học
  var MON_VU_KHI = [
    { id: "toan", tenMon: "Toán Học",   vuKhi: "Búa Sấm Sét",     donIdx: 2, ic: "⚡", mau: "#facc15", moTa: "Trả lời đúng Toán nâng cấp Búa Sấm Sét (+15%→+85% ST & giật sét phá giáp!)" },
    { id: "tv",   tenMon: "Tiếng Việt", vuKhi: "Kiếm Ánh Sao",    donIdx: 0, ic: "⚔️", mau: "#38bdf8", moTa: "Trả lời đúng Tiếng Việt nâng cấp Kiếm Ánh Sao (+15%→+85% ST & chí mạng!)" },
    { id: "anh",  tenMon: "Tiếng Anh",  vuKhi: "Cung Băng Pha Lê",donIdx: 3, ic: "❄️", mau: "#22d3ee", moTa: "Trả lời đúng Tiếng Anh nâng cấp Cung Băng Pha Lê (+15%→+85% ST & đóng băng!)" }
  ];

  var BE_CUR = (localStorage.getItem("ll_be_hien_tai") || "lucie").toLowerCase();
  if (BE_CUR !== "lucas") BE_CUR = "lucie";

  function homNay() {
    var d = new Date();
    var m = String(d.getMonth() + 1); if (m.length < 2) m = "0" + m;
    var ng = String(d.getDate()); if (ng.length < 2) ng = "0" + ng;
    return d.getFullYear() + "-" + m + "-" + ng;
  }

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
        root.ViSao.dieuChinhXu(be, delta, lyDo || "Rèn Trang Bị 3D");
        return;
      }
      if (root.ViSao) {
        if (delta > 0 && typeof root.ViSao.cong === "function") { root.ViSao.cong(be, delta, lyDo || "Rèn Trang Bị 3D"); return; }
        if (delta < 0 && typeof root.ViSao.tru === "function") { root.ViSao.tru(be, -delta, lyDo || "Rèn Trang Bị 3D"); return; }
      }
    } catch (e) {}
    localStorage.setItem("ll_ciecas_" + be, String(Math.max(0, docXu(be) + delta)));
  }

  function bacTuCap(lv) {
    var kq = BAC_REN[0];
    for (var i = 0; i < BAC_REN.length; i++) if (lv >= BAC_REN[i].min) kq = BAC_REN[i];
    return kq;
  }

  var _tbCache = { lucie: null, lucas: null }, _tbAt = { lucie: 0, lucas: 0 };
  var _hvCache = { lucie: null, lucas: null }, _hvAt = { lucie: 0, lucas: 0 };
  function _xoaTbHvCache() {
    _tbCache.lucie = _tbCache.lucas = _hvCache.lucie = _hvCache.lucas = null;
    _tbAt.lucie = _tbAt.lucas = _hvAt.lucie = _hvAt.lucas = 0;
  }
  if (root.addEventListener) {
    root.addEventListener("storage", _xoaTbHvCache);
    root.addEventListener("dongbo", _xoaTbHvCache);
  }

  function docTB(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var now = Date.now();
    if (_tbCache[b] && now - _tbAt[b] < 2500) return _tbCache[b];
    var k = "ll_trangbi_" + b;
    var def = { tinhThach: 4, cap: { vukhi: 1, giap: 1, aochoang: 1, vuongmien: 1 } };
    var o = rdJson(k, null);
    var res;
    if (!o || typeof o !== "object") {
      res = def;
    } else {
      if (typeof o.tinhThach !== "number") o.tinhThach = 4;
      if (!o.cap || typeof o.cap !== "object") o.cap = { vukhi: 1, giap: 1, aochoang: 1, vuongmien: 1 };
      ["vukhi", "giap", "aochoang", "vuongmien"].forEach(function (id) {
        if (!o.cap[id] || o.cap[id] < 1) o.cap[id] = 1;
      });
      res = Object.assign(def, o);
    }
    _tbCache[b] = res;
    _tbAt[b] = now;
    return res;
  }

  function luuTB(be, st) {
    var b = be === "lucas" ? "lucas" : "lucie";
    _tbCache[b] = st;
    _tbAt[b] = Date.now();
    wrJson("ll_trangbi_" + b, st);
  }

  function docHV(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var now = Date.now();
    if (_hvCache[b] && now - _hvAt[b] < 2500) return _hvCache[b];
    var k = "ll_hocvien_" + b;
    var hn = homNay();
    var def = { diem: { toan: 0, tv: 0, anh: 0 }, ngay: hn, homNay: { toan: 0, tv: 0, anh: 0 }, daThuongTamMon: "" };
    var o = rdJson(k, null);
    var res;
    if (!o || typeof o !== "object") {
      res = def;
    } else {
      if (!o.diem) o.diem = { toan: 0, tv: 0, anh: 0 };
      if (o.ngay !== hn) { o.ngay = hn; o.homNay = { toan: 0, tv: 0, anh: 0 }; }
      if (!o.homNay) o.homNay = { toan: 0, tv: 0, anh: 0 };
      res = Object.assign(def, o);
    }
    _hvCache[b] = res;
    _hvAt[b] = now;
    return res;
  }

  function luuHV(be, hv) {
    var b = be === "lucas" ? "lucas" : "lucie";
    _hvCache[b] = hv;
    _hvAt[b] = Date.now();
    wrJson("ll_hocvien_" + b, hv);
  }

  function maMonTuTen(mon) {
    var m = String(mon || "").toLowerCase();
    if (/toán|toan|math|tính/i.test(m)) return "toan";
    if (/anh|english|flyer|tiếng anh/i.test(m)) return "anh";
    return "tv";
  }

  function capMonTuDiem(d) {
    var n = Number(d) || 0;
    return Math.min(10, 1 + Math.floor(n / 8));
  }

  function congTinhThach(be, so) {
    var st = docTB(be);
    st.tinhThach = (st.tinhThach || 0) + Math.max(0, Math.round(so || 0));
    luuTB(be, st);
    return st.tinhThach;
  }

  function khiTraLoiDung(be, mon, chuoi) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var st = docTB(b);
    var hv = docHV(b);
    var mId = maMonTuTen(mon);
    var capTruoc = capMonTuDiem(hv.diem[mId]);
    hv.diem[mId] = (hv.diem[mId] || 0) + 1;
    hv.homNay[mId] = (hv.homNay[mId] || 0) + 1;
    var capSau = capMonTuDiem(hv.diem[mId]);

    var manhCong = 0;
    var vmLv = st.cap.vuongmien || 1;
    if ((chuoi > 0 && chuoi % 3 === 0) || Math.random() < (0.22 + vmLv * 0.04)) {
      manhCong = 1 + (vmLv >= 7 ? 1 : 0);
      st.tinhThach = (st.tinhThach || 0) + manhCong;
      luuTB(b, st);
    }

    var tamMonMoi = false;
    var duTamMon = hv.homNay.toan > 0 && hv.homNay.tv > 0 && hv.homNay.anh > 0;
    if (duTamMon && hv.daThuongTamMon !== hv.ngay) {
      hv.daThuongTamMon = hv.ngay;
      tamMonMoi = true;
      st.tinhThach = (st.tinhThach || 0) + 5;
      luuTB(b, st);
      doiXu(b, 20, "Hội Tụ Tam Môn (Toán + Tiếng Việt + Tiếng Anh)");
    }
    luuHV(b, hv);

    return {
      manhCong: manhCong,
      monId: mId,
      lenCapMon: capSau > capTruoc,
      capMonMoi: capSau,
      tamMonMoi: tamMonMoi,
      duTamMon: duTamMon
    };
  }

  function thongTin(be) {
    var b = be === "lucas" ? "lucas" : "lucie";
    var st = docTB(b);
    var hv = docHV(b);
    var vk = st.cap.vukhi || 1;
    var gp = st.cap.giap || 1;
    var ac = st.cap.aochoang || 1;
    var vm = st.cap.vuongmien || 1;
    var tongCap = vk + gp + ac + vm;
    var duTamMon = hv.homNay.toan > 0 && hv.homNay.tv > 0 && hv.homNay.anh > 0;

    var atkPct = (vk - 1) * 10 + (ac - 1) * 6 + (duTamMon ? 45 : 0);
    var defPct = Math.min(50, (gp - 1) * 5);
    var khienTB = (gp >= 3 ? 1 : 0) + (gp >= 6 ? 1 : 0) + (gp >= 9 ? 1 : 0);
    var critPct = Math.round((vk - 1) * 2.5);
    var xuPct = (vm - 1) * 8 + (duTamMon ? 30 : 0);
    var chamPct = Math.min(0.28, (ac - 1) * 0.03);

    var capToan = capMonTuDiem(hv.diem.toan);
    var capTV = capMonTuDiem(hv.diem.tv);
    var capAnh = capMonTuDiem(hv.diem.anh);

    // He so vu khi theo mon hoc cho Boss Cuoi Tuan (0: Kiem TV, 1: Quyen Truong, 2: Bua Toan, 3: Cung Anh, 4: Phao Cau Vong Tam Mon)
    var buffDon = [
      1 + (capTV - 1) * 0.09 + 0.15,
      1 + ((capToan + capTV) / 2 - 1) * 0.06,
      1 + (capToan - 1) * 0.09 + 0.15,
      1 + (capAnh - 1) * 0.09 + 0.15,
      duTamMon ? 1.65 : (1 + ((capToan + capTV + capAnh) / 3 - 1) * 0.08)
    ];

    return {
      be: b, tinhThach: st.tinhThach, cap: st.cap, tongCap: tongCap,
      atkPct: atkPct, atkMult: 1 + atkPct / 100,
      defPct: defPct, khienTB: khienTB, critPct: critPct,
      xuPct: xuPct, xuMult: 1 + xuPct / 100, chamPct: chamPct,
      hv: hv, duTamMon: duTamMon,
      capMon: { toan: capToan, tv: capTV, anh: capAnh },
      buffDon: buffDon
    };
  }

  // ==================== VẼ TRANG BỊ 3D PHÁT SÁNG TRỰC TIẾP TRÊN NHÂN VẬT ====================
  function veTrangBi3D(ctx, be, x, y, co, t) {
    if (!ctx) return;
    var info = thongTin(be);
    var tt = t || (Date.now() * 0.001);
    var r = (co || 140) * 0.52;
    var laChi = be !== "lucas";

    ctx.save();
    ctx.translate(x, y);

    // 1. Áo Choàng Tinh Tú 3D bay lượn phía sau (Lv.2+)
    if (info.cap.aochoang >= 2) {
      var bacAc = bacTuCap(info.cap.aochoang);
      var wave = Math.sin(tt * 5.6) * r * 0.14;
      ctx.save();
      ctx.globalAlpha = info.cap.aochoang >= 6 ? 0.52 : 0.34;
      ctx.fillStyle = bacAc.mau;
      ctx.beginPath();
      ctx.moveTo(-r * 0.2, -r * 0.25);
      ctx.quadraticCurveTo(-r * 0.95, r * 0.1 + wave, -r * 1.15, r * 0.72 - wave);
      ctx.quadraticCurveTo(-r * 0.55, r * 0.85 + wave * 0.5, -r * 0.1, r * 0.55);
      ctx.closePath(); ctx.fill();
      ctx.restore();
    }

    // 2. Giáp Chiến Thần 3D (Vòng lục giác phòng ngự xoay nhẹ từ Lv.2+)
    if (info.cap.giap >= 2) {
      var bacG = bacTuCap(info.cap.giap);
      ctx.save();
      ctx.globalAlpha = 0.42 + 0.16 * Math.sin(tt * 4);
      ctx.strokeStyle = bacG.mau;
      ctx.lineWidth = info.cap.giap >= 6 ? 3.5 : 2.2;
      ctx.beginPath();
      for (var gi = 0; gi < 6; gi++) {
        var ga = gi * Math.PI / 3 + tt * 0.5;
        var gx = Math.cos(ga) * r * 0.96, gy = Math.sin(ga) * r * 0.92;
        if (gi === 0) ctx.moveTo(gx, gy); else ctx.lineTo(gx, gy);
      }
      ctx.closePath(); ctx.stroke();
      ctx.restore();
    }

    // 3. Vũ Khí Huyền Thoại 3D bay hộ vệ bên hông phải (Lv.2+)
    if (info.cap.vukhi >= 2) {
      var bacW = bacTuCap(info.cap.vukhi);
      var wy = -r * 0.15 + Math.sin(tt * 4.5) * r * 0.1;
      ctx.save();
      ctx.translate(r * 0.92, wy);
      ctx.rotate(-0.35 + Math.sin(tt * 3.5) * 0.12);
      if (root.DoHoa && root.DoHoa.veQuang) root.DoHoa.veQuang(ctx, 0, -r * 0.25, r * 0.45, laChi ? "56,189,248" : "251,146,60", 0.55);
      ctx.fillStyle = bacW.mau;
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.62); ctx.lineTo(r * 0.12, -r * 0.42); ctx.lineTo(r * 0.08, r * 0.15);
      ctx.lineTo(-r * 0.08, r * 0.15); ctx.lineTo(-r * 0.12, -r * 0.42); ctx.closePath();
      ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fde047";
      ctx.fillRect(-r * 0.18, r * 0.12, r * 0.36, r * 0.08);
      ctx.restore();
    }

    // 4. Vương Miện Chí Tôn 3D lơ lửng phát sáng trên đầu (Lv.2+)
    if (info.cap.vuongmien >= 2) {
      var bacC = bacTuCap(info.cap.vuongmien);
      var cy = -r * 1.08 + Math.sin(tt * 4.2) * 3.5;
      ctx.save();
      ctx.translate(0, cy);
      ctx.fillStyle = bacC.mau;
      ctx.strokeStyle = "#92400e"; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(-r * 0.26, 0); ctx.lineTo(-r * 0.32, -r * 0.26); ctx.lineTo(-r * 0.11, -r * 0.12);
      ctx.lineTo(0, -r * 0.34); ctx.lineTo(r * 0.11, -r * 0.12); ctx.lineTo(r * 0.32, -r * 0.26); ctx.lineTo(r * 0.26, 0);
      ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#38bdf8";
      ctx.beginPath(); ctx.arc(0, -r * 0.14, 4, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    }

    // 5. Hào quang HỘI TỤ TAM MÔN (3 tia màu Toán-Văn-Anh xoay đều khi học đủ 3 môn!)
    if (info.duTamMon) {
      var mCols = ["#facc15", "#38bdf8", "#ec4899"];
      for (var ti = 0; ti < 3; ti++) {
        var ta = tt * 2.4 + ti * (Math.PI * 2 / 3);
        ctx.fillStyle = mCols[ti];
        ctx.beginPath(); ctx.arc(Math.cos(ta) * r * 1.08, Math.sin(ta) * r * 0.35 + r * 0.2, 5.5, 0, Math.PI * 2); ctx.fill();
      }
    }

    ctx.restore();
  }

  // ==================== MODAL XƯỞNG RÈN TRANG BỊ 3D & HỌC VIỆN TAM MÔN ====================
  function moXuongRen(beMacDinh) {
    if (beMacDinh === "lucie" || beMacDinh === "lucas") {
      BE_CUR = beMacDinh;
      localStorage.setItem("ll_be_hien_tai", BE_CUR);
    }
    var old = document.getElementById("ll-modal-trangbi");
    if (old && old.parentNode) old.parentNode.removeChild(old);

    var info = thongTin(BE_CUR);
    var st = docTB(BE_CUR);
    var xu = docXu(BE_CUR);

    var tbCards = O_TRANG_BI.map(function (o) {
      var lv = st.cap[o.id] || 1;
      var bac = bacTuCap(lv);
      var ten = BE_CUR === "lucas" ? o.tenLucas : o.tenLucie;
      var max = lv >= 10;
      var canManh = o.giaManh + (lv - 1) * 2;
      var canXu = o.giaXu + (lv - 1) * 14;
      var duManh = st.tinhThach >= canManh;
      var duXu = xu >= canXu;

      return '<div style="background:#1e293b;border:2.5px solid ' + bac.mau + ';border-radius:18px;padding:11px;display:flex;flex-direction:column;justify-content:space-between;gap:6px;">' +
        '<div>' +
          '<div style="display:flex;justify-content:space-between;align-items:center;">' +
            '<span style="font-size:26px;">' + o.ic + '</span>' +
            '<span style="background:' + bac.mau + ';color:#0f172a;border-radius:999px;padding:2px 9px;font-size:11px;font-weight:900;">Lv.' + lv + '/10 · ' + bac.ten + '</span>' +
          '</div>' +
          '<div style="font-size:15.5px;font-weight:900;color:#fde047;margin-top:4px;">' + ten + '</div>' +
          '<div style="font-size:11.5px;color:#cbd5e1;line-height:1.35;margin-top:2px;">' + o.moTa + '</div>' +
        '</div>' +
        (max
          ? '<div style="padding:7px;border-radius:10px;background:#10b981;color:#fff;font-weight:900;font-size:12.5px;text-align:center;">👑 MAX CHÍ TÔN CẦU VỒNG!</div>'
          : '<div style="display:flex;gap:5px;">' +
              '<button type="button" data-tb-manh="' + o.id + '" style="flex:1;padding:7px 4px;border:0;border-radius:10px;background:' + (duManh ? "linear-gradient(135deg,#a855f7,#ec4899)" : "#475569") + ';color:#fff;font:900 11.5px inherit;cursor:pointer;">💎 Rèn ' + canManh + ' Mảnh</button>' +
              '<button type="button" data-tb-xu="' + o.id + '" style="flex:1;padding:7px 4px;border:0;border-radius:10px;background:' + (duXu ? "linear-gradient(135deg,#f59e0b,#ea580c)" : "#475569") + ';color:#fff;font:900 11.5px inherit;cursor:pointer;">🪙 Rèn ' + canXu + ' Xu</button>' +
            '</div>') +
      '</div>';
    }).join("");

    var hvCards = MON_VU_KHI.map(function (m) {
      var capM = info.capMon[m.id] || 1;
      var daHomNay = (info.hv.homNay[m.id] || 0) > 0;
      var pctBoost = 15 + (capM - 1) * 9;
      return '<div style="background:#1e293b;border:2px solid ' + (daHomNay ? m.mau : "#334155") + ';border-radius:16px;padding:10px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;">' +
          '<span style="font-size:15px;font-weight:900;color:' + m.mau + ';">' + m.ic + ' ' + m.tenMon + ' → ' + m.vuKhi + '</span>' +
          '<span style="background:' + (daHomNay ? "#16a34a" : "#475569") + ';color:#fff;padding:1px 8px;border-radius:999px;font-size:11px;font-weight:900;">' + (daHomNay ? "✓ Đã học hôm nay" : "Chưa học hôm nay") + '</span>' +
        '</div>' +
        '<div style="font-size:12px;color:#e2e8f0;margin-top:4px;">Cấp vũ khí <b>Lv.' + capM + '/10</b> (+<b>' + pctBoost + '%</b> sát thương ' + m.vuKhi + ' · Tổng đúng: ' + (info.hv.diem[m.id] || 0) + ' câu)</div>' +
        '<div style="font-size:11px;color:#94a3b8;margin-top:2px;">' + m.moTa + '</div>' +
      '</div>';
    }).join("");

    var pop = document.createElement("div");
    pop.id = "ll-modal-trangbi";
    pop.setAttribute("data-giu-icon", "");
    pop.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147482360;background:rgba(10,15,34,.9);display:flex;align-items:center;justify-content:center;padding:10px;font-family:'Baloo 2',system-ui,sans-serif;overflow:auto;";
    pop.innerHTML =
      '<div style="background:#0f172a;color:#fff;max-width:960px;width:100%;max-height:93vh;overflow:auto;border-radius:26px;border:3px solid #fde047;padding:16px;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">' +
          '<div style="display:flex;align-items:center;gap:10px;">' +
            '<img src="/img/' + BE_CUR + '-3d.jpg" alt="" style="width:54px;height:54px;border-radius:50%;object-fit:cover;border:3px solid ' + (BE_CUR === "lucie" ? "#f472b6" : "#38bdf8") + ';">' +
            '<div><h3 style="margin:0;color:#fde047;font-size:21px;">⚒️ Lò Rèn Trang Bị 3D &amp; Học Viện Tam Môn</h3>' +
            '<div style="font-size:13px;color:#38bdf8;font-weight:800;">💎 Mảnh Tinh Thạch: <b style="color:#e879f9;">' + st.tinhThach + '</b> · 🪙 Xu CIECAS: <b style="color:#fde047;">' + xu + '</b> · Tổng Buff: ⚔️+' + info.atkPct + '% · 🛡️+' + info.defPct + '% · 💰+' + info.xuPct + '%</div></div>' +
          '</div>' +
          '<div style="display:flex;gap:6px;">' +
            '<button type="button" data-tb-be="lucie" style="border:2px solid ' + (BE_CUR === "lucie" ? "#fde047" : "#475569") + ';background:#db2777;color:#fff;font:800 13px inherit;border-radius:10px;padding:6px 11px;cursor:pointer;">👧 Lucie</button>' +
            '<button type="button" data-tb-be="lucas" style="border:2px solid ' + (BE_CUR === "lucas" ? "#fde047" : "#475569") + ';background:#0284c7;color:#fff;font:800 13px inherit;border-radius:10px;padding:6px 11px;cursor:pointer;">👦 Lucas</button>' +
            '<button type="button" id="ll-tb-close" style="border:0;background:#ef4444;color:#fff;font:900 14px inherit;border-radius:10px;padding:6px 14px;cursor:pointer;">Đóng</button>' +
          '</div>' +
        '</div>' +

        '<div style="font-size:15px;font-weight:900;color:#fde047;margin-bottom:8px;">⚒️ 4 BẢO VẬT TRANG BỊ 3D PHÁT SÁNG TRÊN NGƯỜI ANH HÙNG</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(205px,1fr));gap:10px;margin-bottom:14px;">' + tbCards + '</div>' +

        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:6px;margin-bottom:8px;">' +
          '<div style="font-size:15px;font-weight:900;color:#38bdf8;">🎓 HỌC VIỆN BIẾN HÌNH VŨ KHÍ THEO MÔN HỌC</div>' +
          '<div style="padding:4px 12px;border-radius:999px;font-size:12.5px;font-weight:900;background:' + (info.duTamMon ? "linear-gradient(90deg,#f59e0b,#ec4899)" : "#1e293b") + ';border:2px solid ' + (info.duTamMon ? "#fde047" : "#475569") + ';">' +
            (info.duTamMon ? "🌈 ĐÃ KÍCH HOẠT HỘI TỤ TAM MÔN (+45% CÔNG · +30% XU HÔM NAY!)" : "🎯 Đúng đủ 3 môn Toán + Tiếng Việt + Tiếng Anh hôm nay để bật +45% Công!") +
          '</div>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(260px,1fr));gap:8px;">' + hvCards + '</div>' +
      '</div>';

    pop.onclick = function (e) {
      if (e.target === pop) { pop.parentNode.removeChild(pop); return; }
      var el = e.target;
      while (el && el !== pop && !el.getAttribute("data-tb-be") && !el.getAttribute("data-tb-manh") && !el.getAttribute("data-tb-xu")) el = el.parentNode;
      if (!el || el === pop) return;
      var beSw = el.getAttribute("data-tb-be");
      if (beSw) { moXuongRen(beSw); return; }
      var mId = el.getAttribute("data-tb-manh");
      var xId = el.getAttribute("data-tb-xu");
      var id = mId || xId;
      if (!id) return;
      var item = null;
      for (var i = 0; i < O_TRANG_BI.length; i++) if (O_TRANG_BI[i].id === id) item = O_TRANG_BI[i];
      if (!item) return;
      var curSt = docTB(BE_CUR);
      var lv = curSt.cap[id] || 1;
      if (lv >= 10) return;
      if (mId) {
        var needM = item.giaManh + (lv - 1) * 2;
        if (curSt.tinhThach < needM) { alert("Bé cần thêm " + (needM - curSt.tinhThach) + " Mảnh Tinh Thạch (đánh Boss, leo Tháp hoặc trả lời đúng 3 câu liên tiếp để nhặt nhé!)"); return; }
        curSt.tinhThach -= needM;
      } else {
        var needX = item.giaXu + (lv - 1) * 14;
        if (docXu(BE_CUR) < needX) { alert("Bé cần thêm " + (needX - docXu(BE_CUR)) + " xu CIECAS để rèn món này nhé!"); return; }
        doiXu(BE_CUR, -needX, "Rèn " + item.tenLucie + " Lv." + (lv + 1));
      }
      curSt.cap[id] = lv + 1;
      luuTB(BE_CUR, curSt);
      try {
        if (root.HoiDap && root.HoiDap.tieng) root.HoiDap.tieng("len-cap");
        if (root.TheGioiThuCung && root.TheGioiThuCung.phaoHoa) root.TheGioiThuCung.phaoHoa();
      } catch (er) {}
      moXuongRen(BE_CUR);
    };
    document.body.appendChild(pop);
    document.getElementById("ll-tb-close").onclick = function () { if (pop.parentNode) pop.parentNode.removeChild(pop); };
  }

  root.TrangBi3D = {
    O_TRANG_BI: O_TRANG_BI,
    MON_VU_KHI: MON_VU_KHI,
    thongTin: thongTin,
    congTinhThach: congTinhThach,
    khiTraLoiDung: khiTraLoiDung,
    veTrangBi3D: veTrangBi3D,
    moXuongRen: moXuongRen
  };
})(window);
