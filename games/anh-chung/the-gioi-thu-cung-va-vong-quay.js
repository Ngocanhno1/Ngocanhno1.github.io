/* Thế Giới Thú Cưng Đồng Hành (6 Bé Thú Cưng Tiến Hóa 3 Cấp) + Vòng Quay May Mắn Hằng Ngày + Pháo Hoa Chiến Thắng
   - Thiết kế riêng cho Lucie (lớp 3) & Lucas (lớp 1), mượt 100% trên Smart TV LG webOS & iPhone.
   - Đồ họa vector SVG sắc nét (không dùng emoji làm hình minh họa), âm thanh tổng hợp Web Audio nhẹ.
*/
(function (root) {
  if (root.TheGioiThuCung) return;

  var PETS = [
    { id: "cun_bong", ten: "Cún Bông Vàng", gia: 0, mau1: "#fde047", mau2: "#eab308", tai: "#ca8a04", loai: "dog", cau: ["Gâu gâu! Cố lên nhé!", "Bé giỏi quá đi!", "Chơi thêm 1 màn nhé!"] },
    { id: "meo_may", ten: "Mèo Mây Hồng", gia: 25, mau1: "#fbcfe8", mau2: "#f472b6", tai: "#db2777", loai: "cat", cau: ["Meo meo! Tuyệt vời!", "Tặng bé 1 trái tim!", "Học vui quá nè!"] },
    { id: "tho_pha_le", ten: "Thỏ Pha Lê", gia: 45, mau1: "#bae6fd", mau2: "#38bdf8", tai: "#0284c7", loai: "rabbit", cau: ["Nhảy cao nào!", "Bé thông minh quá!", "Siêu sao xuất sắc!"] },
    { id: "cao_sao", ten: "Cáo Sao Băng", gia: 70, mau1: "#fdba74", mau2: "#f97316", tai: "#c2410c", loai: "fox", cau: ["Nhanh như sao băng!", "Đỉnh cao trí tuệ!", "Tiến lên nào bạn nhỏ!"] },
    { id: "rong_luc_bao", ten: "Rồng Lục Bảo", gia: 110, mau1: "#6ee7b7", mau2: "#10b981", tai: "#047857", loai: "dragon", cau: ["Gầm nhẹ cổ vũ bé!", "Báu vật đang chờ!", "Mạnh mẽ lên nào!"] },
    { id: "ky_lan", ten: "Kỳ Lân Cầu Vồng", gia: 160, mau1: "#e9d5ff", mau2: "#a855f7", tai: "#ec4899", loai: "unicorn", cau: ["Phép màu cầu vồng!", "Huyền thoại xuất hiện!", "Không gì làm khó được bé!"] }
  ];

  var O_VONG_QUAY = [
    { nhan: "+5 CIECAS", xu: 5, mau: "#38bdf8" },
    { nhan: "+10 CIECAS", xu: 10, mau: "#34d399" },
    { nhan: "+15 CIECAS", xu: 15, mau: "#fbbf24" },
    { nhan: "+20 CIECAS", xu: 20, mau: "#f472b6" },
    { nhan: "+8 CIECAS", xu: 8, mau: "#a78bfa" },
    { nhan: "+25 CIECAS", xu: 25, mau: "#fb923c" },
    { nhan: "+12 CIECAS", xu: 12, mau: "#2dd4bf" },
    { nhan: "RƯƠNG +30", xu: 30, mau: "#ef4444" }
  ];

  var BE = (localStorage.getItem("ll_be_hien_tai") || "lucie").toLowerCase();
  if (BE !== "lucas") BE = "lucie";

  function homNay() {
    var d = new Date();
    return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
  }

  function chenCss() {
    if (document.getElementById("ll-pet-wheel-css")) return;
    var st = document.createElement("style");
    st.id = "ll-pet-wheel-css";
    st.textContent = [
      "@keyframes llPetHop { 0%,100% { transform: translateY(0) scale(1); } 50% { transform: translateY(-6px) scale(1.04); } }",
      ".ll-pet-anim { animation: llPetHop 2.2s ease-in-out infinite; }",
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
    var def = { da_mua: ["cun_bong"], dang_chon: "cun_bong", cap: { cun_bong: 1 }, ngay_quay: "" };
    try {
      var o = JSON.parse(localStorage.getItem(k) || "null");
      if (o && Array.isArray(o.da_mua)) return Object.assign(def, o);
    } catch (e) {}
    return def;
  }

  function luuPetState(be, st) { localStorage.setItem("ll_pet_state_" + be, JSON.stringify(st)); }

  function timPet(id) {
    for (var i = 0; i < PETS.length; i++) if (PETS[i].id === id) return PETS[i];
    return PETS[0];
  }

  function phatTiengVui() {
    try {
      if (root.AmThanhChung && typeof root.AmThanhChung.thang === "function") {
        root.AmThanhChung.thang();
      }
    } catch (e) {}
  }

  function banPhaoHoa() {
    try {
      var cv = document.createElement("canvas");
      cv.style.cssText = "position:fixed;inset:0;width:100vw;height:100vh;pointer-events:none;z-index:100000;";
      cv.width = window.innerWidth; cv.height = window.innerHeight;
      document.body.appendChild(cv);
      var ctx = cv.getContext("2d");
      var colors = ["#fde047", "#f472b6", "#38bdf8", "#34d399", "#fb923c", "#c084fc"];
      var parts = [];
      for (var i = 0; i < 65; i++) {
        parts.push({
          x: cv.width * (0.2 + Math.random() * 0.6),
          y: cv.height * 0.35,
          vx: (Math.random() - 0.5) * 12,
          vy: -Math.random() * 10 - 3,
          r: 4 + Math.random() * 5,
          c: colors[i % colors.length],
          a: 1
        });
      }
      var frame = 0;
      function step() {
        frame++;
        ctx.clearRect(0, 0, cv.width, cv.height);
        parts.forEach(function (p) {
          p.x += p.vx; p.y += p.vy; p.vy += 0.32; p.a -= 0.015;
          if (p.a > 0) {
            ctx.globalAlpha = p.a;
            ctx.fillStyle = p.c;
            ctx.fillRect(p.x, p.y, p.r, p.r * 1.4);
          }
        });
        if (frame < 75) requestAnimationFrame(step);
        else if (cv.parentNode) cv.parentNode.removeChild(cv);
      }
      requestAnimationFrame(step);
    } catch (e) {}
  }

  function vePetSvg(pet, cap, size) {
    var w = size || 80;
    var ears = "";
    if (pet.loai === "rabbit") {
      ears = '<ellipse cx="44" cy="24" rx="9" ry="22" fill="' + pet.mau1 + '" stroke="' + pet.tai + '" stroke-width="3"/>' +
             '<ellipse cx="76" cy="24" rx="9" ry="22" fill="' + pet.mau1 + '" stroke="' + pet.tai + '" stroke-width="3"/>';
    } else if (pet.loai === "unicorn") {
      ears = '<polygon points="60,4 52,32 68,32" fill="#fde047" stroke="#f59e0b" stroke-width="2.5"/>' +
             '<polygon points="32,36 42,16 52,34" fill="' + pet.mau1 + '" stroke="' + pet.tai + '" stroke-width="3"/>' +
             '<polygon points="88,36 78,16 68,34" fill="' + pet.mau1 + '" stroke="' + pet.tai + '" stroke-width="3"/>';
    } else if (pet.loai === "dragon") {
      ears = '<path d="M22,68 Q4,46 16,84 Z" fill="' + pet.tai + '"/><path d="M98,68 Q116,46 104,84 Z" fill="' + pet.tai + '"/>' +
             '<polygon points="36,34 42,14 52,32" fill="#fde047"/><polygon points="84,34 78,14 68,32" fill="#fde047"/>';
    } else {
      ears = '<polygon points="28,44 38,16 54,34" fill="' + pet.tai + '"/><polygon points="92,44 82,16 66,34" fill="' + pet.tai + '"/>';
    }
    var aura = cap >= 3 ? '<circle cx="60" cy="64" r="54" fill="none" stroke="#fde047" stroke-width="3" stroke-dasharray="6 5"/>' : "";
    var crown = cap >= 2 ? '<polygon points="46,28 52,14 60,22 68,14 74,28" fill="#fde047" stroke="#b45309" stroke-width="2"/>' : "";
    return '<svg class="ll-pet-anim" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="' + w + '" height="' + w + '">' +
      aura + ears +
      '<circle cx="60" cy="66" r="36" fill="' + pet.mau1 + '" stroke="' + pet.mau2 + '" stroke-width="4"/>' +
      '<ellipse cx="60" cy="80" rx="22" ry="14" fill="#fff" fill-opacity="0.45"/>' +
      crown +
      '<circle cx="46" cy="60" r="6" fill="#1e293b"/><circle cx="74" cy="60" r="6" fill="#1e293b"/>' +
      '<circle cx="48" cy="58" r="2.2" fill="#fff"/><circle cx="76" cy="58" r="2.2" fill="#fff"/>' +
      '<ellipse cx="36" cy="70" rx="6" ry="3.5" fill="#fda4af"/><ellipse cx="84" cy="70" rx="6" ry="3.5" fill="#fda4af"/>' +
      '<path d="M52,72 Q60,80 68,72" fill="none" stroke="#1e293b" stroke-width="3.5" stroke-linecap="round"/>' +
      '</svg>';
  }

  function moVongQuayModal() {
    var old = document.getElementById("ll-modal-vong-quay");
    if (old) old.parentNode.removeChild(old);
    var st = docPetState(BE);
    var daQuay = st.ngay_quay === homNay();
    var wrap = document.createElement("div");
    wrap.id = "ll-modal-vong-quay";
    wrap.style.cssText = "position:fixed;inset:0;z-index:99998;background:rgba(15,23,42,.8);display:flex;align-items:center;justify-content:center;padding:12px;font-family:system-ui,sans-serif;";

    var segs = O_VONG_QUAY.map(function (o, i) {
      var a1 = (i * 45 - 90) * Math.PI / 180, a2 = ((i + 1) * 45 - 90) * Math.PI / 180;
      var x1 = 130 + 120 * Math.cos(a1), y1 = 130 + 120 * Math.sin(a1);
      var x2 = 130 + 120 * Math.cos(a2), y2 = 130 + 120 * Math.sin(a2);
      var mid = (i * 45 + 22.5 - 90) * Math.PI / 180;
      var tx = 130 + 76 * Math.cos(mid), ty = 130 + 76 * Math.sin(mid);
      return '<path d="M130,130 L' + x1.toFixed(1) + ',' + y1.toFixed(1) + ' A120,120 0 0,1 ' + x2.toFixed(1) + ',' + y2.toFixed(1) + ' Z" fill="' + o.mau + '" stroke="#fff" stroke-width="3"/>' +
             '<text x="' + tx.toFixed(1) + '" y="' + ty.toFixed(1) + '" text-anchor="middle" dominant-baseline="middle" fill="#fff" font-size="11" font-weight="800">' + o.nhan + '</text>';
    }).join("");

    wrap.innerHTML =
      '<div style="background:#0f172a;color:#fff;max-width:440px;width:100%;border-radius:26px;padding:20px;border:3px solid #fde047;text-align:center;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">' +
          '<h3 style="margin:0;color:#fde047;font-size:19px;">Vòng Quay May Mắn Hằng Ngày</h3>' +
          '<button id="ll-dong-vq" style="border:none;background:#ef4444;color:#fff;font-weight:800;border-radius:10px;padding:6px 12px;cursor:pointer;">Đóng</button>' +
        '</div>' +
        '<div style="display:flex;justify-content:center;gap:8px;margin-bottom:10px;">' +
          '<button id="ll-vq-lucie" style="border:2px solid ' + (BE === "lucie" ? "#fde047" : "#475569") + ';background:#ec4899;color:#fff;font-weight:800;border-radius:10px;padding:5px 12px;cursor:pointer;">Lucie (' + docXu("lucie") + ' xu)</button>' +
          '<button id="ll-vq-lucas" style="border:2px solid ' + (BE === "lucas" ? "#fde047" : "#475569") + ';background:#0284c7;color:#fff;font-weight:800;border-radius:10px;padding:5px 12px;cursor:pointer;">Lucas (' + docXu("lucas") + ' xu)</button>' +
        '</div>' +
        '<div style="position:relative;width:260px;height:260px;margin:8px auto;">' +
          '<div style="position:absolute;top:-8px;left:50%;transform:translateX(-50%);width:0;height:0;border-left:12px solid transparent;border-right:12px solid transparent;border-top:22px solid #fde047;z-index:5;"></div>' +
          '<svg id="ll-wheel-svg" viewBox="0 0 260 260" width="260" height="260" style="transition:transform 3.4s cubic-bezier(.17,.67,.12,.99);">' + segs + '<circle cx="130" cy="130" r="22" fill="#0f172a" stroke="#fde047" stroke-width="4"/></svg>' +
        '</div>' +
        '<div id="ll-vq-kq" style="min-height:24px;font-weight:800;color:#34d399;margin:8px 0;">' + (daQuay ? "Hôm nay bé đã nhận quà rồi, mai quay tiếp nhé!" : "Mỗi ngày 1 lượt quay nhận thưởng xu CIECAS!") + '</div>' +
        '<button id="ll-nut-quay" ' + (daQuay ? "disabled" : "") + ' style="width:100%;padding:12px;border:none;border-radius:14px;background:' + (daQuay ? "#475569" : "linear-gradient(135deg,#fde047,#f59e0b)") + ';color:#0f172a;font-weight:900;font-size:16px;cursor:pointer;">' + (daQuay ? "Đã quay hôm nay" : "QUAY NGAY!") + '</button>' +
      '</div>';

    wrap.addEventListener("click", function (e) { if (e.target === wrap) wrap.parentNode.removeChild(wrap); });
    document.body.appendChild(wrap);
    document.getElementById("ll-dong-vq").onclick = function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); };
    document.getElementById("ll-vq-lucie").onclick = function () { BE = "lucie"; localStorage.setItem("ll_be_hien_tai", "lucie"); capNhatPetMini(); moVongQuayModal(); };
    document.getElementById("ll-vq-lucas").onclick = function () { BE = "lucas"; localStorage.setItem("ll_be_hien_tai", "lucas"); capNhatPetMini(); moVongQuayModal(); };

    var nut = document.getElementById("ll-nut-quay");
    if (nut && !daQuay) {
      nut.onclick = function () {
        nut.disabled = true;
        var winIdx = Math.floor(Math.random() * O_VONG_QUAY.length);
        var deg = 360 * 5 + (360 - (winIdx * 45 + 22.5));
        document.getElementById("ll-wheel-svg").style.transform = "rotate(" + deg + "deg)";
        setTimeout(function () {
          var prize = O_VONG_QUAY[winIdx];
          doiXu(BE, prize.xu, "Vòng Quay May Mắn");
          st.ngay_quay = homNay();
          luuPetState(BE, st);
          phatTiengVui();
          banPhaoHoa();
          document.getElementById("ll-vq-kq").textContent = "CHÚC MỪNG! Bé nhận được +" + prize.xu + " xu CIECAS!";
          nut.textContent = "Đã nhận +" + prize.xu + " CIECAS!";
          capNhatPetMini();
        }, 3500);
      };
    }
  }

  function moTuThuCungModal() {
    var old = document.getElementById("ll-modal-pet");
    if (old) old.parentNode.removeChild(old);
    var st = docPetState(BE);
    var xu = docXu(BE);
    var capLabel = { 1: "Cấp 1 (Sơ Sinh)", 2: "Cấp 2 (Siêu Nhí)", 3: "Cấp 3 (Huyền Thoại)" };

    var cards = PETS.map(function (p) {
      var daCo = st.da_mua.indexOf(p.id) !== -1 || p.gia === 0;
      var dangChon = st.dang_chon === p.id;
      var cap = st.cap[p.id] || 1;
      var btn = dangChon
        ? (cap < 3
            ? '<button data-feed="' + p.id + '" style="width:100%;padding:7px;border:none;border-radius:10px;background:#f59e0b;color:#0f172a;font-weight:800;cursor:pointer;">Cho ăn tiến hóa (10 xu)</button>'
            : '<button disabled style="width:100%;padding:7px;border:none;border-radius:10px;background:#10b981;color:#fff;font-weight:800;">Tối đa Cấp 3!</button>')
        : daCo
          ? '<button data-pick="' + p.id + '" style="width:100%;padding:7px;border:none;border-radius:10px;background:#38bdf8;color:#0f172a;font-weight:800;cursor:pointer;">Dẫn đi chơi</button>'
          : '<button data-buy="' + p.id + '" style="width:100%;padding:7px;border:none;border-radius:10px;background:' + (xu >= p.gia ? "#ec4899" : "#475569") + ';color:#fff;font-weight:800;cursor:pointer;">Nhận nuôi ' + p.gia + ' xu</button>';

      return '<div style="background:#1e293b;border:2px solid ' + (dangChon ? "#fde047" : p.mau2) + ';border-radius:16px;padding:10px;text-align:center;">' +
        vePetSvg(p, cap, 76) +
        '<div style="font-weight:800;font-size:13px;color:#fde047;">' + p.ten + '</div>' +
        '<div style="font-size:11px;color:#cbd5e1;margin:3px 0 7px;">' + (daCo ? (capLabel[cap] || "Cấp 1") : "Chưa nhận nuôi") + '</div>' +
        btn + '</div>';
    }).join("");

    var wrap = document.createElement("div");
    wrap.id = "ll-modal-pet";
    wrap.style.cssText = "position:fixed;inset:0;z-index:99998;background:rgba(15,23,42,.82);display:flex;align-items:center;justify-content:center;padding:12px;font-family:system-ui,sans-serif;";
    wrap.innerHTML =
      '<div style="background:#0f172a;color:#fff;max-width:860px;width:100%;max-height:88vh;overflow:auto;border-radius:24px;padding:18px;border:2px solid #38bdf8;">' +
        '<div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:8px;margin-bottom:12px;">' +
          '<div><h3 style="margin:0;color:#fde047;font-size:20px;">Nhà Thú Cưng Đồng Hành (Tiến Hóa 3 Cấp)</h3>' +
          '<div style="font-size:13px;color:#34d399;font-weight:800;">Số dư của ' + (BE === "lucie" ? "Lucie" : "Lucas") + ': ' + xu + ' xu CIECAS</div></div>' +
          '<div style="display:flex;gap:8px;">' +
            '<button id="ll-pet-lucie" style="border:2px solid ' + (BE === "lucie" ? "#fde047" : "#475569") + ';background:#ec4899;color:#fff;font-weight:800;border-radius:10px;padding:6px 12px;cursor:pointer;">Lucie</button>' +
            '<button id="ll-pet-lucas" style="border:2px solid ' + (BE === "lucas" ? "#fde047" : "#475569") + ';background:#0284c7;color:#fff;font-weight:800;border-radius:10px;padding:6px 12px;cursor:pointer;">Lucas</button>' +
            '<button id="ll-dong-pet" style="border:none;background:#ef4444;color:#fff;font-weight:800;border-radius:10px;padding:6px 12px;cursor:pointer;">Đóng</button>' +
          '</div>' +
        '</div>' +
        '<div style="display:grid;grid-template-columns:repeat(auto-fill,minmax(175px,1fr));gap:10px;">' + cards + '</div>' +
      '</div>';

    wrap.addEventListener("click", function (e) {
      if (e.target === wrap) { wrap.parentNode.removeChild(wrap); return; }
      var pick = e.target.getAttribute && e.target.getAttribute("data-pick");
      var buy = e.target.getAttribute && e.target.getAttribute("data-buy");
      var feed = e.target.getAttribute && e.target.getAttribute("data-feed");
      if (pick) {
        st.dang_chon = pick; luuPetState(BE, st); capNhatPetMini(); moTuThuCungModal();
      } else if (buy) {
        var p = timPet(buy);
        if (docXu(BE) < p.gia) { alert("Bé cần thêm " + (p.gia - docXu(BE)) + " xu CIECAS nhé!"); return; }
        doiXu(BE, -p.gia, "Nhận nuôi " + p.ten);
        if (st.da_mua.indexOf(p.id) === -1) st.da_mua.push(p.id);
        st.cap[p.id] = 1; st.dang_chon = p.id; luuPetState(BE, st);
        phatTiengVui(); banPhaoHoa(); capNhatPetMini(); moTuThuCungModal();
      } else if (feed) {
        if (docXu(BE) < 10) { alert("Bé cần 10 xu CIECAS để cho thú cưng ăn tiến hóa nhé!"); return; }
        doiXu(BE, -10, "Cho thú cưng tiến hóa");
        st.cap[feed] = Math.min(3, (st.cap[feed] || 1) + 1);
        luuPetState(BE, st);
        phatTiengVui(); banPhaoHoa(); capNhatPetMini(); moTuThuCungModal();
      }
    });

    document.body.appendChild(wrap);
    document.getElementById("ll-dong-pet").onclick = function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); };
    document.getElementById("ll-pet-lucie").onclick = function () { BE = "lucie"; localStorage.setItem("ll_be_hien_tai", "lucie"); capNhatPetMini(); moTuThuCungModal(); };
    document.getElementById("ll-pet-lucas").onclick = function () { BE = "lucas"; localStorage.setItem("ll_be_hien_tai", "lucas"); capNhatPetMini(); moTuThuCungModal(); };
  }

  function capNhatPetMini() {
    // Chỉ hiện thú cưng gọn ở góc dưới phải trên Trang chủ màn hình lớn (ẩn trên màn hẹp iPhone để không che thẻ game)
    var laTrangChu = (location.pathname === "/" || /\/index\.html$/i.test(location.pathname)) && location.pathname.indexOf("/games/") === -1;
    if (!laTrangChu || window.innerWidth < 680) return;
    try { if (sessionStorage.getItem("ll_an_pet_mini") === "1") return; } catch (e) {}
    var st = docPetState(BE);
    var pet = timPet(st.dang_chon);
    var cap = st.cap[pet.id] || 1;
    var box = document.getElementById("ll-pet-companion");
    if (!box) {
      box = document.createElement("div");
      box.id = "ll-pet-companion";
      box.style.cssText = "position:fixed;right:14px;bottom:14px;z-index:9960;display:flex;align-items:center;gap:6px;background:rgba(15,23,42,.82);color:#fff;padding:4px 8px 4px 4px;border-radius:20px;border:2px solid #fde047;cursor:pointer;font:700 12px/1.2 system-ui,sans-serif;box-shadow:0 4px 12px rgba(0,0,0,.22);";
      box.onclick = function (e) {
        if (e.target && e.target.id === "ll-pet-hide") {
          e.stopPropagation();
          try { sessionStorage.setItem("ll_an_pet_mini", "1"); } catch (x) {}
          if (box.parentNode) box.parentNode.removeChild(box);
          return;
        }
        moTuThuCungModal();
      };
      document.body.appendChild(box);
    }
    var cau = pet.cau[Math.floor(Date.now() / 15000) % pet.cau.length];
    box.innerHTML = vePetSvg(pet, cap, 34) + '<div><div style="color:#fde047;">' + pet.ten + ' • Lv.' + cap + '</div><div style="font-size:10px;color:#e2e8f0;">' + cau + '</div></div>' +
      '<button id="ll-pet-hide" type="button" title="Ẩn tạm" style="border:0;background:transparent;color:#94a3b8;font-weight:800;font-size:13px;padding:2px 4px;cursor:pointer;">✕</button>';
  }

  function ganNutTrangChu() {
    var bar = document.getElementById("ll-dai-nhiem-vu");
    if (!bar || document.getElementById("ll-btn-vong-quay")) return;
    var wrap = document.createElement("span");
    wrap.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;";
    wrap.innerHTML =
      '<button id="ll-btn-vong-quay" style="border:none;background:linear-gradient(135deg,#ec4899,#f43f5e);color:#fff;font-weight:800;border-radius:12px;padding:6px 12px;cursor:pointer;">Vòng Quay May Mắn</button>' +
      '<button id="ll-btn-thu-cung" style="border:none;background:linear-gradient(135deg,#10b981,#0284c7);color:#fff;font-weight:800;border-radius:12px;padding:6px 12px;cursor:pointer;">Nhà Thú Cưng</button>' +
      '<a href="/trang-thai/" style="display:inline-block;text-decoration:none;background:#0f172a;color:#fde047;font-weight:800;border-radius:12px;padding:6px 12px;border:1px solid #334155;">Tiến Độ & Log</a>';
    bar.appendChild(wrap);
    document.getElementById("ll-btn-vong-quay").onclick = moVongQuayModal;
    document.getElementById("ll-btn-thu-cung").onclick = moTuThuCungModal;
  }

  chenCss();
  root.TheGioiThuCung = { moVongQuay: moVongQuayModal, moThuCung: moTuThuCungModal, phaoHoa: banPhaoHoa };

  function init() {
    capNhatPetMini();
    ganNutTrangChu();
    setTimeout(ganNutTrangChu, 600);
  }
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init);
  else init();
})(window);
