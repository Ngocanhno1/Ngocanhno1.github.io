// Chế độ nhẹ tối ưu hiệu năng web game cho TV LG webOS / Smart TV
(function () {
  "use strict";

  var KHOA_LUU = "cheDoTV";
  var BIEU_THUC_TV = /Web0S|webOS|SmartTV|SMART-TV|Tizen|NetCast|BRAVIA|HbbTV|AFT|CrKey|Android TV/i;

  // Đọc tham số ?tv=1 hoặc ?tv=0 từ URL
  function docThamSoURL() {
    var khop = /[?&]tv=([01])(?:&|$)/.exec(window.location.search);
    return khop ? khop[1] : null;
  }

  function docLuuTru() {
    try {
      return window.localStorage.getItem(KHOA_LUU);
    } catch (e) {
      return null;
    }
  }

  function ghiLuuTru(giaTri) {
    try {
      window.localStorage.setItem(KHOA_LUU, giaTri);
    } catch (e) {}
  }

  // 1. Xác định bật/tắt chế độ nhẹ (ưu tiên: URL > localStorage > userAgent)
  function kichHoatCheDoTV() {
    var urlVal = docThamSoURL();
    if (urlVal === "1") return true;
    if (urlVal === "0") return false;

    var luuVal = docLuuTru();
    if (luuVal === "1") return true;
    if (luuVal === "0") return false;

    return BIEU_THUC_TV.test(navigator.userAgent || "");
  }

  var cheDoTV = kichHoatCheDoTV();
  window.CHE_DO_TV = cheDoTV;

  if (cheDoTV && document.documentElement) {
    document.documentElement.classList.add("tv-nhe");
  }

  // Bóng mờ trong Canvas 2D rất tốn trên TV -> bỏ hẳn
  if (cheDoTV && window.CanvasRenderingContext2D) try {
    Object.defineProperty(CanvasRenderingContext2D.prototype, "shadowBlur", { get: function () { return 0; }, set: function () {}, configurable: true });
    Object.defineProperty(CanvasRenderingContext2D.prototype, "shadowColor", { get: function () { return "transparent"; }, set: function () {}, configurable: true });
  } catch (e) {}

  // 2. Game 3D trên TV: vẽ ít điểm ảnh, chất liệu nhẹ, tự hạ độ nét khi hình bị khựng (23/12/2026)
  function nhe3D(T) {
    // Chất liệu PBR / Phong tính ánh sáng cho TỪNG điểm ảnh, quá nặng với chip TV -> đổi sang Lambert (tính theo đỉnh)
    var BO = ["metalness", "roughness", "metalnessMap", "roughnessMap", "normalMap", "normalScale", "bumpMap", "bumpScale", "envMap", "envMapIntensity", "clearcoat", "clearcoatRoughness",
      "shininess", "specular", "flatShading", "displacementMap", "displacementScale", "displacementBias", "reflectivity", "transmission", "sheen", "aoMap", "aoMapIntensity"];
    ["MeshStandardMaterial", "MeshPhysicalMaterial", "MeshPhongMaterial", "MeshToonMaterial"].forEach(function (ten) {
      var Goc = T[ten]; if (!Goc) return;
      var Nhe = function (p) {
        p = p || {};
        if (p.giuChatLieu) { var g = Object.assign({}, p); delete g.giuChatLieu; return new Goc(g); }
        var q = {}; for (var k in p) if (BO.indexOf(k) < 0) q[k] = p[k];
        var m = new T.MeshLambertMaterial(q); m.metalness = p.metalness || 0; m.roughness = p.roughness || 1; m.normalScale = new T.Vector2(1, 1); if (!m.specular) m.specular = new T.Color(0x111111); return m;
      };
      Nhe.prototype = T.MeshLambertMaterial.prototype; try { T[ten] = Nhe; } catch (e) {}
    });
    // Khối cầu, trụ, vòng: bớt số mặt (nhìn từ ghế sofa không nhận ra)
    var GH = { SphereGeometry: [1, 18, 2, 12], CylinderGeometry: [3, 14, 4, 2], ConeGeometry: [2, 14, 3, 2], TorusGeometry: [2, 8, 3, 28], CircleGeometry: [1, 28], RingGeometry: [2, 28], CapsuleGeometry: [2, 4, 3, 12], LatheGeometry: [1, 16], TubeGeometry: [1, 24, 3, 6], IcosahedronGeometry: [1, 1], DodecahedronGeometry: [1, 0] };
    Object.keys(GH).forEach(function (ten) {
      [ten, ten.replace("Geometry", "BufferGeometry")].forEach(function (t) {
        var Goc = T[t]; if (!Goc) return; var g = GH[ten];
        var Nhe = function () { var a = [].slice.call(arguments); for (var i = 0; i < g.length; i += 2) if (a[g[i]] > g[i + 1]) a[g[i]] = g[i + 1]; return new (Function.prototype.bind.apply(Goc, [null].concat(a)))(); };
        Nhe.prototype = Goc.prototype; try { T[t] = Nhe; } catch (e) {}
      });
    });
  }
  // ---- Vẽ 3D trên TV (01/01/2027, bản 2) ----
  // Chip hình TV LG thật từng ra MÀN ĐEN dù mọi bản giả lập đều tốt. Cách làm hiện tại:
  //  a) WebGL vẽ vào khung ẩn, rồi chép sang canvas 2D thường để hiện: TV ghép lớp 2D chắc chắn hơn lớp WebGL trong khung phóng to.
  //  b) Tự soi vài điểm ảnh: đen liên tục thì đổi kiểu vẽ và mở lại. Kiểu 0 = WebGL2, 1 = WebGL1, 2 = WebGL1 độ chính xác thấp, 3 = bỏ 3D (game có bản 2D).
  // KHÔNG quay lại ép precision "mediump" cho kiểu 0/1.
  var PHIEN_BAN = "v18", KHOA_KIEU = "cheDoTV_kieu3D";
  function kieu3D() { try { var k = JSON.parse(localStorage.getItem(KHOA_KIEU) || "null"); return k && k.pb === PHIEN_BAN ? k.k : 0; } catch (e) { return 0; } }
  function nhanKieu(gl, them) {
    var n = document.getElementById("nhanKieu3D");
    if (!n) { if (!document.body) return; n = document.createElement("div"); n.id = "nhanKieu3D"; n.style.cssText = "position:fixed;left:6px;bottom:2px;z-index:2147483000;font:600 11px/1.2 sans-serif;color:#fff;opacity:.55;pointer-events:none"; document.body.appendChild(n); }
    var chip = ""; try { var x = gl && gl.getExtension("WEBGL_debug_renderer_info"); chip = x ? String(gl.getParameter(x.UNMASKED_RENDERER_WEBGL)).slice(0, 40) : ""; } catch (e) {}
    n.textContent = PHIEN_BAN + " · kiểu " + kieu3D() + " · Chrome " + ((/Chrome\/(\d+)/.exec(navigator.userAgent) || [])[1] || "?") + (chip ? " · " + chip : "") + (them ? " · " + them : "");
  }
  // lỗi lặp lại mỗi khung hình: hiện ra góc để chụp ảnh là biết
  var demLoi = {};
  if (cheDoTV) window.addEventListener("error", function (e) { var m = String(e.message || "").slice(0, 110); if (!m) return; demLoi[m] = (demLoi[m] || 0) + 1; if (demLoi[m] === 15) nhanKieu(null, "LỖI " + m + " @" + (e.lineno || "")); });

  function bocRenderer(Goc, tuyChon) {
    tuyChon = tuyChon || {};
    function TVRenderer(p) {
      var kieu = kieu3D(); p = Object.assign({}, p || {});
      if (kieu >= 3 && window.__CO_2D) nhanKieu(null, "bản 2D");
      if (kieu >= 3 && window.__CO_2D) throw new Error("TV này không vẽ được 3D, dùng bản 2D");
      if (tuyChon.chiWebGL2) kieu = 0;
      var hien = p.canvas || document.createElement("canvas"), x2 = null, an = document.createElement("canvas");
      try { x2 = hien.getContext("2d", { alpha: !!p.alpha }); } catch (e) {}
      if (!x2) an = hien;      // canvas đã có ngữ cảnh khác: vẽ thẳng như cũ
      var ts = { alpha: !!p.alpha, depth: true, stencil: false, antialias: false, premultipliedAlpha: p.premultipliedAlpha !== false, preserveDrawingBuffer: false, powerPreference: "default" }, gl = null;
      if (kieu === 0) gl = an.getContext("webgl2", ts);
      if (!gl && !tuyChon.chiWebGL2) gl = an.getContext("webgl", ts) || an.getContext("experimental-webgl", ts);
      if (!gl) throw new Error("Không mở được WebGL");
      // Ảnh dán 3D tối đa 512 điểm: bớt khoảng nửa bộ nhớ hình
      var hoi = gl.getParameter.bind(gl); gl.getParameter = function (m) { var v = hoi(m); return m === 3379 ? Math.min(512, v) : v; };
      p.canvas = an; p.context = gl; p.antialias = false; p.stencil = false; p.powerPreference = "default"; p.precision = kieu === 2 ? "mediump" : "highp";
      var r = new Goc(p);
      if (an !== hien) {
        r.domElement = hien; if (!hien.style.display) hien.style.display = "block";
        an.addEventListener("webglcontextlost", function (e) { e.preventDefault(); if (window.__baoMat3D) __baoMat3D(hien); });
        an.addEventListener("webglcontextrestored", function () { if (window.__baoCo3D) __baoCo3D(); });
      }
      var dat = r.setPixelRatio, co = r.setSize, ve = r.render, tiLe = 0.6, mot = 0, truoc = 0, tb = 33, dem = 0;
      try { tiLe = Math.max(0.4, Math.min(0.85, Number(localStorage.getItem("cheDoTV_tiLe")) || 0.6)); } catch (e) {}
      if (Math.max(window.innerWidth, window.innerHeight) > 1400) tiLe = Math.min(tiLe, 0.6);    // app TV chạy khung 1920: 0.6 là vừa
      function khop() { if (an !== hien && an.width && (hien.width !== an.width || hien.height !== an.height)) { hien.width = an.width; hien.height = an.height; } }
      r.setPixelRatio = function (v) { dat.call(r, Math.min(typeof v === "number" && v > 0 ? v : 1, tiLe)); khop(); };
      r.setSize = function (w, h, kieuDang) { co.call(r, w, h, false); khop(); if (kieuDang !== false) { hien.style.width = w + "px"; hien.style.height = h + "px"; } };
      r.setPixelRatio(1);
      if (r.shadowMap) { r.shadowMap.enabled = false; try { Object.defineProperty(r.shadowMap, "enabled", { get: function () { return false; }, set: function () {}, configurable: true }); } catch (e) {} }
      // Chép hình sang canvas hiện: một lần cho mỗi khung, sau khi game vẽ xong mọi lượt (màn chia đôi vẽ 2 lượt)
      var henChep = false, soKhung = 0, lanDen = 0, nho = null, xn = null;
      function chep() {
        henChep = false; khop();
        if (p.alpha) x2.clearRect(0, 0, hien.width, hien.height);
        x2.drawImage(an, 0, 0); soKhung++;
        if (!p.alpha && (soKhung === 20 || soKhung === 35 || soKhung === 50 || soKhung % 200 === 0)) soi();
      }
      function soi() {
        try {
          if (!nho) { nho = document.createElement("canvas"); nho.width = 16; nho.height = 9; xn = nho.getContext("2d"); }
          xn.drawImage(hien, 0, 0, 16, 9); var d = xn.getImageData(0, 0, 16, 9).data, sang = 0;
          for (var i = 0; i < d.length; i += 4) sang = Math.max(sang, d[i], d[i + 1], d[i + 2]);
          window.__tv3d.sang = sang; if (sang > 12) { lanDen = 0; return; }
          if (++lanDen < 3) return;
          var cu = kieu3D(), het = cu >= (window.__CO_2D ? 3 : 2); nhanKieu(gl, "ĐEN, mã " + gl.getError());
          if (het) return;
          localStorage.setItem(KHOA_KIEU, JSON.stringify({ pb: PHIEN_BAN, k: tuyChon.chiWebGL2 ? 3 : cu + 1 })); location.reload();
        } catch (e) { nhanKieu(gl, "soi lỗi " + String(e.message).slice(0, 60)); }
      }
      r.render = function (a, b) {
        var raMan = !(r.getRenderTarget && r.getRenderTarget());
        if (raMan) {
          var n = performance.now(), dt = n - truoc; truoc = n;
          if (dt <= 400 && dt >= 4) {
            tb += (dt - tb) * 0.06; dem++;
            // Không đổi cỡ khung vẽ giữa lúc chơi: chỉ ghi lại để lần mở sau dùng cỡ nhỏ hơn
            if (!mot && dem > 150 && tb > 50 && tiLe > 0.4) { mot = 1; try { localStorage.setItem("cheDoTV_tiLe", String(Math.max(0.4, tiLe - 0.1))); } catch (e) {} }
          }
        }
        ve.call(r, a, b);
        if (raMan && an !== hien && !henChep) { henChep = true; Promise.resolve().then(chep); }
      };
      window.__tv3d = { r: r, tiLe: function () { return tiLe; }, nhip: function () { return tb; }, kieu: kieu, gl: gl };
      nhanKieu(gl);
      return r;
    }
    TVRenderer.prototype = Goc.prototype; TVRenderer.__daBocTV = true; return TVRenderer;
  }
  // game dùng three dạng module: new (window.TV3D ? TV3D(THREE.WebGLRenderer) : THREE.WebGLRenderer)({...})
  if (cheDoTV) window.TV3D = function (Goc) { return bocRenderer(Goc, { chiWebGL2: true }); };
  function bocThreeRenderer() {
    if (!cheDoTV || !window.THREE || !window.THREE.WebGLRenderer) return;
    var T = window.THREE; if (T.WebGLRenderer.__daBocTV) return;
    nhe3D(T); T.WebGLRenderer = bocRenderer(T.WebGLRenderer);
  }

  // Sổ đo: ghi lại TV là đời nào, mỗi game chạy bao nhiêu hình/giây (khóa tvDo, tự đồng bộ như điểm số) để biết game nào còn nặng mà sửa
  var doKhung = 0, doTong = 0;
  function ghiSoDo() {
    if (!cheDoTV || doKhung < 300) return;
    try {
      var o = JSON.parse(localStorage.getItem("tvDo") || "{}"), g = (/\/games\/([^\/]+)/.exec(location.pathname) || [0, "trang-chu"])[1], ua = navigator.userAgent;
      o.trinhDuyet = (/Chrome\/(\d+)/.exec(ua) || [])[1] || "?"; o.man = screen.width + "x" + screen.height + (window.TRONG_KHUNG_TV ? " trong khung" : "");
      o.game = o.game || {}; o.game[g] = { hinhGiay: Math.round(10000 * doKhung / doTong) / 10, net: window.__tv3d ? Math.round(__tv3d.tiLe() * 100) / 100 : undefined, luc: Date.now() };
      localStorage.setItem("tvDo", JSON.stringify(o)); doKhung = doTong = 0;
    } catch (e) {}
  }
  if (cheDoTV) { setInterval(ghiSoDo, 90000); window.addEventListener("pagehide", ghiSoDo); }

  // 3. Giới hạn requestAnimationFrame tối đa 30 hình/giây + đồng bộ TV_DPR & tắt hiệu ứng nặng GPU trên toàn bộ 20 game
  function gioiHanFPS() {
    if (!cheDoTV || !window.requestAnimationFrame) return;
    window.__cheDoTvRaf = true;
    window.TV_DPR = Math.min(1, 1280 / Math.max(1280, window.innerWidth || 1280));
    if (document.head && !document.querySelector('link[href*="toi-uu-tv-muot.css"]')) {
      var lk = document.createElement("link");
      lk.rel = "stylesheet";
      lk.href = "/games/anh-chung/toi-uu-tv-muot.css?v=20270101v15";
      document.head.appendChild(lk);
    }

    var origRAF = window.requestAnimationFrame.bind(window);
    var origCancelRAF = (window.cancelAnimationFrame || function () {}).bind(window);
    var KHOANG_KHUNG = 33;
    var lanChayCuoi = -KHOANG_KHUNG;
    var demId = 1;
    var daDatLich = false;
    var hangDoi = Object.create(null);
    var dangChay = null;

    function conLenhCho() {
      for (var k in hangDoi) {
        if (hangDoi[k]) return true;
      }
      return false;
    }

    function chayKhung(thoiDiem) {
      daDatLich = false;

      if (!conLenhCho()) return;

      if (thoiDiem - lanChayCuoi < KHOANG_KHUNG) {
        daDatLich = true;
        origRAF(chayKhung);
        return;
      }

      if (thoiDiem - lanChayCuoi < 400) { doKhung++; doTong += thoiDiem - lanChayCuoi; }
      lanChayCuoi = thoiDiem;
      dangChay = hangDoi;
      hangDoi = Object.create(null);

      for (var id in dangChay) {
        var cb = dangChay[id];
        if (cb) {
          delete dangChay[id];
          cb(thoiDiem);
        }
      }
      dangChay = null;
    }

    window.requestAnimationFrame = function (callback) {
      if (typeof callback !== "function") return 0;
      var id = demId++;
      hangDoi[id] = callback;
      if (!daDatLich) {
        daDatLich = true;
        origRAF(chayKhung);
      }
      return id;
    };

    window.cancelAnimationFrame = function (id) {
      if (hangDoi[id]) delete hangDoi[id];
      if (dangChay && dangChay[id]) delete dangChay[id];
    };
  }

  // 4. Chèn CSS giảm tải GPU khi bật .tv-nhe
  function chenCSSTV() {
    if (!cheDoTV || document.getElementById("tv-nhe-style")) return;

    var style = document.createElement("style");
    style.id = "tv-nhe-style";
    style.textContent = [
      ".tv-nhe *:not(h1):not(h2):not(.ten-game) { text-shadow: none !important; }",   // tiêu đề giữ bóng chữ, bỏ đi thì chữ trắng chìm trên nền sáng
      ".tv-nhe *, .tv-nhe *::before, .tv-nhe *::after {",
      "  backdrop-filter: none !important;",
      "  -webkit-backdrop-filter: none !important;",
      "  filter: none !important;",
      "  -webkit-filter: none !important;",
      "  box-shadow: none !important;",
      "  animation-duration: 0.01s !important;",
      "  animation-iteration-count: 1 !important;",
      "}",
      // viền chọn hai lớp vàng + tím đậm: nhìn rõ từ xa trên cả nền sáng lẫn nền tối
      ".tv-nhe button:focus, .tv-nhe a:focus, .tv-nhe input:focus, .tv-nhe [role=\"button\"]:focus, .tv-nhe [tabindex]:focus, .tv-nhe [onclick]:focus {",
      "  outline: none !important; box-shadow: 0 0 0 4px #1b1140, 0 0 0 10px #ffd54a, 0 0 0 13px #1b1140 !important;",   // bóng cứng nên bo tròn theo nút, TV vẽ nhẹ
      "}",
      ".tv-nhe canvas#phaoGiay, .tv-nhe canvas.phao {",
      "  display: none !important;",
      "}"
    ].join("\n");

    (document.head || document.documentElement).appendChild(style);
  }

  // 5. Nút bật/tắt chế độ nhẹ góc trên phải, hiện khi bấm phím 0 năm lần liền
  function caiDatNutBiMat() {
    var demPhim0 = 0;
    var thoiGianCuoi = 0;
    var nut = null;

    function hienNut() {
      if (!document.body) return;
      if (!nut) {
        nut = document.createElement("button");
        nut.id = "nut-che-do-tv";
        nut.type = "button";
        nut.textContent = cheDoTV ? "Chế độ TV nhẹ: BẬT (Bấm để tắt)" : "Chế độ TV nhẹ: TẮT (Bấm để bật)";
        nut.style.cssText = [
          "position:fixed",
          "top:8px",
          "right:8px",
          "z-index:2147483647",
          "padding:6px 10px",
          "font-size:12px",
          "font-family:sans-serif",
          "color:#fff",
          "background:" + (cheDoTV ? "#2e7d32" : "#424242"),
          "border:2px solid #fff",
          "border-radius:6px",
          "cursor:pointer"
        ].join(";");

        nut.addEventListener("click", function () {
          ghiLuuTru(cheDoTV ? "0" : "1");
          // Xóa tham số ?tv= nếu có trên URL để localStorage có hiệu lực
          var searchMoi = window.location.search
            .replace(/([?&])tv=[01](&|$)/, function (m, p1, p2) {
              return p1 === "?" && p2 === "&" ? "?" : (p2 === "&" ? "&" : "");
            })
            .replace(/\?$/, "");
          if (searchMoi !== window.location.search) {
            window.location.href = window.location.pathname + searchMoi + window.location.hash;
          } else {
            window.location.reload();
          }
        });

        document.body.appendChild(nut);
      } else {
        nut.style.display = nut.style.display === "none" ? "block" : "none";
      }
      nut.focus();
    }

    window.addEventListener("keydown", function (e) {
      var laPhim0 = e.key === "0" || e.keyCode === 48 || e.keyCode === 96;
      var bayGio = Date.now();

      if (laPhim0) {
        if (bayGio - thoiGianCuoi > 2000) {
          demPhim0 = 0;
        }
        demPhim0 += 1;
        thoiGianCuoi = bayGio;

        if (demPhim0 >= 5) {
          demPhim0 = 0;
          hienNut();
        }
      } else {
        demPhim0 = 0;
      }
    }, true);
  }

  // Điều khiển từ xa, 8 Linh Vật, Vườn Trứng + 24 Thẻ, Đảo Bay + Bản Đồ 30 Ngày, Tủ Đồ & Kỷ Lục dùng chung cho mọi trang
  if (!window.__dieuKhienTV && !document.querySelector('script[src*="dieu-khien-tv.js"]')) { var dk = document.createElement("script"); dk.src = "/games/anh-chung/dieu-khien-tv.js"; dk.async = true; (document.head || document.documentElement).appendChild(dk); }
  if (!window.LinhVat && !document.querySelector('script[src*="linh-vat.js"]')) { var lvSc = document.createElement("script"); lvSc.src = "/games/anh-chung/linh-vat.js?v=20261231v2"; lvSc.defer = true; (document.head || document.documentElement).appendChild(lvSc); }
  if (!window.VuonTrung && !document.querySelector('script[src*="vuon-trung-va-the-bai.js"]')) { var vtSc = document.createElement("script"); vtSc.src = "/games/anh-chung/vuon-trung-va-the-bai.js?v=20261230v5"; vtSc.defer = true; (document.head || document.documentElement).appendChild(vtSc); }
  if (!window.VuongQuoc && !document.querySelector('script[src*="vuong-quoc-dao-bay.js"]')) { var vqSc = document.createElement("script"); vqSc.src = "/games/anh-chung/vuong-quoc-dao-bay.js?v=20261230v5"; vqSc.defer = true; (document.head || document.documentElement).appendChild(vqSc); }
  if (!window.KhungKyLuc && !document.querySelector('script[src*="khung-va-ky-luc.js"]')) { var klSc = document.createElement("script"); klSc.src = "/games/anh-chung/khung-va-ky-luc.js?v=20261230v5"; klSc.defer = true; (document.head || document.documentElement).appendChild(klSc); }

  // Khởi chạy ngay lập tức
  bocThreeRenderer();
  gioiHanFPS();
  chenCSSTV();
  caiDatNutBiMat();

  // Kiểm tra lại khi DOM sẵn sàng phòng trường hợp Three.js được nạp sau
  document.addEventListener("DOMContentLoaded", function () {
    bocThreeRenderer();
    chenCSSTV();
  });
})();
