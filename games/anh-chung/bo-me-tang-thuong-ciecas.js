/* Bố Mẹ Tặng Thưởng Thêm CIECAS Cho Lucie & Lucas (V1 — 08/12/2026)
   - Tự động gắn ngay vào khu vực "Duyệt quà / Phụ huynh" trong Cửa hàng CIECAS (và thêm nút trên Trang chủ).
   - Dùng khi hai con được cô khen, đạt học bổng, làm việc tốt ở ngoài đời.
   - Tương thích 100% Smart TV LG webOS & iPhone Safari (ES5 thuần, nút lớn dễ bấm bằng Remote & cảm ứng).
*/
(function (root) {
  if (root.BoMeTangThuongCIECAS) return;

  var STORAGE_LOG = "ll_bo_me_tang_thuong";
  var LY_DO_NHANH = [
    "Được cô giáo khen",
    "Đạt học bổng / Giải thưởng",
    "Điểm cao / Tiến bộ vượt bậc",
    "Chăm ngoan / Giúp đỡ bố mẹ",
    "Đọc sách & tự giác học bài"
  ];
  var MUC_XU = [5, 10, 20, 50, 100];

  function docSoDu(be) {
    try {
      if (root.ViSao && typeof root.ViSao.soDu === "function") return Number(root.ViSao.soDu(be)) || 0;
    } catch (e) {}
    var keys = ["viSao_" + be, "ciecas_" + be, "ll_ciecas_" + be, "xu_ciecas_" + be];
    for (var i = 0; i < keys.length; i++) {
      var v = localStorage.getItem(keys[i]);
      if (v !== null && !isNaN(Number(v))) return Number(v);
    }
    return 0;
  }

  function congXu(be, xu, lyDo) {
    var daCongViSao = false;
    try {
      if (root.ViSao && typeof root.ViSao.cong === "function") {
        root.ViSao.cong(be, xu, lyDo);
        daCongViSao = true;
      }
    } catch (e) {}
    if (!daCongViSao) {
      var keys = ["viSao_" + be, "ciecas_" + be, "ll_ciecas_" + be, "xu_ciecas_" + be];
      var updated = false;
      for (var i = 0; i < keys.length; i++) {
        var v = localStorage.getItem(keys[i]);
        if (v !== null && !isNaN(Number(v))) {
          localStorage.setItem(keys[i], String(Math.max(0, Number(v) + xu)));
          updated = true;
        }
      }
      if (!updated) {
        localStorage.setItem("ll_ciecas_" + be, String(Math.max(0, docSoDu(be) + xu)));
      }
    }
  }

  function docLichSu() {
    try {
      var arr = JSON.parse(localStorage.getItem(STORAGE_LOG) || "[]");
      return Array.isArray(arr) ? arr : [];
    } catch (e) { return []; }
  }

  function luuLichSu(muc) {
    var arr = docLichSu();
    arr.unshift(muc);
    if (arr.length > 50) arr = arr.slice(0, 50);
    try { localStorage.setItem(STORAGE_LOG, JSON.stringify(arr)); } catch (e) {}
  }

  function phatNhacThuong() {
    try {
      var AC = root.AudioContext || root.webkitAudioContext;
      if (!AC) return;
      var c = new AC();
      [523.25, 659.25, 783.99, 1046.5].forEach(function (freq, idx) {
        var o = c.createOscillator(), g = c.createGain();
        o.type = "triangle";
        o.frequency.value = freq;
        g.gain.setValueAtTime(0.12, c.currentTime + idx * 0.08);
        g.gain.exponentialRampToValueAtTime(0.001, c.currentTime + idx * 0.08 + 0.25);
        o.connect(g);
        g.connect(c.destination);
        o.start(c.currentTime + idx * 0.08);
        o.stop(c.currentTime + idx * 0.08 + 0.28);
      });
    } catch (e) {}
  }

  function dinhDangGio() {
    var d = new Date();
    var p = function (n) { return (n < 10 ? "0" : "") + n; };
    return p(d.getHours()) + ":" + p(d.getMinutes()) + " " + p(d.getDate()) + "/" + p(d.getMonth() + 1) + "/" + d.getFullYear();
  }

  function svgHopQua() {
    return '<svg width="26" height="26" viewBox="0 0 24 24" fill="none" style="vertical-align:middle;flex-shrink:0;">' +
      '<rect x="3" y="9" width="18" height="12" rx="2" fill="#f59e0b" stroke="#fde047" stroke-width="1.5"/>' +
      '<rect x="2" y="6" width="20" height="4" rx="1.5" fill="#ea580c" stroke="#fde047" stroke-width="1.2"/>' +
      '<path d="M12 6v15M12 6c-1.5-2.5-4.5-2.5-4.5-.5S10 7.5 12 6zm0 0c1.5-2.5 4.5-2.5 4.5-.5S14 7.5 12 6z" stroke="#fef08a" stroke-width="1.6" stroke-linecap="round"/></svg>';
  }

  function taoFormThuong(container, onDone) {
    var nguoiNhan = "lucie";
    var soXu = 10;

    function render() {
      var ls = docLichSu().slice(0, 8);
      var sLucie = docSoDu("lucie");
      var sLucas = docSoDu("lucas");

      var html = '' +
        '<div class="ll-bm-card" style="background:linear-gradient(145deg,#1e1b4b,#312e81);color:#f8fafc;border:2px solid #fbbf24;border-radius:18px;padding:16px;font-family:system-ui,-apple-system,sans-serif;box-shadow:0 10px 28px rgba(15,23,42,.35);">' +
          '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;margin-bottom:12px;">' +
            '<div style="display:flex;align-items:center;gap:10px;">' + svgHopQua() +
              '<div>' +
                '<div style="font-size:17px;font-weight:800;color:#fde047;">Bố Mẹ Tặng Thưởng Thêm CIECAS</div>' +
                '<div style="font-size:12px;color:#cbd5e1;">Thưởng nóng khi con được khen, đạt học bổng, làm việc tốt</div>' +
              '</div>' +
            '</div>' +
            '<div style="font-size:13px;font-weight:700;background:rgba(15,23,42,.55);padding:6px 12px;border-radius:12px;border:1px solid #475569;">' +
              'Lucie: <span style="color:#f472b6;">' + sLucie + '</span> · Lucas: <span style="color:#38bdf8;">' + sLucas + '</span> CIECAS' +
            '</div>' +
          '</div>' +

          '<div style="margin-bottom:10px;">' +
            '<div style="font-size:12px;font-weight:700;color:#e2e8f0;margin-bottom:6px;">1. Chọn người nhận thưởng:</div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
              nutChonBe("lucie", "Lucie (Lớp 3)") +
              nutChonBe("lucas", "Lucas (Lớp 1)") +
              nutChonBe("both", "Cả hai chị em") +
            '</div>' +
          '</div>' +

          '<div style="margin-bottom:10px;">' +
            '<div style="font-size:12px;font-weight:700;color:#e2e8f0;margin-bottom:6px;">2. Số xu CIECAS thưởng thêm:</div>' +
            '<div style="display:flex;gap:8px;flex-wrap:wrap;align-items:center;">';

      for (var i = 0; i < MUC_XU.length; i++) {
        var m = MUC_XU[i];
        var act = (soXu === m);
        html += '<button type="button" class="ll-bm-xu" data-xu="' + m + '" style="border:2px solid ' + (act ? '#fde047' : '#475569') + ';background:' + (act ? '#f59e0b' : '#1e293b') + ';color:' + (act ? '#0f172a' : '#f8fafc') + ';font-weight:800;font-size:14px;padding:8px 14px;border-radius:12px;cursor:pointer;">+' + m + '</button>';
      }
      html += '<input type="number" id="ll-bm-xu-nhap" min="1" max="9999" value="' + soXu + '" style="width:86px;padding:8px 10px;border-radius:12px;border:2px solid #64748b;background:#0f172a;color:#fde047;font-weight:800;font-size:14px;text-align:center;" />' +
            '</div>' +
          '</div>' +

          '<div style="margin-bottom:12px;">' +
            '<div style="font-size:12px;font-weight:700;color:#e2e8f0;margin-bottom:6px;">3. Lý do khen thưởng:</div>' +
            '<div style="display:flex;gap:6px;flex-wrap:wrap;margin-bottom:8px;">';
      for (var j = 0; j < LY_DO_NHANH.length; j++) {
        html += '<button type="button" class="ll-bm-ld" data-ld="' + LY_DO_NHANH[j] + '" style="border:1px solid #64748b;background:#1e293b;color:#e2e8f0;font-size:12px;font-weight:600;padding:5px 10px;border-radius:10px;cursor:pointer;">' + LY_DO_NHANH[j] + '</button>';
      }
      html += '</div>' +
            '<input type="text" id="ll-bm-lydo-nhap" placeholder="Nhập lý do (VD: Đạt học bổng kỳ 1)..." value="Được cô giáo khen" style="width:100%;box-sizing:border-box;padding:10px 12px;border-radius:12px;border:2px solid #64748b;background:#0f172a;color:#fff;font-size:14px;" />' +
          '</div>' +

          '<div style="display:flex;align-items:center;justify-content:space-between;gap:10px;flex-wrap:wrap;">' +
            '<button type="button" id="ll-bm-gui" style="border:none;background:linear-gradient(135deg,#22c55e,#16a34a);color:#fff;font-weight:800;font-size:15px;padding:11px 22px;border-radius:14px;cursor:pointer;box-shadow:0 6px 16px rgba(22,163,74,.4);">Tặng Thưởng Ngay</button>' +
            '<span id="ll-bm-thongbao" style="font-size:13px;font-weight:700;color:#86efac;"></span>' +
          '</div>';

      if (ls.length > 0) {
        html += '<div style="margin-top:14px;padding-top:12px;border-top:1px solid rgba(255,255,255,.15);">' +
          '<div style="font-size:12px;font-weight:800;color:#fde047;margin-bottom:6px;">Lịch sử bố mẹ tặng thưởng gần đây:</div>' +
          '<div style="display:flex;flex-direction:column;gap:4px;max-height:145px;overflow:auto;font-size:12px;color:#cbd5e1;">';
        for (var k = 0; k < ls.length; k++) {
          var r = ls[k];
          html += '<div style="background:rgba(15,23,42,.45);padding:5px 10px;border-radius:8px;">' +
            '<b style="color:#fbbf24;">' + r.nhan + '</b> <b style="color:#4ade80;">+' + r.xu + ' CIECAS</b> — ' + r.lyDo +
            ' <span style="color:#94a3b8;font-size:11px;">(' + r.luc + ')</span></div>';
        }
        html += '</div></div>';
      }
      html += '</div>';

      container.innerHTML = html;

      var beBtns = container.querySelectorAll(".ll-bm-be");
      for (var b = 0; b < beBtns.length; b++) {
        beBtns[b].onclick = function () {
          nguoiNhan = this.getAttribute("data-be");
          render();
        };
      }
      var xuBtns = container.querySelectorAll(".ll-bm-xu");
      for (var x = 0; x < xuBtns.length; x++) {
        xuBtns[x].onclick = function () {
          soXu = parseInt(this.getAttribute("data-xu"), 10) || 10;
          render();
        };
      }
      var inpXu = container.querySelector("#ll-bm-xu-nhap");
      if (inpXu) {
        inpXu.onchange = function () {
          var v = parseInt(this.value, 10);
          if (v > 0) soXu = v;
        };
      }
      var ldBtns = container.querySelectorAll(".ll-bm-ld");
      var inpLd = container.querySelector("#ll-bm-lydo-nhap");
      for (var l = 0; l < ldBtns.length; l++) {
        ldBtns[l].onclick = function () {
          if (inpLd) inpLd.value = this.getAttribute("data-ld");
        };
      }
      var btnGui = container.querySelector("#ll-bm-gui");
      if (btnGui) {
        btnGui.onclick = function () {
          var xuVal = parseInt(inpXu ? inpXu.value : soXu, 10) || 0;
          if (xuVal <= 0) return;
          var lyDo = (inpLd && inpLd.value.trim()) ? inpLd.value.trim() : "Bố mẹ thưởng thêm";
          var msgLyDo = "Bố mẹ thưởng: " + lyDo;
          var luc = dinhDangGio();

          if (nguoiNhan === "both") {
            congXu("lucie", xuVal, msgLyDo);
            congXu("lucas", xuVal, msgLyDo);
            luuLichSu({ nhan: "Lucie & Lucas", xu: xuVal, lyDo: lyDo, luc: luc });
          } else {
            congXu(nguoiNhan, xuVal, msgLyDo);
            luuLichSu({ nhan: nguoiNhan === "lucas" ? "Lucas" : "Lucie", xu: xuVal, lyDo: lyDo, luc: luc });
          }

          phatNhacThuong();
          try { root.dispatchEvent(new CustomEvent("ll-ciecas-updated", { detail: { be: nguoiNhan, xu: xuVal } })); } catch (e) {}
          render();
          var tb = container.querySelector("#ll-bm-thongbao");
          if (tb) tb.textContent = "Đã cộng +" + xuVal + " CIECAS thành công!";
          if (typeof onDone === "function") onDone();
        };
      }
    }

    function nutChonBe(id, label) {
      var act = (nguoiNhan === id);
      return '<button type="button" class="ll-bm-be" data-be="' + id + '" style="border:2px solid ' + (act ? '#fde047' : '#475569') + ';background:' + (act ? '#ec4899' : '#1e293b') + ';color:#fff;font-weight:800;font-size:13px;padding:8px 14px;border-radius:12px;cursor:pointer;">' + label + '</button>';
    }

    render();
  }

  function moModalThuong() {
    var old = document.getElementById("ll-bm-modal");
    if (old && old.parentNode) old.parentNode.removeChild(old);
    var wrap = document.createElement("div");
    wrap.id = "ll-bm-modal";
    wrap.style.cssText = "position:fixed;inset:0;z-index:99998;background:rgba(15,23,42,.8);display:flex;align-items:center;justify-content:center;padding:14px;overflow:auto;";
    var box = document.createElement("div");
    box.style.cssText = "max-width:600px;width:100%;position:relative;";
    var closeBtn = document.createElement("button");
    closeBtn.type = "button";
    closeBtn.textContent = "Đóng";
    closeBtn.style.cssText = "position:absolute;top:12px;right:12px;z-index:2;border:none;background:#ef4444;color:#fff;font-weight:800;font-size:12px;padding:6px 12px;border-radius:10px;cursor:pointer;";
    closeBtn.onclick = function () { if (wrap.parentNode) wrap.parentNode.removeChild(wrap); };
    var inner = document.createElement("div");
    box.appendChild(closeBtn);
    box.appendChild(inner);
    wrap.appendChild(box);
    wrap.addEventListener("click", function (e) { if (e.target === wrap && wrap.parentNode) wrap.parentNode.removeChild(wrap); });
    document.body.appendChild(wrap);
    taoFormThuong(inner);
  }

  function ganVaoDuyetQua() {
    var laTrangQua = /(ciecas|cua-hang|duyet-qua|doi-qua|vi-sao|quan-ly)/i.test(location.href);
    if (laTrangQua && !document.getElementById("ll-bm-duyet-qua-slot")) {
      // Tim khu vuc Duyet qua / Phu huynh neu dang hien thi tren trang
      var candidates = document.querySelectorAll("section, div, main");
      var target = null;
      for (var i = 0; i < candidates.length; i++) {
        var el = candidates[i];
        if (!el.offsetParent) continue;
        var txt = (el.innerText || "").trim();
        if (txt.length > 20 && txt.length < 3000 && /duyệt quà|phê duyệt|yêu cầu đổi quà|phụ huynh/i.test(txt)) {
          target = el;
        }
      }
      if (!target) target = document.querySelector("main") || document.body;
      if (target) {
        var slot = document.createElement("div");
        slot.id = "ll-bm-duyet-qua-slot";
        slot.style.cssText = "max-width:720px;margin:16px auto;";
        target.appendChild(slot);
        taoFormThuong(slot);
      }
    }

    // Gan them nut "Bố mẹ thưởng xu" tren thanh Trang chu (ben canh Phong 54 Cup)
    var dai = document.getElementById("ll-dai-nhiem-vu");
    if (dai && !document.getElementById("ll-btn-bo-me-thuong")) {
      var btn = document.createElement("button");
      btn.id = "ll-btn-bo-me-thuong";
      btn.type = "button";
      btn.textContent = "Bố mẹ thưởng xu";
      btn.style.cssText = "border:none;background:linear-gradient(135deg,#ec4899,#8b5cf6);color:#fff;font-weight:800;border-radius:12px;padding:6px 12px;cursor:pointer;";
      btn.onclick = moModalThuong;
      var cupBtn = document.getElementById("ll-btn-phong-cup");
      if (cupBtn && cupBtn.parentNode) cupBtn.parentNode.appendChild(btn);
      else dai.appendChild(btn);
    }
  }

  root.BoMeTangThuongCIECAS = { mo: moModalThuong, ganVaoDuyetQua: ganVaoDuyetQua };

  function khoiChay() {
    ganVaoDuyetQua();
    var mo = new MutationObserver(function () { ganVaoDuyetQua(); });
    if (document.body) mo.observe(document.body, { childList: true, subtree: true });
    setTimeout(ganVaoDuyetQua, 800);
    setTimeout(ganVaoDuyetQua, 2200);
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", khoiChay);
  else khoiChay();
})(window);
