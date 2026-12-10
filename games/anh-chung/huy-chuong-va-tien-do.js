/* Hệ thống 54 Cúp (Trophies) & Phòng Cúp Tương Tác cho Lucie & Lucas (V2) */
(function (root) {
  if (root.TienDoVaCup && root.TienDoVaCup.v2) return;

  var DATA = null;
  var BASE = "/games/anh-chung/";
  var sanSang = fetch(BASE + "huy-chuong-va-tien-do.json?v=20261128")
    .then(function (r) { return r.json(); })
    .then(function (d) { DATA = d; return d; })
    .catch(function () { return null; });

  function khoa(be) { return "ll_tiendo_cup_" + (be || "lucie"); }

  function tai(be) {
    var def = {
      man_cao_nhat: {}, combo_max: 0, streak: 0,
      truyen_da_doc: 0, nhiem_vu_cho: 0, dung_cong_cu: 0,
      tong_ciecas: 0, cup_da_mo: {}
    };
    try {
      var raw = JSON.parse(localStorage.getItem(khoa(be)) || "null");
      if (raw) return Object.assign(def, raw);
    } catch (e) {}
    return def;
  }

  function luu(be, st) { localStorage.setItem(khoa(be), JSON.stringify(st)); }

  function tinhTongMan(st) {
    var t = 0;
    Object.keys(st.man_cao_nhat || {}).forEach(function (g) { t += (st.man_cao_nhat[g] || 0); });
    return t;
  }

  function hienToastCup(cup) {
    try {
      var box = document.createElement("div");
      box.style.cssText = "position:fixed;top:18px;left:50%;transform:translateX(-50%);z-index:99999;background:linear-gradient(135deg,#fef08a,#f59e0b);color:#1e293b;padding:12px 22px;border-radius:18px;box-shadow:0 12px 30px rgba(0,0,0,.28);font:800 15px/1.35 system-ui,sans-serif;border:3px solid #fff;text-align:center;";
      box.innerHTML = "🏆 MỞ KHÓA CÚP MỚI: " + cup.ten + " (+" + (cup.thuong_ciecas || 10) + " CIECAS)";
      document.body.appendChild(box);
      setTimeout(function () { if (box.parentNode) box.parentNode.removeChild(box); }, 3800);
    } catch (e) {}
  }

  function docJSON(k) { try { return JSON.parse(localStorage.getItem(k) || "null"); } catch (e) { return null; } }

  // Tự động hồi tố thành tích từ dữ liệu các game đã chơi để Phòng 54 Cúp hiển thị đúng ngay
  function dongBoTuDuLieuCu(be, st) {
    try {
      var m = st.man_cao_nhat || (st.man_cao_nhat = {});
      function capMax(g, v) { if (v > (m[g] || 0)) m[g] = v; }
      var thomoCup = Object.keys(docJSON("thomo_cup_" + be) || {}).length;
      var thomoSave = docJSON("thomo_" + be) || {};
      capMax("tho-mo-nhi", Math.max(thomoCup, (thomoSave.luot || 0) * 5));
      var dkb = (docJSON("daoKhoBauToanHoc_v1") || {})[be] || {};
      capMax("dao-kho-bau-toan-hoc", (dkb.wins || 0) * 5 + (dkb.island || 0));
      var rcv = docJSON("rcv_thanhTich_" + be) || {};
      capMax("rung-chuong-vang", (rcv.thang || 0) * 10 + (rcv.xaNhat || 0));
      var dx = docJSON("duaXe_" + be) || {};
      capMax("dua-xe", (dx.vang || 0) * 5 + (dx.bac || 0) * 3 + (dx.dong || 0));
      var dt = docJSON("duaThuyen_" + be) || {};
      capMax("dua-thuyen", (dt.dongDoi || 0) * 5 + (dt.nhat || 0) * 2);
      var dh = docJSON("dhbc_" + be) || {};
      capMax("duoi-hinh-bat-chu", (dh.giai || []).length);
      var cd = docJSON("cadao_" + be) || {};
      capMax("hoi-lang-ca-dao", Math.max((cd.cup || 0) * 5, cd.best || 0));
      var str = docJSON("sachtruyen_" + be) || {};
      var nt = Object.keys(str.truyen || {}).length;
      if (nt > (st.truyen_da_doc || 0)) st.truyen_da_doc = nt;
      var pc = docJSON("phocho_" + be) || {};
      if ((pc.cup || 0) > (st.nhiem_vu_cho || 0)) st.nhiem_vu_cho = pc.cup || 0;
      var nv = docJSON("ll_nv_ngay_" + be) || {};
      if ((nv.streak || 0) > (st.streak || 0)) st.streak = nv.streak || 0;
      if (root.ViSao && typeof root.ViSao.soDu === "function") {
        var du = Number(root.ViSao.soDu(be)) || 0;
        if (du > (st.tong_ciecas || 0)) st.tong_ciecas = du;
      }
    } catch (e) {}
  }

  function kiemTraCup(be, st, imLang) {
    if (!DATA || !DATA.trophies) return [];
    var moi = [];
    var tongMan = tinhTongMan(st);
    var soGame50 = Object.keys(st.man_cao_nhat || {}).filter(function (g) { return (st.man_cao_nhat[g] || 0) >= 50; }).length;
    DATA.trophies.forEach(function (tr) {
      if (st.cup_da_mo[tr.id]) return;
      var dk = tr.dieu_kien, dat = false;
      if (dk.loai === "tong_man") dat = tongMan >= dk.gia_tri;
      else if (dk.loai === "man_game") dat = (st.man_cao_nhat[dk.game] || 0) >= dk.gia_tri;
      else if (dk.loai === "combo_max") dat = (st.combo_max || 0) >= dk.gia_tri;
      else if (dk.loai === "streak") dat = (st.streak || 0) >= dk.gia_tri;
      else if (dk.loai === "truyen_da_doc") dat = (st.truyen_da_doc || 0) >= dk.gia_tri;
      else if (dk.loai === "nhiem_vu_cho") dat = (st.nhiem_vu_cho || 0) >= dk.gia_tri;
      else if (dk.loai === "dung_cong_cu") dat = (st.dung_cong_cu || 0) >= dk.gia_tri;
      else if (dk.loai === "tong_ciecas") dat = (st.tong_ciecas || 0) >= dk.gia_tri;
      else if (dk.loai === "so_game_dat_50") dat = soGame50 >= dk.gia_tri;
      else if (dk.loai === "so_cup") dat = Object.keys(st.cup_da_mo).length >= dk.gia_tri;
      if (dat) {
        st.cup_da_mo[tr.id] = Date.now();
        moi.push(tr);
        if (!imLang) hienToastCup(tr);
      }
    });
    return moi;
  }

  function moPhongCupModal(be) {
    var curBe = be === "lucas" ? "lucas" : "lucie";
    sanSang.then(function () {
      var id = "ll-phong-cup-modal";
      var old = document.getElementById(id);
      if (old) old.parentNode.removeChild(old);
      var st = tai(curBe);
      dongBoTuDuLieuCu(curBe, st);
      kiemTraCup(curBe, st, true);
      luu(curBe, st);
      var list = (DATA && DATA.trophies) || [];
      var hangLabel = { huyen_thoai: "Huyền Thoại", kim_cuong: "Kim Cương", vang: "Vàng", bac: "Bạc", dong: "Đồng" };
      var hangMau = { huyen_thoai: "#db2777", kim_cuong: "#0284c7", vang: "#d97706", bac: "#64748b", dong: "#b45309" };

      var wrap = document.createElement("div");
      wrap.id = id;
      wrap.style.cssText = "position:fixed;inset:0;z-index:99998;background:rgba(15,23,42,.72);display:flex;align-items:center;justify-content:center;padding:14px;";
      var html = '<div style="background:#fff;max-width:860px;width:100%;max-height:86vh;overflow:auto;border-radius:22px;padding:18px;font-family:system-ui,sans-serif;color:#1e293b;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">' +
        '<h3 style="margin:0;font-size:19px;">🏆 Phòng Cúp ' + (curBe === "lucie" ? "Lucie" : "Lucas") + ' (' + Object.keys(st.cup_da_mo).length + '/' + list.length + ')</h3>' +
        '<div style="display:flex;gap:8px;align-items:center;">' +
          '<button id="ll-cup-lucie" style="border:2px solid ' + (curBe === "lucie" ? "#f59e0b" : "#cbd5e1") + ';background:#ec4899;color:#fff;font-weight:800;border-radius:10px;padding:6px 12px;cursor:pointer;">Lucie</button>' +
          '<button id="ll-cup-lucas" style="border:2px solid ' + (curBe === "lucas" ? "#f59e0b" : "#cbd5e1") + ';background:#0284c7;color:#fff;font-weight:800;border-radius:10px;padding:6px 12px;cursor:pointer;">Lucas</button>' +
          '<button id="ll-dong-cup" style="border:none;background:#ef4444;color:#fff;font-weight:800;border-radius:10px;padding:7px 14px;cursor:pointer;">Đóng</button>' +
        '</div></div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;">';
      list.forEach(function (t) {
        var daMo = !!st.cup_da_mo[t.id];
        var mau = hangMau[t.hang] || "#64748b";
        html += '<div style="border:2px solid ' + (daMo ? mau : "#e2e8f0") + ';background:' + (daMo ? "#fffbeb" : "#f8fafc") + ';opacity:' + (daMo ? "1" : "0.62") + ';border-radius:14px;padding:10px;">' +
          '<div style="font-weight:800;font-size:14px;color:' + mau + ';">[' + (hangLabel[t.hang] || t.hang) + '] ' + t.ten + '</div>' +
          '<div style="font-size:12px;color:#475569;margin-top:4px;">' + t.mo_ta + '</div>' +
          '<div style="font-size:12px;font-weight:700;color:#b45309;margin-top:6px;">+' + (t.thuong_ciecas || 10) + ' CIECAS ' + (daMo ? "• ✅ ĐÃ MỞ KHÓA" : "• Chưa mở") + '</div></div>';
      });
      html += '</div></div>';
      wrap.innerHTML = html;
      wrap.addEventListener("click", function (e) { if (e.target === wrap) wrap.parentNode.removeChild(wrap); });
      document.body.appendChild(wrap);
      var btn = document.getElementById("ll-dong-cup");
      if (btn) btn.onclick = function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); };
      var b1 = document.getElementById("ll-cup-lucie");
      if (b1) b1.onclick = function () { moPhongCupModal("lucie"); };
      var b2 = document.getElementById("ll-cup-lucas");
      if (b2) b2.onclick = function () { moPhongCupModal("lucas"); };
    });
  }

  root.TienDoVaCup = {
    v2: true,
    sanSang: sanSang,
    moPhongCupModal: moPhongCupModal,
    capNhatMan: function (be, maGame, soMan, comboDatDuoc) {
      var st = tai(be);
      if (!st.man_cao_nhat[maGame] || soMan > st.man_cao_nhat[maGame]) st.man_cao_nhat[maGame] = soMan;
      if (comboDatDuoc && comboDatDuoc > st.combo_max) st.combo_max = comboDatDuoc;
      var moi = kiemTraCup(be, st);
      luu(be, st);
      return { cupMoi: moi, tongMan: tinhTongMan(st) };
    },
    ghiChiSo: function (be, truong, congThem, ghiDe) {
      var st = tai(be);
      st[truong] = ghiDe ? congThem : (st[truong] || 0) + (congThem || 1);
      var moi = kiemTraCup(be, st);
      luu(be, st);
      return { cupMoi: moi };
    },
    tomTat: function (be) {
      var st = tai(be);
      var tongMan = tinhTongMan(st);
      var capHienTai = { cap: 1, ten: "Tân Binh Nhí", mau: "#64748b" };
      if (DATA && DATA.cap_bac) {
        DATA.cap_bac.forEach(function (c) { if (tongMan >= c.man_toi_thieu) capHienTai = c; });
      }
      return {
        tongMan: tongMan,
        phanTramTong: Math.min(100, Math.round((tongMan / 400) * 100)),
        soCupDaMo: Object.keys(st.cup_da_mo).length,
        tongSoCup: DATA && DATA.trophies ? DATA.trophies.length : 54,
        capBac: capHienTai,
        manTheoGame: st.man_cao_nhat
      };
    }
  };
})(window);
