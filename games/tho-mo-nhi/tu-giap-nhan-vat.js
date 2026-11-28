/* Tủ Giáp Hoàng Gia CIECAS & Đồ Họa Nhân Vật Thợ Mỏ Nhí (Minecraft Voxel x Pixar Glow)
   - Giữ nguyên 100% ảnh mặt thật của Lucie & Lucas (img/lucie.webp, img/lucas.webp), tuyệt đối không dùng chân dung AI.
   - Cho phép mua & mặc 8 bộ giáp lộng lẫy bằng xu CIECAS, lưu riêng cho từng bé.
*/
(function () {
  if (!/tho-mo-nhi/i.test(location.pathname) || window.__tuGiapThoMoV1) return;
  window.__tuGiapThoMoV1 = true;

  var DS_GIAP = null;
  var BE_HIEN_TAI = (localStorage.getItem("ll_be_hien_tai") || "lucie").toLowerCase();
  if (BE_HIEN_TAI !== "lucas") BE_HIEN_TAI = "lucie";

  function chenCss() {
    if (document.getElementById("ll-giap-css")) return;
    var st = document.createElement("style");
    st.id = "ll-giap-css";
    st.textContent = [
      "@keyframes llGiapBay { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-5px); } }",
      "@keyframes llCanhVay { 0%,100% { transform: scaleX(1); } 50% { transform: scaleX(0.84); } }",
      "@keyframes llSaoLapLanh { 0%,100% { opacity: 0.35; transform: scale(0.85); } 50% { opacity: 1; transform: scale(1.2); } }",
      ".ll-char-float { animation: llGiapBay 2.8s ease-in-out infinite; }",
      ".ll-wing-flap { transform-origin: center; animation: llCanhVay 1.6s ease-in-out infinite; }",
      ".ll-sparkle { animation: llSaoLapLanh 1.9s ease-in-out infinite; }"
    ].join("\n");
    (document.head || document.documentElement).appendChild(st);
  }

  function docState(be) {
    var k = "ll_giap_tho_mo_" + be;
    var def = { da_mua: ["khoi_hanh"], dang_mac: "khoi_hanh" };
    try {
      var o = JSON.parse(localStorage.getItem(k) || "null");
      if (o && Array.isArray(o.da_mua)) return o;
    } catch (e) {}
    return def;
  }

  function luuState(be, st) {
    localStorage.setItem("ll_giap_tho_mo_" + be, JSON.stringify(st));
  }

  function docXu(be) {
    try {
      if (window.ViSao && typeof window.ViSao.soDu === "function") return Number(window.ViSao.soDu(be)) || 0;
    } catch (e) {}
    var keys = ["viSao_" + be, "ciecas_" + be, "ll_ciecas_" + be, "xu_ciecas_" + be];
    for (var i = 0; i < keys.length; i++) {
      var v = localStorage.getItem(keys[i]);
      if (v !== null && !isNaN(Number(v))) return Number(v);
    }
    try {
      var td = JSON.parse(localStorage.getItem("ll_tiendo_cup_" + be) || "null");
      if (td && td.tong_ciecas) return Number(td.tong_ciecas) || 0;
    } catch (e) {}
    // Tặng vốn khởi nghiệp 35 CIECAS nếu bé chưa có ví để thử ngay bộ giáp đầu tiên
    localStorage.setItem("ll_ciecas_" + be, "35");
    return 35;
  }

  function truXu(be, soTien) {
    try {
      if (window.ViSao && typeof window.ViSao.tru === "function") {
        window.ViSao.tru(be, soTien, "Mua giáp Thợ Mỏ Nhí");
        return true;
      }
      if (window.ViSao && typeof window.ViSao.cong === "function") {
        window.ViSao.cong(be, -soTien, "Mua giáp Thợ Mỏ Nhí");
        return true;
      }
    } catch (e) {}
    var keys = ["viSao_" + be, "ciecas_" + be, "ll_ciecas_" + be, "xu_ciecas_" + be];
    for (var i = 0; i < keys.length; i++) {
      var v = localStorage.getItem(keys[i]);
      if (v !== null && !isNaN(Number(v))) {
        localStorage.setItem(keys[i], String(Math.max(0, Number(v) - soTien)));
        return true;
      }
    }
    var cur = docXu(be);
    localStorage.setItem("ll_ciecas_" + be, String(Math.max(0, cur - soTien)));
    return true;
  }

  function layAnhMatThat(be) {
    try {
      if (window.MatThat && typeof window.MatThat.url === "function") return window.MatThat.url(be);
    } catch (e) {}
    return "../../img/" + be + ".webp";
  }

  function timGiap(id) {
    if (!DS_GIAP) return null;
    for (var i = 0; i < DS_GIAP.length; i++) if (DS_GIAP[i].id === id) return DS_GIAP[i];
    return DS_GIAP[0];
  }

  function veNhanVatHtml(be, giap, kichThuoc) {
    var w = kichThuoc || 130;
    var faceUrl = layAnhMatThat(be);
    var wings = giap.canh
      ? '<path class="ll-wing-flap" d="M46,120 Q4,64 16,134 Q28,162 56,158 Z" fill="' + giap.ao_choang + '" stroke="' + giap.vien + '" stroke-width="3" opacity="0.95"/>' +
        '<path class="ll-wing-flap" d="M174,120 Q216,64 204,134 Q192,162 164,158 Z" fill="' + giap.ao_choang + '" stroke="' + giap.vien + '" stroke-width="3" opacity="0.95"/>'
      : '<path d="M58,124 L42,204 L178,204 L162,124 Z" fill="' + giap.ao_choang + '" opacity="0.42"/>';
    var crown = giap.vuong_mien
      ? '<polygon points="78,34 90,10 110,26 130,10 142,34" fill="#fde047" stroke="#b45309" stroke-width="3" stroke-linejoin="round"/>'
      : '<rect x="78" y="24" width="64" height="14" rx="6" fill="#fde047" stroke="#b45309" stroke-width="2"/><circle cx="110" cy="31" r="5" fill="#fff"/>';
    var clipId = "ll_face_clip_" + be + "_" + giap.id + "_" + w;

    return '<svg class="ll-char-float" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 220 240" width="' + w + '" height="' + Math.round(w * 240 / 220) + '">' +
      '<defs>' +
        '<radialGradient id="aura_' + clipId + '" cx="50%" cy="45%" r="52%"><stop offset="0%" stop-color="' + giap.vien + '" stop-opacity="0.65"/><stop offset="100%" stop-color="' + giap.mau2 + '" stop-opacity="0"/></radialGradient>' +
        '<linearGradient id="arm_' + clipId + '" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="' + giap.vien + '"/><stop offset="45%" stop-color="' + giap.mau1 + '"/><stop offset="100%" stop-color="' + giap.mau2 + '"/></linearGradient>' +
        '<clipPath id="' + clipId + '"><rect x="74" y="34" width="72" height="72" rx="20"/></clipPath>' +
      '</defs>' +
      '<circle cx="110" cy="118" r="102" fill="url(#aura_' + clipId + ')"/>' +
      '<circle class="ll-sparkle" cx="28" cy="48" r="5" fill="#fef08a"/>' +
      '<circle class="ll-sparkle" cx="192" cy="54" r="6" fill="#fef08a"/>' +
      '<circle class="ll-sparkle" cx="188" cy="192" r="4" fill="#ffffff"/>' +
      wings +
      // Head frame + real photo
      '<rect x="68" y="28" width="84" height="84" rx="24" fill="url(#arm_' + clipId + ')" stroke="' + giap.vien + '" stroke-width="4"/>' +
      '<image href="' + faceUrl + '" x="74" y="34" width="72" height="72" preserveAspectRatio="xMidYMid slice" clip-path="url(#' + clipId + ')"/>' +
      crown +
      // Voxel Armored Body
      '<rect x="62" y="116" width="96" height="68" rx="14" fill="url(#arm_' + clipId + ')" stroke="' + giap.vien + '" stroke-width="4"/>' +
      '<rect x="40" y="116" width="26" height="46" rx="10" fill="url(#arm_' + clipId + ')" stroke="' + giap.vien + '" stroke-width="3"/>' +
      '<rect x="154" y="116" width="26" height="46" rx="10" fill="url(#arm_' + clipId + ')" stroke="' + giap.vien + '" stroke-width="3"/>' +
      '<polygon points="110,128 124,148 110,168 96,148" fill="#fef08a" stroke="#fff" stroke-width="3"/>' +
      '<rect x="64" y="174" width="92" height="12" rx="4" fill="#1e293b" stroke="' + giap.vien + '" stroke-width="2"/>' +
      '<rect x="98" y="172" width="24" height="16" rx="4" fill="#fde047"/>' +
      '<rect x="68" y="188" width="36" height="38" rx="10" fill="url(#arm_' + clipId + ')" stroke="' + giap.vien + '" stroke-width="3"/>' +
      '<rect x="116" y="188" width="36" height="38" rx="10" fill="url(#arm_' + clipId + ')" stroke="' + giap.vien + '" stroke-width="3"/>' +
      // Glowing Pickaxe
      '<line x1="170" y1="146" x2="206" y2="104" stroke="#92400e" stroke-width="7" stroke-linecap="round"/>' +
      '<path d="M184,92 Q206,90 214,114" fill="none" stroke="' + giap.vien + '" stroke-width="8" stroke-linecap="round"/>' +
    '</svg>';
  }

  function capNhatWidgetLive() {
    if (!DS_GIAP) return;
    var st = docState(BE_HIEN_TAI);
    var giap = timGiap(st.dang_mac);
    var w = document.getElementById("ll-tho-mo-avatar-live");
    if (!w) {
      w = document.createElement("div");
      w.id = "ll-tho-mo-avatar-live";
      w.style.cssText = "position:fixed;left:14px;bottom:62px;z-index:9989;display:flex;align-items:center;gap:8px;background:rgba(15,23,42,.88);color:#fff;padding:6px 12px 6px 6px;border-radius:18px;border:2px solid #38bdf8;box-shadow:0 8px 22px rgba(0,0,0,.35);cursor:pointer;font-family:system-ui,sans-serif;";
      w.onclick = moTuGiapModal;
      document.body.appendChild(w);
    }
    w.style.borderColor = giap.vien || "#38bdf8";
    var tenBe = BE_HIEN_TAI === "lucie" ? "Lucie" : "Lucas";
    w.innerHTML = veNhanVatHtml(BE_HIEN_TAI, giap, 56) +
      '<div><div style="font-weight:800;font-size:12px;color:#fde047;">' + tenBe + ' • ' + giap.hang + '</div>' +
      '<div style="font-size:11px;color:#e2e8f0;">' + giap.ten + '</div>' +
      '<div style="font-size:11px;font-weight:800;color:#34d399;">' + docXu(BE_HIEN_TAI) + ' CIECAS • Đổi giáp</div></div>';
  }

  function moTuGiapModal() {
    if (!DS_GIAP) return;
    var old = document.getElementById("ll-modal-tu-giap");
    if (old) old.parentNode.removeChild(old);

    var st = docState(BE_HIEN_TAI);
    var giapDangMac = timGiap(st.dang_mac);
    var xu = docXu(BE_HIEN_TAI);

    var wrap = document.createElement("div");
    wrap.id = "ll-modal-tu-giap";
    wrap.style.cssText = "position:fixed;inset:0;z-index:99999;background:rgba(15,23,42,.82);display:flex;align-items:center;justify-content:center;padding:12px;font-family:system-ui,sans-serif;";

    var cardsHtml = DS_GIAP.map(function (g) {
      var daMua = st.da_mua.indexOf(g.id) !== -1 || g.gia === 0;
      var dangMac = st.dang_mac === g.id;
      var duXu = xu >= g.gia;
      var btnHtml = dangMac
        ? '<button disabled style="width:100%;padding:8px;border:none;border-radius:10px;background:#10b981;color:#fff;font-weight:800;">Đang mặc</button>'
        : daMua
          ? '<button data-wear="' + g.id + '" style="width:100%;padding:8px;border:none;border-radius:10px;background:#38bdf8;color:#0f172a;font-weight:800;cursor:pointer;">Mặc ngay</button>'
          : '<button data-buy="' + g.id + '" style="width:100%;padding:8px;border:none;border-radius:10px;background:' + (duXu ? "#f59e0b" : "#475569") + ';color:' + (duXu ? "#0f172a" : "#cbd5e1") + ';font-weight:800;cursor:pointer;">Mua ' + g.gia + ' CIECAS</button>';

      return '<div style="background:#1e293b;border:2px solid ' + (dangMac ? "#fde047" : g.vien) + ';border-radius:16px;padding:10px;text-align:center;display:flex;flex-direction:column;justify-content:space-between;gap:6px;">' +
        '<div><img src="anh-giap/giap-' + g.id + '.svg" alt="' + g.ten + '" style="width:100%;max-width:130px;margin:0 auto 6px;display:block;border-radius:12px;">' +
        '<div style="font-weight:800;font-size:13px;color:#fde047;">' + g.ten + '</div>' +
        '<div style="font-size:11px;color:#cbd5e1;margin-top:3px;">' + g.mo_ta + '</div></div>' +
        btnHtml + '</div>';
    }).join("");

    wrap.innerHTML =
      '<div style="background:#0f172a;color:#f8fafc;max-width:960px;width:100%;max-height:90vh;overflow:auto;border-radius:24px;padding:18px;border:2px solid #fde047;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:14px;">' +
          '<div><h3 style="margin:0;color:#fde047;font-size:20px;">Tủ Giáp Hoàng Gia Thợ Mỏ Nhí (Mua bằng CIECAS)</h3>' +
          '<div style="font-size:13px;color:#34d399;font-weight:800;margin-top:4px;">Số dư hiện tại: ' + xu + ' xu CIECAS</div></div>' +
          '<div style="display:flex;gap:8px;align-items:center;">' +
            '<button id="ll-chon-lucie" style="border:2px solid ' + (BE_HIEN_TAI === "lucie" ? "#fde047" : "#475569") + ';background:#ec4899;color:#fff;font-weight:800;border-radius:12px;padding:7px 14px;cursor:pointer;">Lucie</button>' +
            '<button id="ll-chon-lucas" style="border:2px solid ' + (BE_HIEN_TAI === "lucas" ? "#fde047" : "#475569") + ';background:#0284c7;color:#fff;font-weight:800;border-radius:12px;padding:7px 14px;cursor:pointer;">Lucas</button>' +
            '<button id="ll-dong-giap" style="border:none;background:#ef4444;color:#fff;font-weight:800;border-radius:12px;padding:8px 14px;cursor:pointer;">Đóng</button>' +
          '</div>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:minmax(180px,230px) 1fr;gap:16px;align-items:start;">' +
          '<div style="background:linear-gradient(180deg,#1e293b,#0f172a);border:2px solid ' + giapDangMac.vien + ';border-radius:20px;padding:14px;text-align:center;">' +
            veNhanVatHtml(BE_HIEN_TAI, giapDangMac, 175) +
            '<div style="font-weight:800;font-size:15px;color:#fde047;margin-top:6px;">' + (BE_HIEN_TAI === "lucie" ? "Chị Lucie" : "Em Lucas") + '</div>' +
            '<div style="font-size:12px;color:#38bdf8;font-weight:700;">' + giapDangMac.ten + '</div>' +
          '</div>' +
          '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(160px,1fr));gap:10px;">' + cardsHtml + '</div>' +
        '</div>' +
      '</div>';

    wrap.addEventListener("click", function (e) {
      if (e.target === wrap) { wrap.parentNode.removeChild(wrap); return; }
      var wearId = e.target.getAttribute && e.target.getAttribute("data-wear");
      var buyId = e.target.getAttribute && e.target.getAttribute("data-buy");
      if (wearId) {
        st.dang_mac = wearId;
        luuState(BE_HIEN_TAI, st);
        capNhatWidgetLive();
        moTuGiapModal();
      } else if (buyId) {
        var g = timGiap(buyId);
        if (!g) return;
        if (docXu(BE_HIEN_TAI) < g.gia) {
          alert("Bé cần thêm " + (g.gia - docXu(BE_HIEN_TAI)) + " xu CIECAS nữa nhé! Chơi thêm màn hoặc hạ Boss để nhận thưởng ngay.");
          return;
        }
        truXu(BE_HIEN_TAI, g.gia);
        if (st.da_mua.indexOf(g.id) === -1) st.da_mua.push(g.id);
        st.dang_mac = g.id;
        luuState(BE_HIEN_TAI, st);
        capNhatWidgetLive();
        moTuGiapModal();
      }
    });

    document.body.appendChild(wrap);
    document.getElementById("ll-dong-giap").onclick = function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); };
    document.getElementById("ll-chon-lucie").onclick = function () { BE_HIEN_TAI = "lucie"; localStorage.setItem("ll_be_hien_tai", "lucie"); capNhatWidgetLive(); moTuGiapModal(); };
    document.getElementById("ll-chon-lucas").onclick = function () { BE_HIEN_TAI = "lucas"; localStorage.setItem("ll_be_hien_tai", "lucas"); capNhatWidgetLive(); moTuGiapModal(); };
  }

  chenCss();
  fetch("giap-ciecas.json?v=20261129")
    .then(function (r) { return r.json(); })
    .then(function (arr) {
      DS_GIAP = arr;
      capNhatWidgetLive();
    })
    .catch(function () {});

  window.TuGiapThoMo = { mo: moTuGiapModal, capNhat: capNhatWidgetLive };
})();
