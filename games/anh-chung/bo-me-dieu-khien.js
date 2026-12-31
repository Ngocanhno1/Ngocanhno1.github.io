/* GÓC ĐIỀU KHIỂN NHANH CHO BỐ MẸ & TIN NHẮN YÊU THƯƠNG LÊN TV LG (30/12/2026)
   - 100% ES5, tương thích Smart TV LG (Chrome 68), iPhone, iPad, máy tính.
   - Đồng bộ tự động qua dong-bo.js (khóa ll_bome_cfg & ll_bome_tin):
     1. Chọn nhanh Môn Ưu Tiên tuần này (Toán / Tiếng Việt / Tiếng Anh / Cân bằng) -> hoi-dap.js tự ưu tiên 65%.
     2. Bật/Tắt Tự Đọc Hết Toàn Bộ Chữ trong game (mặc định BẬT).
     3. Chọn Thời Tiết & Cảnh Sắc 3D (Tự động / Mưa Sao Băng / Hoàng Hôn / Bình Minh / Tuyết Rơi).
     4. Hẹn giờ nghỉ bảo vệ mắt nhẹ nhàng (15 / 20 / 30 / 45 phút).
     5. Gửi Lời Nhắn Yêu Thương + Thưởng Nóng Xu CIECAS từ điện thoại -> bật hộp quà pháo hoa & đọc to ngay trên TV! */
(function (root) {
  if (root.BoMeDieuKhien) return;

  var KEY_CFG = "ll_bome_cfg";
  var KEY_TIN = "ll_bome_tin";
  var KEY_XEM = "ll_bome_tin_xem_v1"; // khong dong bo de moi thiet bi hien thi 1 lan!

  function docCfg() {
    var def = { monUuTien: "can_bang", tuDocChu: true, thoiTiet: "auto", nghiMatPhut: 0 };
    try {
      var o = JSON.parse(localStorage.getItem(KEY_CFG) || "null");
      if (o && typeof o === "object") {
        if (o.monUuTien) def.monUuTien = o.monUuTien;
        if (typeof o.tuDocChu === "boolean") def.tuDocChu = o.tuDocChu;
        if (o.thoiTiet) def.thoiTiet = o.thoiTiet;
        if (typeof o.nghiMatPhut === "number") def.nghiMatPhut = o.nghiMatPhut;
      }
    } catch (e) {}
    return def;
  }

  function luuCfg(cfg) {
    try { localStorage.setItem(KEY_CFG, JSON.stringify(cfg)); } catch (e) {}
    root.__llTuDocChu = cfg.tuDocChu !== false;
    capNhatHenNghiMat(cfg.nghiMatPhut || 0);
  }

  function esc(s) { return String(s || "").replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;"); }

  function docTo(cau) {
    try {
      if (!root.speechSynthesis) return;
      root.speechSynthesis.cancel();
      var u = new SpeechSynthesisUtterance(cau);
      u.lang = "vi-VN";
      root.speechSynthesis.speak(u);
    } catch (e) {}
  }

  // ==================== 1. HẸN GIỜ NGHỈ BẢO VỆ MẮT ====================
  var timerMat = null;
  function capNhatHenNghiMat(phut) {
    if (timerMat) { clearTimeout(timerMat); timerMat = null; }
    if (!phut || phut <= 0) return;
    var kStart = "ll_mat_bat_dau_ss";
    var batDau = Number(sessionStorage.getItem(kStart) || 0);
    if (!batDau) { batDau = Date.now(); try { sessionStorage.setItem(kStart, String(batDau)); } catch (e) {} }
    var conMs = phut * 60000 - (Date.now() - batDau);
    if (conMs < 10000) conMs = phut * 60000;
    timerMat = setTimeout(function () {
      hienNhacNghiMat(phut);
      try { sessionStorage.setItem(kStart, String(Date.now())); } catch (e) {}
      capNhatHenNghiMat(phut);
    }, conMs);
  }

  function hienNhacNghiMat(phut) {
    if (document.getElementById("ll-pop-nghi-mat")) return;
    var d = document.createElement("div");
    d.id = "ll-pop-nghi-mat";
    d.setAttribute("data-giu-icon", "");
    d.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147482500;background:rgba(15,23,42,.82);display:flex;align-items:center;justify-content:center;padding:16px;font-family:'Baloo 2',system-ui,sans-serif;";
    d.innerHTML = '<div style="background:#fffdf5;color:#1e1b4b;max-width:520px;width:100%;border-radius:28px;border:4px solid #38bdf8;padding:24px;text-align:center;box-shadow:0 12px 0 rgba(15,23,42,.35);">' +
      '<div style="font-size:56px;line-height:1;">👀✨</div>' +
      '<h2 style="margin:8px 0;font-size:28px;color:#0284c7;">Đến giờ nghỉ mắt rồi con ơi!</h2>' +
      '<p style="font-size:18px;font-weight:700;color:#334155;margin:8px 0 18px;">Hai con đã chơi giỏi ' + phut + ' phút rồi. Mình đứng dậy nhìn ra xa 20 giây và uống một ngụm nước mát nhé!</p>' +
      '<button id="ll-btn-ok-mat" type="button" style="border:0;border-radius:16px;padding:11px 28px;background:linear-gradient(135deg,#0ea5e9,#2563eb);color:#fff;font:900 19px/1 inherit;cursor:pointer;box-shadow:0 4px 0 #1e3a8a;">Con đã nghỉ mắt xong!</button>' +
    '</div>';
    document.body.appendChild(d);
    docTo("Đến giờ nghỉ mắt rồi con ơi! Mình nhìn ra xa một chút và uống nước mát nhé!");
    var b = document.getElementById("ll-btn-ok-mat");
    if (b) { b.onclick = function () { if (d.parentNode) d.parentNode.removeChild(d); }; b.focus(); }
  }

  // ==================== 2. HỘP QUÀ LỜI NHẮN TỪ BỐ MẸ HIỆN NGAY LÊN TV ====================
  function kiemTraTinNhanBoMe() {
    try {
      var tin = JSON.parse(localStorage.getItem(KEY_TIN) || "null");
      if (!tin || !tin.id || !tin.msg) return;
      var daXem = localStorage.getItem(KEY_XEM) || "";
      if (daXem === String(tin.id)) return;
      // Chi hien tin moi gui trong vong 24 gio
      if (tin.ts && Date.now() - tin.ts > 86400000) return;
      localStorage.setItem(KEY_XEM, String(tin.id));
      hienHopQuaBoMe(tin);
    } catch (e) {}
  }

  function congXuThuong(to, xu, lyDo) {
    xu = Number(xu) || 0;
    if (xu <= 0) return;
    var ds = to === "lucie" ? ["lucie"] : (to === "lucas" ? ["lucas"] : ["lucie", "lucas"]);
    for (var i = 0; i < ds.length; i++) {
      var be = ds[i];
      try {
        if (root.ViSao && typeof root.ViSao.cong === "function") root.ViSao.cong(be, xu, lyDo);
        else if (root.ViSao && typeof root.ViSao.dieuChinhXu === "function") root.ViSao.dieuChinhXu(be, xu, lyDo);
      } catch (e) {}
    }
  }

  function hienHopQuaBoMe(tin) {
    if (document.getElementById("ll-pop-tin-bome")) return;
    var nguoiNhan = tin.to === "lucie" ? "Chị Tường San (Lucie)" : (tin.to === "lucas" ? "Em Tường Minh (Lucas)" : "Hai chị em Lucie & Lucas");
    var xu = Number(tin.xu) || 0;
    if (xu > 0) congXuThuong(tin.to, xu, "Quà thưởng từ Bố Mẹ: " + tin.msg);

    try {
      if (root.NhacNen && root.NhacNen.chucMung) root.NhacNen.chucMung();
      if (root.TheGioiThuCung && root.TheGioiThuCung.phaoHoa) root.TheGioiThuCung.phaoHoa();
    } catch (e) {}

    var pop = document.createElement("div");
    pop.id = "ll-pop-tin-bome";
    pop.setAttribute("data-giu-icon", "");
    pop.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147482600;background:rgba(15,23,42,.82);display:flex;align-items:center;justify-content:center;padding:16px;font-family:'Baloo 2',system-ui,sans-serif;";
    pop.innerHTML = '<div style="background:linear-gradient(180deg,#fffbeb,#fef3c7);color:#1e1b4b;max-width:560px;width:100%;border-radius:30px;border:5px solid #f59e0b;padding:24px;text-align:center;box-shadow:0 12px 0 #b45309;">' +
      '<div style="font-size:60px;line-height:1;">💌🎁✨</div>' +
      '<div style="display:inline-block;margin-top:6px;padding:4px 14px;border-radius:999px;background:#db2777;color:#fff;font-weight:900;font-size:15px;">TIN NHẮN YÊU THƯƠNG TỪ BỐ MẸ</div>' +
      '<h2 style="margin:10px 0 6px;font-size:26px;color:#9a3412;">Gửi ' + esc(nguoiNhan) + '</h2>' +
      '<div style="background:#fff;border:3px dashed #fbbf24;border-radius:20px;padding:16px;margin:12px 0;font-size:24px;font-weight:900;color:#1e1b4b;line-height:1.35;">“' + esc(tin.msg) + '”</div>' +
      (xu > 0 ? '<div style="font-size:22px;font-weight:900;color:#15803d;margin-bottom:14px;">🎉 Bố mẹ thưởng nóng +' + xu + ' xu CIECAS!</div>' : '') +
      '<button id="ll-btn-nhan-qua-bm" type="button" style="border:0;border-radius:18px;padding:12px 30px;background:linear-gradient(135deg,#ec4899,#db2777);color:#fff;font:900 20px/1 inherit;cursor:pointer;box-shadow:0 5px 0 #9d174d;">Con cảm ơn Bố Mẹ ạ! ❤️</button>' +
    '</div>';
    document.body.appendChild(pop);
    docTo("Tin nhắn yêu thương từ bố mẹ gửi " + nguoiNhan + ": " + tin.msg + (xu > 0 ? ". Bố mẹ thưởng thêm " + xu + " xu Xi Cát nhé!" : ""));
    var btn = document.getElementById("ll-btn-nhan-qua-bm");
    if (btn) { btn.onclick = function () { if (pop.parentNode) pop.parentNode.removeChild(pop); }; btn.focus(); }
  }

  // ==================== 3. BẢNG ĐIỀU KHIỂN NHANH CHO BỐ MẸ ====================
  function moBangDieuKhien() {
    var old = document.getElementById("ll-modal-bome-dk");
    if (old && old.parentNode) old.parentNode.removeChild(old);

    var cfg = docCfg();
    var pop = document.createElement("div");
    pop.id = "ll-modal-bome-dk";
    pop.setAttribute("data-giu-icon", "");
    pop.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;z-index:2147482400;background:rgba(15,23,42,.82);display:flex;align-items:center;justify-content:center;padding:12px;font-family:'Baloo 2',system-ui,sans-serif;overflow:auto;";

    function nutChon(nhom, val, cur, label) {
      var on = String(val) === String(cur);
      return '<button type="button" data-bm-g="' + nhom + '" data-bm-v="' + val + '" style="flex:1;min-width:96px;padding:8px 10px;border-radius:12px;border:2px solid ' + (on ? "#fde047" : "#334155") + ';background:' + (on ? "linear-gradient(135deg,#7c3aed,#4f46e5)" : "#1e293b") + ';color:#fff;font:800 13.5px/1.2 inherit;cursor:pointer;">' + label + '</button>';
    }

    var mauNhanh = [
      "Con học rất ngoan và giỏi, Bố Mẹ tự hào về con!",
      "Chị Lucie và em Lucas chơi vui vẻ, nhường nhịn nhau nhé!",
      "Hoàn thành màn này rồi ra ăn hoa quả cùng Bố Mẹ nha!",
      "Hôm nay con làm Toán siêu xuất sắc luôn!"
    ];

    pop.innerHTML =
      '<div style="background:#0f172a;color:#fff;max-width:640px;width:100%;max-height:92vh;overflow:auto;border-radius:26px;border:3px solid #facc15;padding:18px;box-shadow:0 12px 0 rgba(0,0,0,.4);">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;gap:10px;margin-bottom:12px;">' +
          '<div><div style="font-size:22px;font-weight:900;color:#fde047;">👨‍👩‍👧‍👦 Góc Điều Khiển Nhanh Bố Mẹ</div><div style="font-size:13px;color:#94a3b8;">Cài trên điện thoại tự đồng bộ ngay sang TV LG!</div></div>' +
          '<button id="ll-bm-close" type="button" style="border:0;border-radius:12px;background:#ef4444;color:#fff;font:900 15px/1 inherit;padding:8px 14px;cursor:pointer;">Đóng</button>' +
        '</div>' +

        '<div style="background:#1e293b;border-radius:16px;padding:12px;margin-bottom:10px;">' +
          '<div style="font-size:15px;font-weight:900;color:#38bdf8;margin-bottom:8px;">📚 1. Chọn Môn Ưu Tiên Tuần Này (tăng lên 65% câu hỏi)</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
            nutChon("monUuTien", "can_bang", cfg.monUuTien, "⚖️ Cân bằng") +
            nutChon("monUuTien", "Toán", cfg.monUuTien, "🔢 Ưu tiên Toán") +
            nutChon("monUuTien", "Tiếng Việt", cfg.monUuTien, "📖 Tiếng Việt") +
            nutChon("monUuTien", "Tiếng Anh", cfg.monUuTien, "🇬🇧 Tiếng Anh") +
          '</div>' +
        '</div>' +

        '<div style="background:#1e293b;border-radius:16px;padding:12px;margin-bottom:10px;">' +
          '<div style="font-size:15px;font-weight:900;color:#4ade80;margin-bottom:8px;">🔊 2. Tự Đọc Hết Toàn Bộ Chữ Trong Game (câu hỏi, 4 đáp án, giải thích)</div>' +
          '<div style="display:flex;gap:8px;">' +
            nutChon("tuDocChu", "true", String(cfg.tuDocChu), "🔊 Đang BẬT (Đọc tất cả)") +
            nutChon("tuDocChu", "false", String(cfg.tuDocChu), "🔇 Chỉ đọc khi bấm Loa") +
          '</div>' +
        '</div>' +

        '<div style="background:#1e293b;border-radius:16px;padding:12px;margin-bottom:10px;">' +
          '<div style="font-size:15px;font-weight:900;color:#f472b6;margin-bottom:8px;">🌤️ 3. Thời Tiết &amp; Cảnh Sắc 3D trong 8 Siêu Phẩm</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
            nutChon("thoiTiet", "auto", cfg.thoiTiet, "🕒 Tự động") +
            nutChon("thoiTiet", "sao_bang", cfg.thoiTiet, "🌠 Mưa Sao Băng") +
            nutChon("thoiTiet", "hoang_hon", cfg.thoiTiet, "🌅 Hoàng Hôn") +
            nutChon("thoiTiet", "binh_minh", cfg.thoiTiet, "☀️ Bình Minh") +
            nutChon("thoiTiet", "tuyet_roi", cfg.thoiTiet, "❄️ Tuyết Rơi") +
          '</div>' +
        '</div>' +

        '<div style="background:#1e293b;border-radius:16px;padding:12px;margin-bottom:10px;">' +
          '<div style="font-size:15px;font-weight:900;color:#fbbf24;margin-bottom:8px;">⏰ 4. Nhắc Nghỉ Mắt Tự Động</div>' +
          '<div style="display:flex;flex-wrap:wrap;gap:6px;">' +
            nutChon("nghiMatPhut", "0", cfg.nghiMatPhut, "Tắt") +
            nutChon("nghiMatPhut", "15", cfg.nghiMatPhut, "15 phút") +
            nutChon("nghiMatPhut", "20", cfg.nghiMatPhut, "20 phút") +
            nutChon("nghiMatPhut", "30", cfg.nghiMatPhut, "30 phút") +
            nutChon("nghiMatPhut", "45", cfg.nghiMatPhut, "45 phút") +
          '</div>' +
        '</div>' +

        '<div style="background:linear-gradient(135deg,#312e81,#4c1d95);border:2px solid #f472b6;border-radius:16px;padding:12px;">' +
          '<div style="font-size:15px;font-weight:900;color:#fde047;margin-bottom:8px;">💌 5. Gửi Lời Nhắn Yêu Thương + Thưởng Nóng Hiện Lên TV!</div>' +
          '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">' +
            '<select id="ll-bm-to" style="flex:1;min-width:130px;padding:8px;border-radius:10px;border:2px solid #a78bfa;background:#0f172a;color:#fff;font:800 14px inherit;">' +
              '<option value="ca">👧👦 Cả hai chị em</option>' +
              '<option value="lucie">👧 Chị Lucie (Tường San)</option>' +
              '<option value="lucas">👦 Em Lucas (Tường Minh)</option>' +
            '</select>' +
            '<select id="ll-bm-xu" style="flex:1;min-width:130px;padding:8px;border-radius:10px;border:2px solid #facc15;background:#0f172a;color:#fde047;font:800 14px inherit;">' +
              '<option value="10">🎁 Thưởng +10 xu CIECAS</option>' +
              '<option value="20">💎 Thưởng +20 xu CIECAS</option>' +
              '<option value="5">⭐ Thưởng +5 xu CIECAS</option>' +
              '<option value="0">💌 Chỉ gửi lời nhắn</option>' +
            '</select>' +
          '</div>' +
          '<input id="ll-bm-msg" type="text" placeholder="Nhập lời khen của Bố Mẹ..." value="' + esc(mauNhanh[0]) + '" style="width:100%;padding:10px 12px;border-radius:12px;border:2px solid #fde047;background:#fff;color:#1e1b4b;font:700 15px inherit;margin-bottom:8px;">' +
          '<div style="display:flex;flex-wrap:wrap;gap:5px;margin-bottom:10px;">' +
            mauNhanh.map(function (m, idx) {
              return '<button type="button" data-bm-mau="' + idx + '" style="border:1px solid #c4b5fd;background:rgba(15,23,42,.55);color:#e9d5ff;border-radius:999px;padding:4px 10px;font:700 12px inherit;cursor:pointer;">Mẫu ' + (idx + 1) + '</button>';
            }).join("") +
          '</div>' +
          '<button id="ll-bm-gui" type="button" style="width:100%;border:0;border-radius:14px;padding:11px;background:linear-gradient(135deg,#f59e0b,#ec4899);color:#fff;font:900 16px/1 inherit;cursor:pointer;box-shadow:0 4px 0 #9d174d;">🚀 Gửi Hộp Quà Lời Nhắn Lên TV Ngay!</button>' +
          '<div id="ll-bm-ok" style="margin-top:6px;font-size:13.5px;font-weight:800;color:#4ade80;text-align:center;"></div>' +
        '</div>' +
      '</div>';

    pop.onclick = function (e) {
      if (e.target === pop) { pop.parentNode.removeChild(pop); return; }
      var g = e.target && e.target.getAttribute && e.target.getAttribute("data-bm-g");
      if (g) {
        var v = e.target.getAttribute("data-bm-v");
        if (g === "tuDocChu") cfg.tuDocChu = (v === "true");
        else if (g === "nghiMatPhut") cfg.nghiMatPhut = Number(v) || 0;
        else cfg[g] = v;
        luuCfg(cfg);
        moBangDieuKhien();
        return;
      }
      var mi = e.target && e.target.getAttribute && e.target.getAttribute("data-bm-mau");
      if (mi != null && mi !== "") {
        var inp = document.getElementById("ll-bm-msg");
        if (inp) inp.value = mauNhanh[Number(mi)] || "";
      }
    };
    document.body.appendChild(pop);

    var cl = document.getElementById("ll-bm-close");
    if (cl) cl.onclick = function () { if (pop.parentNode) pop.parentNode.removeChild(pop); };

    var gui = document.getElementById("ll-bm-gui");
    if (gui) {
      gui.onclick = function () {
        var inp = document.getElementById("ll-bm-msg");
        var txt = inp ? inp.value.trim() : "";
        if (!txt) return;
        var to = (document.getElementById("ll-bm-to") || {}).value || "ca";
        var xu = Number((document.getElementById("ll-bm-xu") || {}).value || 0);
        var tin = { id: "bm_" + Date.now(), to: to, msg: txt, xu: xu, ts: Date.now() };
        try {
          localStorage.setItem(KEY_TIN, JSON.stringify(tin));
          // Danh dau may gui da xem de khong tu bat lai tren chinh dien thoai bo me (tru khi test)
          localStorage.setItem(KEY_XEM, tin.id);
        } catch (e) {}
        var okEl = document.getElementById("ll-bm-ok");
        if (okEl) okEl.textContent = "✅ Đã gửi thành công! Khi mở TV hoặc game, hộp quà pháo hoa sẽ tự bật lên đọc to cho con nghe!";
      };
    }
  }

  function moCoMatMa() {
    if (root.KhoaBoMe && typeof root.KhoaBoMe.kiemTra === "function") {
      root.KhoaBoMe.kiemTra(moBangDieuKhien);
    } else {
      moBangDieuKhien();
    }
  }

  // ==================== 4. KHỞI CHẠY TỰ ĐỘNG ====================
  var cfgInit = docCfg();
  root.__llTuDocChu = cfgInit.tuDocChu !== false;
  capNhatHenNghiMat(cfgInit.nghiMatPhut || 0);
  setTimeout(kiemTraTinNhanBoMe, 1200);
  window.addEventListener("dongbo", function () {
    var c2 = docCfg();
    root.__llTuDocChu = c2.tuDocChu !== false;
    capNhatHenNghiMat(c2.nghiMatPhut || 0);
    setTimeout(kiemTraTinNhanBoMe, 400);
  });

  // Gan nut "Goc Bo Me" len dai tien ich Trang Chu
  function ganNutTrangChu() {
    var bar = document.getElementById("ll-dai-nhiem-vu");
    if (!bar || document.getElementById("ll-btn-bome-dk")) return;
    var span = document.getElementById("ll-nv-nut") || bar.querySelector("span:last-child") || bar;
    var btn = document.createElement("button");
    btn.id = "ll-btn-bome-dk";
    btn.type = "button";
    btn.setAttribute("data-giu-icon", "");
    btn.style.cssText = "border:none;background:linear-gradient(135deg,#ec4899,#7c3aed);color:#fff;font-weight:800;border-radius:12px;padding:6px 12px;cursor:pointer;";
    btn.textContent = "👨‍👩‍👧‍👦 Góc Bố Mẹ";
    btn.onclick = moCoMatMa;
    span.appendChild(btn);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", function () { setTimeout(ganNutTrangChu, 250); });
  else setTimeout(ganNutTrangChu, 250);

  root.BoMeDieuKhien = { mo: moBangDieuKhien, moCoMatMa: moCoMatMa, docCfg: docCfg, luuCfg: luuCfg };
})(window);
