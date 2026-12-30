/* ĐỒ HỌA 2.5D CAO CẤP & HIỆU ỨNG CHIẾN ĐẤU — TỐI ƯU TUYỆT ĐỐI CHO SMART TV LG (Chrome 68)
   - Chỉ dùng cú pháp ES5/ES2019 chuẩn (tương thích 100% trình duyệt webOS 5 / Chrome 68).
   - Không dùng ctx.shadowBlur (thay bằng quầng sáng pre-baked vẽ 1 lần -> nhẹ gấp 20 lần).
   - Hỗ trợ tranh vẽ tay 2.5D (Nano Banana) + đồ họa vector đa khớp cel-shading dự phòng không bao giờ vỡ/trống.
   - Có Hitstop, rung camera lò xo giảm chấn, bóng ma lao đòn, đường chém ánh sáng, thiên thạch lửa, sấm sét đa nhánh,
     và flash trắng đúng đường viền quái (offscreen source-atop).
*/
(function (root) {
  if (root.DoHoa) return;

  var TV = !!root.CHE_DO_TV;
  var ANH = {};
  var HAO = {};
  var TINT_CV = null, TINT_CTX = null;

  function laTV() { return !!(root.CHE_DO_TV || TV); }

  function taiAnh(ma, url, onLoad) {
    if (!ma || !url) return null;
    if (ANH[ma]) {
      if (onLoad && ANH[ma].complete && ANH[ma].naturalWidth > 0) {
        try { onLoad(ANH[ma]); } catch (e) {}
      } else if (onLoad) {
        ANH[ma].addEventListener("load", function () { try { onLoad(ANH[ma]); } catch (e) {} });
      }
      return ANH[ma];
    }
    var im = new Image();
    im.decoding = "async";
    if (onLoad) im.addEventListener("load", function () { try { onLoad(im); } catch (e) {} });
    im.src = url;
    ANH[ma] = im;
    return im;
  }

  function layMat(be, fallbackImg) {
    var id = be === "lucas" ? "lucas" : "lucie";
    var k = "mat3d_" + id;
    if (!ANH[k]) taiAnh(k, "/img/" + id + "-3d.jpg");
    return sanSang(k) || (fallbackImg && fallbackImg.complete && fallbackImg.naturalWidth > 0 ? fallbackImg : null);
  }

  function sanSang(ma) {
    var im = ANH[ma];
    return (im && im.complete && im.naturalWidth > 0) ? im : null;
  }

  // Quầng sáng pre-baked 128x128 (thay thế hoàn toàn shadowBlur trên TV LG)
  function layQuang(mauRgb, alpha) {
    var k = mauRgb + "_" + alpha;
    if (HAO[k]) return HAO[k];
    var c = document.createElement("canvas");
    c.width = 128; c.height = 128;
    var x = c.getContext("2d");
    var g = x.createRadialGradient(64, 64, 4, 64, 64, 64);
    g.addColorStop(0, "rgba(" + mauRgb + "," + alpha + ")");
    g.addColorStop(0.42, "rgba(" + mauRgb + "," + (alpha * 0.45) + ")");
    g.addColorStop(1, "rgba(" + mauRgb + ",0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
    HAO[k] = c;
    return c;
  }

  function veQuang(ctx, x, y, r, mauRgb, alpha) {
    var q = layQuang(mauRgb || "255,220,100", alpha == null ? 0.65 : alpha);
    ctx.drawImage(q, x - r, y - r, r * 2, r * 2);
  }

  // Vẽ ảnh phủ kín khung hình (cover) + tùy chọn phủ màu khí quyển & viền tối điện ảnh
  function veAnhCover(ctx, im, W, H, phuMau, phuAlpha, vienToi) {
    if (!im || !im.complete || !im.naturalWidth) return false;
    var iw = im.naturalWidth, ih = im.naturalHeight;
    var sc = Math.max(W / iw, H / ih);
    var dw = iw * sc, dh = ih * sc;
    var dx = (W - dw) * 0.5, dy = (H - dh) * 0.5;
    ctx.drawImage(im, dx, dy, dw, dh);
    if (phuMau && phuAlpha > 0) {
      ctx.save();
      ctx.globalAlpha = phuAlpha;
      ctx.fillStyle = phuMau;
      ctx.fillRect(0, 0, W, H);
      ctx.restore();
    }
    if (vienToi) {
      var vg = ctx.createRadialGradient(W * 0.5, H * 0.48, Math.min(W, H) * 0.34, W * 0.5, H * 0.5, Math.max(W, H) * 0.72);
      vg.addColorStop(0, "rgba(0,0,0,0)");
      vg.addColorStop(1, "rgba(8,10,24," + vienToi + ")");
      ctx.fillStyle = vg;
      ctx.fillRect(0, 0, W, H);
    }
    return true;
  }

  // Flash trắng đúng đường viền ảnh sprite (offscreen tint cache, siêu nhẹ trên TV)
  function veAnhFlashTrang(ctx, im, x, y, w, h, alpha) {
    if (!im || !im.complete || !im.naturalWidth || alpha <= 0.01) return;
    if (!TINT_CV) {
      TINT_CV = document.createElement("canvas");
      TINT_CV.width = 256; TINT_CV.height = 256;
      TINT_CTX = TINT_CV.getContext("2d");
    }
    TINT_CTX.clearRect(0, 0, 256, 256);
    TINT_CTX.globalCompositeOperation = "source-over";
    TINT_CTX.drawImage(im, 0, 0, 256, 256);
    TINT_CTX.globalCompositeOperation = "source-atop";
    TINT_CTX.fillStyle = "#ffffff";
    TINT_CTX.fillRect(0, 0, 256, 256);
    TINT_CTX.globalCompositeOperation = "source-over";
    ctx.save();
    ctx.globalAlpha = Math.min(0.88, alpha);
    ctx.drawImage(TINT_CV, x, y, w, h);
    ctx.restore();
  }

  // Vẽ mặt thật tròn sắc nét kèm ánh sáng gương nhẹ (luôn dùng img/lucie.webp & img/lucas.webp)
  function veMatThat(ctx, im, cx, cy, r, vienMau) {
    ctx.save();
    ctx.beginPath();
    ctx.arc(cx, cy, r, 0, Math.PI * 2);
    ctx.clip();
    if (im && im.complete && im.naturalWidth) {
      var s = Math.min(im.naturalWidth, im.naturalHeight);
      ctx.drawImage(im, (im.naturalWidth - s) * 0.5, (im.naturalHeight - s) * 0.25, s, s, cx - r, cy - r, r * 2, r * 2);
    } else {
      ctx.fillStyle = "#fde68a";
      ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    }
    // Ánh phản quang mềm ở góc trên trái tạo khối 2.5D
    var gl = ctx.createRadialGradient(cx - r * 0.32, cy - r * 0.35, r * 0.05, cx, cy, r);
    gl.addColorStop(0, "rgba(255,255,255,0.28)");
    gl.addColorStop(0.5, "rgba(255,255,255,0)");
    gl.addColorStop(1, "rgba(20,10,40,0.18)");
    ctx.fillStyle = gl;
    ctx.fillRect(cx - r, cy - r, r * 2, r * 2);
    ctx.restore();

    if (vienMau) {
      ctx.strokeStyle = vienMau;
      ctx.lineWidth = Math.max(2.5, r * 0.09);
      ctx.beginPath();
      ctx.arc(cx, cy, r, 0, Math.PI * 2);
      ctx.stroke();
    }
  }

  // Vẽ Hiệp sĩ Lucie / Lucas 2.5D vẽ tay sắc sảo + hoạt họa lao đòn / tụ lực / trúng đòn
  // opts: { be, x, y, co, t, matImg, phase, attackT, giut, chiMang, mauDon }
  function veHiepSi(ctx, opts) {
    var be = opts.be || "lucie";
    var laChi = be === "lucie";
    var x = opts.x, y = opts.y, co = opts.co || 180;
    var t = opts.t || 0;
    var giut = opts.giut || 0;
    var phase = opts.phase || "idle"; // idle | charge | lunge | hurt | win
    var atkT = opts.attackT || 0;     // 0..1

    var tho = Math.sin(t * 3.8 + (laChi ? 0 : 1.1));
    var sx = 1 - tho * 0.025, sy = 1 + tho * 0.03;
    var dx = 0, dy = 0, rot = 0;

    if (phase === "charge") {
      // Lấy đà co người tụ phép
      var p = Math.min(1, atkT);
      dx = -co * 0.12 * p;
      dy = co * 0.04 * p;
      rot = -0.14 * p;
      sx = 1 + 0.08 * p;
      sy = 1 - 0.09 * p;
    } else if (phase === "lunge") {
      // Lao tới vung kiếm cực mượt
      var lp = Math.sin(Math.min(1, atkT) * Math.PI);
      dx = co * 0.36 * lp;
      dy = -co * 0.14 * lp;
      rot = 0.2 * lp;
      sx = 1 + 0.09 * lp;
      sy = 1 - 0.06 * lp;
    } else if (phase === "win") {
      dy = -Math.abs(Math.sin(t * 7)) * co * 0.16;
      rot = Math.sin(t * 7) * 0.06;
    }
    if (giut > 0) {
      dx -= giut * 24;
      rot -= giut * 0.22;
    }

    var spKey = laChi ? "hiepSi_lucie" : "hiepSi_lucas";
    var sp = sanSang(spKey);

    ctx.save();
    // Bóng chân mặt đất co giãn theo độ cao nhảy
    var bongSc = Math.max(0.55, 1 + dy / (co * 0.9));
    ctx.fillStyle = "rgba(10,12,28,0.38)";
    ctx.beginPath();
    ctx.ellipse(x + dx * 0.6, y + co * 0.56, co * 0.42 * bongSc, co * 0.12 * bongSc, 0, 0, Math.PI * 2);
    ctx.fill();

    // Hào quang tụ lực dưới chân khi lấy đà / siêu chí mạng
    if (phase === "charge" || phase === "lunge" || opts.chiMang) {
      var rgb = laChi ? "255,130,210" : "80,195,255";
      if (opts.mauDon === "#facc15") rgb = "255,220,70";
      else if (opts.mauDon === "#fb923c") rgb = "255,135,50";
      veQuang(ctx, x + dx, y + dy, co * (phase === "charge" ? 0.78 : 0.68), rgb, phase === "charge" ? 0.68 : 0.48);
    }

    // Bóng ma chuyển động (afterimage) khi lao đòn
    if (phase === "lunge" && sp && !laTV()) {
      for (var g = 2; g >= 1; g--) {
        ctx.save();
        ctx.globalAlpha = 0.22 / g;
        ctx.translate(x + dx - g * co * 0.11, y + dy + g * 4);
        ctx.rotate(rot * 0.8);
        var sGhost = co * 1.48;
        ctx.drawImage(sp, -sGhost * 0.5, -sGhost * 0.52, sGhost, sGhost);
        ctx.restore();
      }
    }

    ctx.translate(x + dx, y + dy);
    ctx.rotate(rot);
    ctx.scale(sx, sy);

    if (sp) {
      // Vẽ nhân vật 3D Pixar nguyên khối (tạo hình 3D khuôn mặt thật của bé, KHÔNG ghép ảnh tròn rời!)
      var size = co * 1.56;
      var ox = -size * 0.5;
      var oy = -size * 0.56;
      ctx.drawImage(sp, ox, oy, size, size);
      // Lóe sáng mũi kiếm pha lê khi tụ lực hoặc ra đòn
      if (phase === "charge" || phase === "lunge") {
        veQuang(ctx, ox + size * 0.86, oy + size * 0.14, size * 0.21, laChi ? "255,235,140" : "120,225,255", 0.85);
      }
      if (giut > 0.2) veAnhFlashTrang(ctx, sp, ox, oy, size, size, giut * 0.7);
    } else {
      // Dự phòng vẽ tay đa khớp cel-shading sắc sảo (không bao giờ rơi về hình thang thô)
      veHiepSiVector(ctx, laChi, co, t, layMat(be, opts.matImg), phase, atkT);
    }

    ctx.restore();
  }

  function veHiepSiVector(ctx, laChi, co, t, matImg, phase, atkT) {
    var ink = "#24153b";
    var cMain = laChi ? "#ec4899" : "#2563eb";
    var cDark = laChi ? "#9d174d" : "#1e3a8a";
    var cLight = laChi ? "#f9a8d4" : "#93c5fd";
    var gold = "#facc15";
    var goldDark = "#b45309";
    var wave = Math.sin(t * 6.5) * co * 0.05;

    // 1. Áo choàng bay mềm theo sóng sin
    ctx.fillStyle = cDark;
    ctx.strokeStyle = ink;
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(-co * 0.14, -co * 0.05);
    ctx.quadraticCurveTo(-co * 0.52, co * 0.12 + wave, -co * 0.62, co * 0.36 - wave);
    ctx.quadraticCurveTo(-co * 0.34, co * 0.44 + wave * 0.5, -co * 0.08, co * 0.36);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // 2. Đôi giày giáp hiệp sĩ
    var buoc = phase === "lunge" ? co * 0.08 : 0;
    ctx.fillStyle = cDark;
    ctx.beginPath();
    ctx.ellipse(-co * 0.15 - buoc * 0.5, co * 0.48, co * 0.12, co * 0.075, -0.1, 0, Math.PI * 2);
    ctx.ellipse(co * 0.16 + buoc, co * 0.48, co * 0.13, co * 0.075, 0.1, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();

    // 3. Thân giáp có mảng sáng cel-shading + thắt lưng vàng
    var gr = ctx.createLinearGradient(-co * 0.25, -co * 0.05, co * 0.25, co * 0.42);
    gr.addColorStop(0, cLight);
    gr.addColorStop(0.35, cMain);
    gr.addColorStop(1, cDark);
    ctx.fillStyle = gr;
    ctx.beginPath();
    ctx.moveTo(-co * 0.2, -co * 0.04);
    ctx.lineTo(co * 0.2, -co * 0.04);
    ctx.quadraticCurveTo(co * 0.32, co * 0.25, co * 0.28, co * 0.42);
    ctx.lineTo(-co * 0.28, co * 0.42);
    ctx.quadraticCurveTo(-co * 0.32, co * 0.25, -co * 0.2, -co * 0.04);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();

    // Thắt lưng ngôi sao vàng
    ctx.fillStyle = gold;
    ctx.fillRect(-co * 0.23, co * 0.16, co * 0.46, co * 0.075);
    ctx.strokeRect(-co * 0.23, co * 0.16, co * 0.46, co * 0.075);

    // 4. Tay cầm kiếm vung theo góc thật
    var swordAng = -0.45 + Math.sin(t * 4) * 0.08;
    if (phase === "charge") swordAng = -1.35 - atkT * 0.35;
    else if (phase === "lunge") swordAng = -1.2 + Math.min(1, atkT * 1.4) * 2.1;
    ctx.save();
    ctx.translate(co * 0.22, co * 0.04);
    ctx.rotate(swordAng);
    // Lưỡi kiếm ánh sao
    ctx.fillStyle = laChi ? "#fef08a" : "#7dd3fc";
    ctx.strokeStyle = ink;
    ctx.lineWidth = 2.6;
    ctx.beginPath();
    ctx.moveTo(0, -co * 0.06);
    ctx.lineTo(co * 0.48, -co * 0.04);
    ctx.lineTo(co * 0.58, 0);
    ctx.lineTo(co * 0.48, co * 0.04);
    ctx.lineTo(0, co * 0.06);
    ctx.closePath();
    ctx.fill();
    ctx.stroke();
    // Chuôi kiếm vàng
    ctx.fillStyle = gold;
    ctx.fillRect(-co * 0.06, -co * 0.13, co * 0.09, co * 0.26);
    ctx.strokeRect(-co * 0.06, -co * 0.13, co * 0.09, co * 0.26);
    ctx.restore();

    // 5. Vòng cổ vàng chạm khắc + Mặt thật của bé
    var hr = co * 0.27;
    var hy = -co * 0.26;
    ctx.fillStyle = gold;
    ctx.beginPath();
    ctx.arc(0, hy, hr + 7, 0, Math.PI * 2);
    ctx.fill();
    ctx.strokeStyle = goldDark;
    ctx.lineWidth = 3;
    ctx.stroke();
    veMatThat(ctx, matImg, 0, hy, hr, "#fff7d6");
  }

  // Vẽ 12 Boss vẽ tay 2.5D có chuyển động thở, cánh/tay/mắt biểu cảm, lóe trắng đúng viền khi trúng đòn
  // opts: { ma, x, y, co, t, cap, giut, flash, anMung, chargeT, mauDon }
  function veBossCaoCap(ctx, opts) {
    var ma = opts.ma || "1f98d";
    var x = opts.x, y = opts.y, co = opts.co || 220;
    var t = opts.t || 0;
    var cap = opts.cap || 0;
    var giut = opts.giut || 0;
    var flash = opts.flash || 0;
    var chargeT = opts.chargeT || 0;

    var tho = Math.sin(t * 3.2) * 0.04;
    var dx = 0, dy = 0, rot = 0;
    if (giut > 0) {
      dx = Math.sin(giut * 48) * 18;
      dy = -giut * 16;
      rot = 0.15 * giut;
    } else if (chargeT > 0) {
      dx = Math.sin(t * 40) * 5 * chargeT;
      dy = -chargeT * 10;
    }

    ctx.save();
    ctx.translate(x + dx, y + dy);

    // Bóng đổ tiếp đất
    ctx.fillStyle = "rgba(8,10,24,0.44)";
    ctx.beginPath();
    ctx.ellipse(0, co * 0.48, co * 0.48, co * 0.13, 0, 0, Math.PI * 2);
    ctx.fill();

    // Quầng hào quang cấp Boss (Đồng / Bạc / Vàng)
    var rgb = cap === 0 ? "251,146,60" : (cap === 1 ? "56,189,248" : "250,204,21");
    veQuang(ctx, 0, 0, co * (0.72 + Math.sin(t * 4) * 0.04), rgb, 0.55);

    // Vòng phép xoay cổ ngữ dưới lưng Boss
    if (cap >= 1 || chargeT > 0) {
      ctx.save();
      ctx.rotate(t * (chargeT > 0 ? 2.4 : (cap >= 2 ? 1.1 : 0.6)));
      ctx.strokeStyle = chargeT > 0 ? "rgba(255,95,95,0.75)" : ("rgba(" + rgb + ",0.55)");
      ctx.lineWidth = 4;
      ctx.setLineDash([18, 12]);
      ctx.beginPath();
      ctx.arc(0, 0, co * 0.54, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    ctx.rotate(rot);
    var scx = (1 - tho * 0.6) * (1 + chargeT * 0.08);
    var scy = (1 + tho) * (1 - chargeT * 0.06);
    ctx.scale(scx, scy);

    var sp = sanSang("boss_" + ma);
    if (sp) {
      var sz = co * 1.18;
      ctx.drawImage(sp, -sz * 0.5, -sz * 0.52, sz, sz);
      if (flash > 0.05) veAnhFlashTrang(ctx, sp, -sz * 0.5, -sz * 0.52, sz, sz, flash);
    } else {
      // Vẽ Boss 2.5D thủ công có khớp cử động (không dùng emoji tĩnh phóng to!)
      veBossVector(ctx, ma, co, t, giut, chargeT, opts.mauDon || "#fbbf24");
      if (flash > 0.08) {
        ctx.save();
        ctx.globalCompositeOperation = "lighter";
        veQuang(ctx, 0, -co * 0.04, co * 0.52, "255,255,255", Math.min(0.85, flash));
        ctx.restore();
      }
    }

    ctx.restore();
  }

  // Hệ thống vẽ 12 Boss cel-shaded đa khớp (mắt biểu cảm theo trạng thái giật/tụ đòn)
  function veBossVector(ctx, ma, co, t, giut, chargeT, mauDon) {
    var r = co * 0.44;
    var ink = "#1e1233";
    var flap = Math.sin(t * 6.5);
    var swing = Math.sin(t * 4.2);

    // Chọn bảng màu theo từng boss
    var pal = {
      "1f409": ["#10b981", "#047857", "#a7f3d0", "wing"],
      "1f996": ["#65a30d", "#3f6212", "#d9f99d", "dino"],
      "1f988": ["#0ea5e9", "#0369a1", "#e0f2fe", "fin"],
      "1f98d": ["#64748b", "#334155", "#f59e0b", "gorilla"],
      "1f47e": ["#a855f7", "#6b21a8", "#f0abfc", "alien"],
      "1f916": ["#38bdf8", "#1e3a8a", "#fde047", "robot"],
      "1f419": ["#9333ea", "#581c87", "#e9d5ff", "octo"],
      "1f432": ["#ef4444", "#991b1b", "#fde047", "wing"],
      "1f40a": ["#16a34a", "#14532d", "#bbf7d0", "dino"],
      "1f98f": ["#6366f1", "#312e81", "#fdba74", "horn"],
      "1f383": ["#f97316", "#9a3412", "#fef08a", "pumpkin"],
      "1f479": ["#e11d48", "#881337", "#fecdd3", "horn"]
    }[ma] || ["#64748b", "#334155", "#f59e0b", "gorilla"];

    var c1 = pal[0], c2 = pal[1], c3 = pal[2], kieu = pal[3];
    ctx.strokeStyle = ink;
    ctx.lineWidth = Math.max(3, co * 0.018);
    ctx.lineJoin = "round";
    ctx.lineCap = "round";

    // Cánh / Xúc tu / Vây sau lưng cử động liên tục
    if (kieu === "wing") {
      for (var w = -1; w <= 1; w += 2) {
        ctx.save();
        ctx.translate(w * r * 0.52, -r * 0.12);
        ctx.rotate(w * (0.28 + flap * 0.25));
        ctx.fillStyle = c2;
        ctx.beginPath();
        ctx.moveTo(0, 0);
        ctx.quadraticCurveTo(w * r * 0.72, -r * 0.65, w * r * 0.95, -r * 0.15);
        ctx.quadraticCurveTo(w * r * 0.62, r * 0.2, 0, r * 0.22);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    } else if (kieu === "octo") {
      ctx.fillStyle = c2;
      for (var oc = -2; oc <= 2; oc++) {
        var ang = oc * 0.36 + Math.sin(t * 5 + oc) * 0.18;
        ctx.save();
        ctx.translate(oc * r * 0.28, r * 0.35);
        ctx.rotate(ang);
        ctx.beginPath();
        ctx.moveTo(-r * 0.1, 0);
        ctx.quadraticCurveTo(Math.sin(t * 6 + oc) * r * 0.25, r * 0.35, 0, r * 0.62);
        ctx.quadraticCurveTo(-r * 0.16, r * 0.35, r * 0.1, 0);
        ctx.fill();
        ctx.stroke();
        ctx.restore();
      }
    } else if (kieu === "fin") {
      ctx.fillStyle = c2;
      ctx.beginPath();
      ctx.moveTo(-r * 0.1, -r * 0.72);
      ctx.quadraticCurveTo(r * 0.45, -r * 1.15, r * 0.42, -r * 0.52);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    }

    // Thân chính cel-shading 2 lớp
    var bg = ctx.createRadialGradient(-r * 0.25, -r * 0.28, r * 0.1, 0, 0, r * 1.1);
    bg.addColorStop(0, c3);
    bg.addColorStop(0.28, c1);
    bg.addColorStop(1, c2);
    ctx.fillStyle = bg;
    ctx.beginPath();
    if (kieu === "robot") {
      ctx.moveTo(-r * 0.75, -r * 0.68);
      ctx.lineTo(r * 0.75, -r * 0.68);
      ctx.quadraticCurveTo(r * 0.9, -r * 0.68, r * 0.9, -r * 0.5);
      ctx.lineTo(r * 0.85, r * 0.65);
      ctx.quadraticCurveTo(r * 0.85, r * 0.82, r * 0.65, r * 0.82);
      ctx.lineTo(-r * 0.65, r * 0.82);
      ctx.quadraticCurveTo(-r * 0.85, r * 0.82, -r * 0.85, r * 0.65);
      ctx.lineTo(-r * 0.9, -r * 0.5);
      ctx.quadraticCurveTo(-r * 0.9, -r * 0.68, -r * 0.75, -r * 0.68);
    } else {
      ctx.ellipse(0, 0.04 * r, r * 0.92, r * 0.86, 0, 0, Math.PI * 2);
    }
    ctx.fill();
    ctx.stroke();

    // Bụng / Khiên ngực đặc trưng (Khỉ Đột mang Trống Đồng vàng!)
    ctx.fillStyle = c3;
    ctx.beginPath();
    ctx.ellipse(-r * 0.05, r * 0.3, r * 0.48, r * 0.38, 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    if (kieu === "gorilla") {
      // Họa tiết mặt trời Trống Đồng giữa ngực
      ctx.strokeStyle = "#92400e";
      ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.arc(-r * 0.05, r * 0.3, r * 0.24, 0, Math.PI * 2);
      ctx.stroke();
      for (var tia = 0; tia < 8; tia++) {
        var aT = tia * Math.PI / 4 + t * 0.5;
        ctx.beginPath();
        ctx.moveTo(-r * 0.05 + Math.cos(aT) * r * 0.08, r * 0.3 + Math.sin(aT) * r * 0.08);
        ctx.lineTo(-r * 0.05 + Math.cos(aT) * r * 0.22, r * 0.3 + Math.sin(aT) * r * 0.22);
        ctx.stroke();
      }
      ctx.strokeStyle = ink;
      ctx.lineWidth = Math.max(3, co * 0.018);
    }

    // Sừng / Vương miện / Ăng-ten
    if (kieu === "horn" || kieu === "wing" || kieu === "dino") {
      ctx.fillStyle = "#fde047";
      ctx.beginPath();
      ctx.moveTo(-r * 0.42, -r * 0.65);
      ctx.lineTo(-r * 0.68, -r * 1.05);
      ctx.lineTo(-r * 0.14, -r * 0.78);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(r * 0.36, -r * 0.68);
      ctx.lineTo(r * 0.64, -r * 1.02);
      ctx.lineTo(r * 0.12, -r * 0.78);
      ctx.closePath();
      ctx.fill();
      ctx.stroke();
    } else if (kieu === "robot") {
      ctx.beginPath();
      ctx.moveTo(0, -r * 0.68);
      ctx.lineTo(0, -r * 1.02);
      ctx.stroke();
      ctx.fillStyle = chargeT > 0 ? "#ef4444" : "#facc15";
      ctx.beginPath();
      ctx.arc(0, -r * 1.06, r * 0.13, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
    }

    // Cánh tay cơ bắp vung nhịp (tăng lực khi tụ đòn)
    for (var arm = -1; arm <= 1; arm += 2) {
      ctx.save();
      ctx.translate(arm * r * 0.78, r * 0.05);
      ctx.rotate(arm * (0.25 + swing * 0.18 + chargeT * 0.65));
      ctx.fillStyle = c1;
      ctx.beginPath();
      ctx.ellipse(0, r * 0.25, r * 0.22, r * 0.34, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.stroke();
      ctx.restore();
    }

    // Mắt biểu cảm lớn (đang tụ đòn -> sáng rực; trúng đòn -> mắt X_X choáng váng!)
    var eyeY = -r * 0.22;
    var eyeXs = [-r * 0.34, r * 0.12];
    for (var ei = 0; ei < 2; ei++) {
      var ex = eyeXs[ei];
      if (giut > 0.2) {
        ctx.strokeStyle = "#ffffff";
        ctx.lineWidth = Math.max(4, co * 0.024);
        ctx.beginPath();
        ctx.moveTo(ex - r * 0.12, eyeY - r * 0.12);
        ctx.lineTo(ex + r * 0.12, eyeY + r * 0.12);
        ctx.moveTo(ex + r * 0.12, eyeY - r * 0.12);
        ctx.lineTo(ex - r * 0.12, eyeY + r * 0.12);
        ctx.stroke();
      } else {
        ctx.fillStyle = chargeT > 0 ? "#fef08a" : "#ffffff";
        ctx.beginPath();
        ctx.ellipse(ex, eyeY, r * 0.18, r * 0.21, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = chargeT > 0 ? "#dc2626" : "#1e1b4b";
        ctx.beginPath();
        ctx.arc(ex - r * 0.04, eyeY + r * 0.02, r * 0.095, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(ex - r * 0.08, eyeY - r * 0.04, r * 0.04, 0, Math.PI * 2);
        ctx.fill();
        // Lông mày chiến đấu
        ctx.strokeStyle = ink;
        ctx.lineWidth = Math.max(3.5, co * 0.022);
        ctx.beginPath();
        ctx.moveTo(ex - r * 0.2, eyeY - r * 0.24 + (ei === 0 ? 4 : -4));
        ctx.lineTo(ex + r * 0.2, eyeY - r * 0.24 + (ei === 0 ? -4 : 4));
        ctx.stroke();
      }
    }

    // Miệng + răng nanh vui nhộn (há to khi gầm/tụ đòn)
    ctx.fillStyle = "#450a0a";
    ctx.beginPath();
    ctx.ellipse(-r * 0.11, r * 0.04, r * 0.24, r * (chargeT > 0 ? 0.16 : 0.1), 0, 0, Math.PI * 2);
    ctx.fill();
    ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.moveTo(-r * 0.26, -r * 0.01);
    ctx.lineTo(-r * 0.19, r * 0.09);
    ctx.lineTo(-r * 0.13, -r * 0.01);
    ctx.moveTo(-r * 0.03, -r * 0.01);
    ctx.lineTo(r * 0.03, r * 0.09);
    ctx.lineTo(r * 0.08, -r * 0.01);
    ctx.fill();
  }

  // HIỆU ỨNG ĐÒN TẤN CÔNG ĐA PHA (Kiếm Ánh Sáng / Cầu Lửa / Sấm Sét) — 0 shadowBlur!
  // opts: { donIdx, k, hx, hy, qx, qy, qCo, chiMang, W, H }
  function veDonTanCong(ctx, opts) {
    var don = opts.donIdx || 0;
    var k = Math.max(0, Math.min(1, opts.k || 0));
    var hx = opts.hx, hy = opts.hy, qx = opts.qx, qy = opts.qy;
    var qCo = opts.qCo || 220;
    var cm = !!opts.chiMang;

    // Pha tụ lực (0..0.22)
    if (k < 0.22) {
      var p = k / 0.22;
      var rgb0 = don === 0 ? "125,211,252" : (don === 1 ? "251,146,60" : "250,204,21");
      veQuang(ctx, hx + 35, hy - 18, (26 + p * 52) * (cm ? 1.25 : 1), rgb0, 0.72);
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = 3;
      ctx.beginPath();
      ctx.arc(hx + 35, hy - 18, (1 - p) * 62 + 12, 0, Math.PI * 2);
      ctx.stroke();
      return;
    }

    // Pha tung đòn bay (0.22..0.64)
    if (k < 0.64) {
      var f = (k - 0.22) / 0.42;
      var ease = 1 - Math.pow(1 - f, 2.2);
      var ex = hx + (qx - hx) * ease;
      var ey = hy + (qy - hy) * ease - Math.sin(ease * Math.PI) * 58;

      if (don === 0) {
        // KIẾM ÁNH SÁNG: Vòng cung trăng khuyết sắc bén + dải sao
        veQuang(ctx, ex, ey, cm ? 96 : 72, "125,211,252", 0.78);
        ctx.save();
        ctx.translate(ex, ey);
        ctx.rotate(-0.4 + ease * 0.5);
        var sc = cm ? 1.32 : 1.0;
        ctx.scale(sc, sc);
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath();
        ctx.arc(0, 0, 56, -1.15, 1.15);
        ctx.arc(-18, 0, 48, 1.05, -1.05, true);
        ctx.closePath();
        ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath();
        ctx.arc(6, 0, 48, -0.95, 0.95);
        ctx.arc(-10, 0, 42, 0.88, -0.88, true);
        ctx.closePath();
        ctx.fill();
        ctx.restore();
      } else if (don === 1) {
        // CẦU LỬA THIÊN THẠCH: Đuôi ruy-băng lửa + lõi nóng trắng
        for (var tr = 5; tr >= 1; tr--) {
          var tf = Math.max(0, ease - tr * 0.055);
          var tx = hx + (qx - hx) * tf;
          var ty = hy + (qy - hy) * tf - Math.sin(tf * Math.PI) * 58;
          ctx.fillStyle = tr % 2 === 0 ? "rgba(251,146,60,0.45)" : "rgba(239,68,68,0.35)";
          ctx.beginPath();
          ctx.arc(tx, ty, (cm ? 36 : 28) * (1 - tr * 0.13), 0, Math.PI * 2);
          ctx.fill();
        }
        veQuang(ctx, ex, ey, cm ? 110 : 84, "255,120,40", 0.85);
        ctx.fillStyle = "#ea580c";
        ctx.beginPath(); ctx.arc(ex, ey, cm ? 42 : 33, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#facc15";
        ctx.beginPath(); ctx.arc(ex - 4, ey - 4, cm ? 28 : 22, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.arc(ex - 7, ey - 7, cm ? 14 : 11, 0, Math.PI * 2); ctx.fill();
      } else {
        // SẤM SÉT THIÊN LÔI: Mây tụ + 2 tia sét rạch trời đánh thẳng xuống Boss
        ctx.fillStyle = "rgba(15,23,42," + (0.28 * Math.sin(f * Math.PI)) + ")";
        ctx.fillRect(0, 0, opts.W || 1280, opts.H || 720);
        veQuang(ctx, qx, qy, qCo * (cm ? 0.95 : 0.72), "250,204,21", 0.82);
        var soTia = cm ? 3 : 2;
        for (var st = 0; st < soTia; st++) {
          var offX = (st - (soTia - 1) * 0.5) * 44;
          veTiaSet(ctx, qx + offX, 0, qx + offX * 0.3, qy + qCo * 0.15, cm ? 11 : 8, "#facc15");
          veTiaSet(ctx, qx + offX, 0, qx + offX * 0.3, qy + qCo * 0.15, cm ? 5 : 3.5, "#ffffff");
        }
      }
      return;
    }

    // Pha nổ va chạm (0.64..1.0): Sóng xung kích đôi + chớp chữ thập + tia sáng
    var b = (k - 0.64) / 0.36;
    var inv = 1 - b;
    var rgbB = don === 0 ? "125,211,252" : (don === 1 ? "251,146,60" : "250,204,21");
    veQuang(ctx, qx, qy, qCo * (0.45 + b * 0.75) * (cm ? 1.25 : 1), rgbB, inv * 0.9);

    ctx.save();
    ctx.globalAlpha = inv;
    // 2 vòng sóng xung kích lan tỏa
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = Math.max(2, 11 * inv);
    ctx.beginPath();
    ctx.arc(qx, qy, qCo * (0.2 + b * 0.85), 0, Math.PI * 2);
    ctx.stroke();

    ctx.strokeStyle = don === 0 ? "#38bdf8" : (don === 1 ? "#fb923c" : "#facc15");
    ctx.lineWidth = Math.max(2, 7 * inv);
    ctx.beginPath();
    ctx.arc(qx, qy, qCo * (0.1 + b * 1.1), 0, Math.PI * 2);
    ctx.stroke();

    // Đường chém chữ X rực sáng khi đánh Kiếm hoặc Chí Mạng
    if (don === 0 || cm) {
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = Math.max(3, 12 * inv);
      var sl = qCo * (0.55 + b * 0.35);
      ctx.beginPath();
      ctx.moveTo(qx - sl, qy - sl * 0.6); ctx.lineTo(qx + sl, qy + sl * 0.6);
      ctx.moveTo(qx + sl * 0.8, qy - sl * 0.7); ctx.lineTo(qx - sl * 0.8, qy + sl * 0.7);
      ctx.stroke();
    }
    ctx.restore();
  }

  function veTiaSet(ctx, x1, y1, x2, y2, w, mau) {
    ctx.strokeStyle = mau;
    ctx.lineWidth = w;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.beginPath();
    ctx.moveTo(x1, y1);
    var seg = 7;
    for (var i = 1; i < seg; i++) {
      var u = i / seg;
      var jx = (Math.sin(i * 19.7 + Date.now() * 0.04) * 32);
      ctx.lineTo(x1 + (x2 - x1) * u + jx, y1 + (y2 - y1) * u);
    }
    ctx.lineTo(x2, y2);
    ctx.stroke();
  }

  // Vẽ vòm khiên năng lượng lục giác khi đỡ đòn Boss
  function veKhienNangLuong(ctx, sx, sy, rChuan, rHien, daDo) {
    veQuang(ctx, sx, sy, rChuan * 1.55, daDo ? "250,204,21" : "74,222,128", 0.55);
    // Vùng đỡ chuẩn xanh phát sáng
    ctx.strokeStyle = "rgba(74,222,128,0.9)";
    ctx.lineWidth = 10;
    ctx.beginPath();
    ctx.arc(sx, sy, rChuan, 0, Math.PI * 2);
    ctx.stroke();

    // Lưới lục giác phép thuật bên trong khiên
    ctx.strokeStyle = "rgba(255,255,255,0.65)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    for (var k = 0; k < 6; k++) {
      var a = k * Math.PI / 3 - Math.PI / 6;
      var px = sx + Math.cos(a) * rChuan * 0.72;
      var py = sy + Math.sin(a) * rChuan * 0.72;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath();
    ctx.stroke();

    // Vòng thu nhỏ vàng rực
    ctx.strokeStyle = "#fde047";
    ctx.lineWidth = 6;
    ctx.beginPath();
    ctx.arc(sx, sy, rHien, 0, Math.PI * 2);
    ctx.stroke();
  }

  // Hiệu ứng hạt nền nhẹ (đom đóm, hoa đào, tuyết) dùng pool cố định 0 GC
  function taoHatNen(loai, W, H) {
    var so = laTV() ? 16 : 34;
    var ds = [];
    for (var i = 0; i < so; i++) {
      ds.push({
        x: Math.random() * W,
        y: Math.random() * H,
        r: 2 + Math.random() * 3.5,
        vx: (Math.random() - 0.5) * 18,
        vy: loai === "domdom" ? -(6 + Math.random() * 14) : (16 + Math.random() * 24),
        p: Math.random() * 6.28
      });
    }
    return { loai: loai, ds: ds };
  }

  function veHatNen(ctx, h, dt, W, H, t) {
    if (!h || !h.ds) return;
    var ds = h.ds;
    for (var i = 0; i < ds.length; i++) {
      var o = ds[i];
      o.x += (o.vx + Math.sin(t * 1.6 + o.p) * 12) * dt;
      o.y += o.vy * dt;
      if (o.y < -12) { o.y = H + 10; o.x = Math.random() * W; }
      if (o.y > H + 12) { o.y = -10; o.x = Math.random() * W; }
      if (o.x < -12) o.x = W + 10;
      if (o.x > W + 12) o.x = -10;
      var a = 0.4 + 0.45 * Math.abs(Math.sin(t * 2.2 + o.p));
      if (h.loai === "domdom") {
        ctx.fillStyle = "rgba(254,240,138," + a + ")";
        ctx.beginPath(); ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2); ctx.fill();
      } else if (h.loai === "hoadao") {
        ctx.save();
        ctx.translate(o.x, o.y);
        ctx.rotate(t * 1.4 + o.p);
        ctx.fillStyle = "rgba(255,182,213," + a + ")";
        ctx.beginPath(); ctx.ellipse(0, 0, o.r * 1.8, o.r * 0.95, 0, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      } else {
        ctx.fillStyle = "rgba(255,255,255," + a + ")";
        ctx.beginPath(); ctx.arc(o.x, o.y, o.r * 0.9, 0, Math.PI * 2); ctx.fill();
      }
    }
  }

  // Bo goc tien ich dung chung
  function rr(ctx, x, y, w, h, r) {
    var rad = Math.min(r || 10, w * 0.5, h * 0.5);
    ctx.beginPath();
    ctx.moveTo(x + rad, y);
    ctx.arcTo(x + w, y, x + w, y + h, rad);
    ctx.arcTo(x + w, y + h, x, y + h, rad);
    ctx.arcTo(x, y + h, x, y, rad);
    ctx.arcTo(x, y, x + w, y, rad);
    ctx.closePath();
  }

  // Rung camera lo xo giam chan (muot va co luc hon Math.random)
  function tinhRungLoXo(rung, t) {
    if (!rung || rung <= 0.005) return { x: 0, y: 0 };
    var amp = rung * rung * 19;
    return {
      x: Math.sin(t * 62) * amp,
      y: Math.cos(t * 53) * amp * 0.72
    };
  }

  // ==================== 1. SUT PHAT DEN (2.5D STADIUM & PRO SPRITES) ====================
  function veSanPhatDen(ctx, g, W, H, t) {
    var im = sanSang("nen_phatden");
    if (!im) return false;
    veAnhCover(ctx, im, W, H, null, 0, 0.24);

    // Den pha lap lanh nhe (khong dung shadowBlur, dung veQuang)
    if (!laTV()) {
      var pulse = 0.22 + 0.06 * Math.sin((t || 0) * 3.2);
      veQuang(ctx, W * 0.14, H * 0.14, W * 0.11, "255,248,210", pulse);
      veQuang(ctx, W * 0.86, H * 0.14, W * 0.11, "255,248,210", pulse);
    }

    // Lop co san phoi hop mem o vung chan khung thanh & cham phat den cho ro khung
    var grGrass = ctx.createLinearGradient(0, g.cy - 6, 0, H);
    grGrass.addColorStop(0, "rgba(22,128,61,0.22)");
    grGrass.addColorStop(0.5, "rgba(20,83,45,0.12)");
    grGrass.addColorStop(1, "rgba(10,46,28,0.34)");
    ctx.fillStyle = grGrass;
    ctx.fillRect(0, g.cy - 6, W, H - g.cy + 6);

    // Vach trang vong cam dia sac net (de nhin ro vung sut tren TV)
    ctx.strokeStyle = "rgba(255,255,255,0.72)";
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(0, g.cy + 2); ctx.lineTo(W, g.cy + 2);
    ctx.moveTo(g.x - g.w * 0.36, g.cy + 2);
    ctx.lineTo(g.x - g.w * 0.65, H);
    ctx.moveTo(g.x + g.w * 1.36, g.cy + 2);
    ctx.lineTo(g.x + g.w * 1.65, H);
    ctx.stroke();

    // Cham phat den noi bat
    ctx.fillStyle = "rgba(255,255,255,0.92)";
    ctx.beginPath();
    ctx.ellipse(W * 0.5, H * 0.79, 13, 5, 0, 0, Math.PI * 2);
    ctx.fill();
    return true;
  }

  // Cau thu nhi 2.5D so 10 (thay hinh chu nhat hong + 2 que chan)
  function veCauThu(ctx, opts) {
    var x = opts.x, y = opts.y, sc = opts.sc || 1;
    var laChi = (opts.id === "lucie");
    var t = opts.t || 0;
    var kick = opts.kick || 0; // 0..1 tien trinh vung chan sut
    var swing = kick > 0 ? Math.sin(Math.min(1, kick) * Math.PI) : 0;
    var ink = "#1e1b4b";
    var ao1 = laChi ? "#f43f5e" : "#2563eb";
    var ao2 = laChi ? "#be123c" : "#1d4ed8";
    var quan = laChi ? "#ffffff" : "#0f172a";

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sc, sc);

    // Bong do san co
    ctx.fillStyle = "rgba(5,28,15,0.42)";
    ctx.beginPath();
    ctx.ellipse(0, 48, 36, 11, 0, 0, Math.PI * 2);
    ctx.fill();

    // Uu tien sprite nhan vat bong da 3D Pixar nguyen khoi (khong ghep anh!)
    var spKey = laChi ? "cauThu_lucie" : "cauThu_lucas";
    var sp = sanSang(spKey);
    if (sp) {
      if (swing > 0.18) veQuang(ctx, 18, 22, 40, laChi ? "255,150,210" : "96,195,255", swing * 0.72);
      var thoB = Math.sin(t * 3.6);
      ctx.rotate(-swing * 0.18 + Math.sin(t * 2.8) * 0.025);
      ctx.scale(1 + swing * 0.08 - thoB * 0.015, 1 - swing * 0.05 + thoB * 0.02);
      var szC = 152;
      ctx.drawImage(sp, -szC * 0.5, -szC * 0.65, szC, szC);
      ctx.restore();
      return;
    }

    // Chan tru trai
    ctx.strokeStyle = ink; ctx.lineWidth = 3;
    ctx.fillStyle = "#fde0c8";
    rr(ctx, -18, 12, 13, 28, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = ao1;
    rr(ctx, -19, 25, 15, 13, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#1e293b";
    ctx.beginPath(); ctx.ellipse(-11, 42, 12, 7, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Chan sut phai (vung manh theo swing)
    ctx.save();
    ctx.translate(10, 14);
    ctx.rotate(-swing * 0.95 + Math.sin(t * 3) * 0.04);
    ctx.fillStyle = "#fde0c8";
    rr(ctx, -6, 0, 13, 28, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = ao1;
    rr(ctx, -7, 13, 15, 13, 4); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#facc15";
    ctx.beginPath(); ctx.ellipse(4, 30, 13, 7, 0.12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Quan short the thao
    ctx.fillStyle = quan;
    rr(ctx, -22, 4, 44, 18, 8); ctx.fill(); ctx.stroke();

    // Ao dau cel-shading co soc + so 10
    var ga = ctx.createLinearGradient(-22, -32, 22, 10);
    ga.addColorStop(0, laChi ? "#fb7185" : "#60a5fa");
    ga.addColorStop(0.5, ao1);
    ga.addColorStop(1, ao2);
    ctx.fillStyle = ga;
    rr(ctx, -23, -30, 46, 38, 13); ctx.fill(); ctx.stroke();
    // Soc trang hai vai
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.fillRect(-19, -28, 6, 34);
    ctx.fillRect(13, -28, 6, 34);

    // Hai canh tay giu thang bang khi sut
    for (var s = -1; s <= 1; s += 2) {
      ctx.save();
      ctx.translate(s * 22, -20);
      ctx.rotate(s * (0.45 + swing * 0.55));
      ctx.fillStyle = ao1;
      rr(ctx, -6, -4, 12, 16, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fde0c8";
      rr(ctx, -5, 10, 10, 16, 5); ctx.fill(); ctx.stroke();
      ctx.restore();
    }

    // So 10 vang noi bat
    ctx.fillStyle = "#fde047";
    ctx.font = "900 18px 'Baloo 2',system-ui,sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText("10", 0, -10);

    // Khung mat that tron anh kim
    veQuang(ctx, 0, -54, 34, laChi ? "255,140,200" : "96,185,255", 0.35);
    veMatThat(ctx, layMat(opts.id, opts.matImg), 0, -54, 25, "#fde047");
    ctx.restore();
  }

  // Thu mon 2.5D bieu cam (10 loai thu + Bach tuoc 6 tay + che do 2 nguoi mat that)
  function veThuMon(ctx, opts) {
    var x = opts.x, y = opts.y, sc = opts.sc || 1, rot = opts.rot || 0;
    var an = opts.an || { c1: "#9c6644", c2: "#ddb892", ear: "round", boss: false };
    var t = opts.t || 0;
    var ink = "#1e1b4b";

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot);
    ctx.scale(sc, sc);

    // Bong san
    ctx.fillStyle = "rgba(5,25,12,0.34)";
    ctx.beginPath(); ctx.ellipse(0, 46, 32, 9, 0, 0, Math.PI * 2); ctx.fill();

    // Neu la che do 2 nguoi (be bat bong) -> uu tien sprite 3D Pixar nguyen khoi + hao quang thu mon
    if (opts.kidId) {
      var spGK = sanSang(opts.kidId === "lucie" ? "cauThu_lucie" : "cauThu_lucas");
      if (spGK) {
        veQuang(ctx, 0, -14, 52, opts.kidId === "lucie" ? "255,150,210" : "96,195,255", 0.45);
        var szGK = 132;
        ctx.drawImage(spGK, -szGK * 0.5, -szGK * 0.66, szGK, szGK);
        ctx.restore();
        return;
      }
      var ao = opts.kidId === "lucie" ? "#ec4899" : "#2563eb";
      ctx.strokeStyle = ink; ctx.lineWidth = 3;
      // 2 tay mang gang thu mon vang-xanh
      for (var s = -1; s <= 1; s += 2) {
        ctx.save();
        ctx.translate(s * 24, -6);
        ctx.rotate(s * (0.45 + Math.sin(t * 6) * 0.15));
        ctx.fillStyle = ao;
        rr(ctx, -7, -6, 14, 34, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#facc15";
        ctx.beginPath(); ctx.arc(0, 30, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
      ctx.fillStyle = ao;
      rr(ctx, -22, -14, 44, 46, 14); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fde047";
      ctx.font = "900 18px 'Baloo 2',system-ui,sans-serif";
      ctx.textAlign = "center"; ctx.textBaseline = "middle";
      ctx.fillText("1", 0, 10);
      veMatThat(ctx, layMat(opts.kidId, opts.kidImg), 0, -38, 25, "#fde047");
      ctx.restore();
      return;
    }

    ctx.strokeStyle = ink; ctx.lineWidth = 3; ctx.lineJoin = "round";
    // Bach tuoc 6 tay bay mua sinh dong
    if (an.ear === "octo") {
      veQuang(ctx, 0, -10, 62, an.c1 === "#c0392b" ? "239,68,68" : "168,85,247", 0.35);
      for (var k = 0; k < 6; k++) {
        var ben = k < 3 ? -1 : 1;
        var idx = k % 3;
        var ang = ben * (0.55 + idx * 0.45 + Math.sin(t * 6.5 + k) * 0.18);
        ctx.save();
        ctx.translate(ben * 22, -6 + idx * 10);
        ctx.rotate(ang);
        ctx.fillStyle = an.c1;
        rr(ctx, -7, -4, 14, 40, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#fde047";
        ctx.beginPath(); ctx.arc(0, 36, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.restore();
      }
    } else {
      // Hai tay thu mon mang gang lon
      for (var d = -1; d <= 1; d += 2) {
        ctx.save();
        ctx.translate(d * 24, -6);
        ctx.rotate(d * (0.5 + Math.sin(t * 5) * 0.14));
        ctx.fillStyle = an.c1;
        rr(ctx, -7, -5, 14, 34, 7); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#22c55e";
        ctx.beginPath(); ctx.arc(0, 31, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.arc(0, 31, 6, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
      }
    }

    // Ao thu mon cel-shading
    var jg = ctx.createLinearGradient(-22, -12, 22, 34);
    jg.addColorStop(0, "#fbbf24");
    jg.addColorStop(1, "#ea580c");
    ctx.fillStyle = jg;
    rr(ctx, -23, -12, 46, 46, 14); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    ctx.font = "900 17px 'Baloo 2',system-ui,sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(an.boss ? "★" : "GK", 0, 12);

    // Tai & bom theo tung loai thu
    ctx.fillStyle = an.c1;
    if (an.ear === "mane") {
      ctx.fillStyle = "#b45309";
      for (var m = 0; m < 10; m++) {
        var am = m * Math.PI / 5;
        ctx.beginPath(); ctx.arc(Math.cos(am) * 26, -34 + Math.sin(am) * 26, 11, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      }
    } else if (an.ear === "long") {
      ctx.beginPath(); ctx.ellipse(-13, -64, 7, 19, -0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(13, -64, 7, 19, 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (an.ear === "big") {
      ctx.beginPath(); ctx.ellipse(-28, -36, 13, 18, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.ellipse(28, -36, 13, 18, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (an.ear === "cat" || an.ear === "wolf") {
      ctx.beginPath(); ctx.moveTo(-22, -46); ctx.lineTo(-16, -66); ctx.lineTo(-4, -52); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(22, -46); ctx.lineTo(16, -66); ctx.lineTo(4, -52); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (an.ear === "dragon") {
      ctx.fillStyle = "#fde047";
      ctx.beginPath(); ctx.moveTo(-18, -52); ctx.lineTo(-26, -72); ctx.lineTo(-8, -58); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.moveTo(18, -52); ctx.lineTo(26, -72); ctx.lineTo(8, -58); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.fillStyle = an.c1;
    } else if (an.ear !== "octo" && an.ear !== "penguin") {
      ctx.fillStyle = an.ear === "panda" ? "#1e293b" : an.c1;
      ctx.beginPath(); ctx.arc(-19, -54, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.beginPath(); ctx.arc(19, -54, 10, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    }

    // Dau thu co khoi anh sang
    var hg = ctx.createRadialGradient(-8, -44, 4, 0, -34, 28);
    hg.addColorStop(0, an.c2);
    hg.addColorStop(0.55, an.c1);
    hg.addColorStop(1, an.c1);
    ctx.fillStyle = hg;
    ctx.beginPath(); ctx.arc(0, -34, 26, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Mom sang + mat long lanh
    if (an.ear === "penguin") {
      ctx.fillStyle = "#f97316";
      ctx.beginPath(); ctx.moveTo(-8, -28); ctx.lineTo(8, -28); ctx.lineTo(0, -18); ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      ctx.fillStyle = an.c2;
      ctx.beginPath(); ctx.ellipse(0, -24, 13, 9, 0, 0, Math.PI * 2); ctx.fill();
    }
    for (var ei = -1; ei <= 1; ei += 2) {
      if (an.ear === "panda") {
        ctx.fillStyle = "#1e293b";
        ctx.beginPath(); ctx.ellipse(ei * 10, -37, 7, 6, ei * 0.2, 0, Math.PI * 2); ctx.fill();
      }
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(ei * 9, -37, 5.5, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#0f172a";
      ctx.beginPath(); ctx.arc(ei * 9, -37, 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = "#ffffff";
      ctx.beginPath(); ctx.arc(ei * 9 - 1.2, -38.5, 1.3, 0, Math.PI * 2); ctx.fill();
    }
    // Mui & nu cuoi than thien
    ctx.fillStyle = "#1e293b";
    ctx.beginPath(); ctx.ellipse(0, -28, 4.5, 3, 0, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#1e293b"; ctx.lineWidth = 2.4;
    ctx.beginPath(); ctx.arc(0, -24, 6, 0.2, Math.PI - 0.2); ctx.stroke();

    // Vuong mien neu la Boss
    if (an.boss) {
      ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#92400e"; ctx.lineWidth = 2.5;
      ctx.beginPath();
      ctx.moveTo(-14, -56); ctx.lineTo(-17, -70); ctx.lineTo(-6, -62);
      ctx.lineTo(0, -74); ctx.lineTo(6, -62); ctx.lineTo(17, -70); ctx.lineTo(14, -56);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    }
    ctx.restore();
  }

  // Qua bong xoay 2.5D + vet sao choi vang (0 shadowBlur!)
  function veBongVang(ctx, opts) {
    var x = opts.x, y = opts.y, r = opts.r || 18, spin = opts.spin || 0;
    var trail = opts.trail || [];
    var vang = !!opts.vang;

    // Vet bong muot
    for (var i = 0; i < trail.length; i++) {
      var pt = trail[i];
      var frac = (i + 1) / (trail.length + 1);
      ctx.fillStyle = vang
        ? ("rgba(255," + Math.round(160 + frac * 80) + ",30," + (frac * 0.55) + ")")
        : ("rgba(125,211,252," + (frac * 0.36) + ")");
      ctx.beginPath();
      ctx.arc(pt.x, pt.y, Math.max(3, r * frac * 0.92), 0, Math.PI * 2);
      ctx.fill();
    }

    if (vang) veQuang(ctx, x, y, r * 2.5, "255,205,40", 0.72);

    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(spin);
    var bg = ctx.createRadialGradient(-r * 0.3, -r * 0.3, r * 0.1, 0, 0, r);
    bg.addColorStop(0, "#ffffff");
    bg.addColorStop(0.7, vang ? "#fef08a" : "#e2e8f0");
    bg.addColorStop(1, vang ? "#d97706" : "#94a3b8");
    ctx.fillStyle = bg;
    ctx.strokeStyle = "#1e293b";
    ctx.lineWidth = Math.max(2, r * 0.12);
    ctx.beginPath(); ctx.arc(0, 0, r, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Hoa tiet ngu giac xoay
    ctx.fillStyle = vang ? "#b45309" : "#1e293b";
    ctx.beginPath();
    for (var k = 0; k < 5; k++) {
      var a = k * Math.PI * 2 / 5 - Math.PI / 2;
      var px = Math.cos(a) * r * 0.38, py = Math.sin(a) * r * 0.38;
      if (k === 0) ctx.moveTo(px, py); else ctx.lineTo(px, py);
    }
    ctx.closePath(); ctx.fill();
    for (var k2 = 0; k2 < 5; k2++) {
      var a2 = k2 * Math.PI * 2 / 5 - Math.PI / 2;
      ctx.beginPath();
      ctx.arc(Math.cos(a2) * r * 0.85, Math.sin(a2) * r * 0.85, r * 0.22, 0, Math.PI * 2);
      ctx.fill();
    }
    ctx.restore();
  }

  // ==================== 2. XE TRUOT PHAT QUA (2.5D AURORA SKY, SLEIGH & COTTAGES) ====================
  function veNenPhatQua(ctx, W, H, datY, scroll, t, chuDe) {
    var im = sanSang("nen_phatqua");
    if (!im) return false;
    var tint = chuDe === "ngay" ? "rgba(186,230,253,0.42)" : (chuDe === "tet" ? "rgba(120,20,60,0.34)" : null);
    veAnhCover(ctx, im, W, H, tint, tint ? 1 : 0, 0.18);

    // Mat dat phu tuyet mem min co tuyet noi bat
    var dg = ctx.createLinearGradient(0, datY, 0, H);
    if (chuDe === "tet") {
      dg.addColorStop(0, "#fef3c7"); dg.addColorStop(1, "#d97706");
    } else if (chuDe === "ngay") {
      dg.addColorStop(0, "#bbf7d0"); dg.addColorStop(1, "#15803d");
    } else {
      dg.addColorStop(0, "#f8fafc"); dg.addColorStop(0.25, "#dbeafe"); dg.addColorStop(1, "#93c5fd");
    }
    ctx.fillStyle = dg;
    ctx.fillRect(0, datY, W, H - datY);
    // Vien tuyet gợn song tren mat dat
    ctx.fillStyle = "rgba(255,255,255,0.85)";
    ctx.beginPath();
    ctx.moveTo(0, datY);
    var off = ((scroll || 0) * 0.5) % 120;
    for (var sx = -120; sx <= W + 120; sx += 60) {
      ctx.quadraticCurveTo(sx - off + 30, datY - 8, sx - off + 60, datY);
    }
    ctx.lineTo(W, datY + 12); ctx.lineTo(0, datY + 12); ctx.closePath();
    ctx.fill();
    return true;
  }

  // Ngoi nha mua dong co tich + ong khoi lien mach + vong sang dich de nham tha qua
  function veNhaMuaDong(ctx, n, datY, t, chuDe, mauQua) {
    var y = datY - n.h;
    var okBase = n.okOff != null ? n.okOff : (n.okDx != null ? n.okDx : n.w * 0.72);
    var okX = n.x + okBase + Math.sin((t || 0) * 2 + (n.pha || 0)) * (n.rung || 0);
    var okW = n.okW || 34;
    var ink = "#2e1a12";
    var daNhan = !!n.daNhan;
    var dangSang = (n.sang || 0) > 0;

    ctx.save();
    ctx.strokeStyle = ink; ctx.lineWidth = 3; ctx.lineJoin = "round";

    // Than nha go am ap
    var wg = ctx.createLinearGradient(n.x, y, n.x, datY);
    wg.addColorStop(0, chuDe === "tet" ? "#fef3c7" : "#f5d0a9");
    wg.addColorStop(1, chuDe === "tet" ? "#f59e0b" : "#c2824b");
    ctx.fillStyle = wg;
    rr(ctx, n.x, y + 8, n.w, n.h - 8, 8); ctx.fill(); ctx.stroke();

    // Ong khoi gach do gan chat vao mai nha (KHONG lo lung roi rac)
    ctx.fillStyle = dangSang ? "#facc15" : (daNhan ? "#16a34a" : "#b91c1c");
    rr(ctx, okX - okW * 0.5, y - 26, okW, 38, 5); ctx.fill(); ctx.stroke();
    // Vien gach + tuyet tren mieng ong khoi
    ctx.fillStyle = "#f8fafc";
    rr(ctx, okX - okW * 0.5 - 5, y - 30, okW + 10, 9, 5); ctx.fill(); ctx.stroke();

    // Mai nha doc phu tuyet day
    ctx.fillStyle = chuDe === "tet" ? "#dc2626" : "#7c2d12";
    ctx.beginPath();
    ctx.moveTo(n.x - 10, y + 14);
    ctx.lineTo(n.x + n.w * 0.5, y - 20);
    ctx.lineTo(n.x + n.w + 10, y + 14);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Lop tuyet tren mai (hoac vien ngoi vang cho Tet)
    ctx.fillStyle = chuDe === "tet" ? "#fde047" : "#ffffff";
    ctx.beginPath();
    ctx.moveTo(n.x - 12, y + 12);
    ctx.lineTo(n.x + n.w * 0.5, y - 22);
    ctx.lineTo(n.x + n.w + 12, y + 12);
    ctx.quadraticCurveTo(n.x + n.w * 0.5, y - 2, n.x - 12, y + 12);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Cua so phat anh den vang am ap + cua ra vao
    var winY = y + Math.max(22, n.h * 0.36);
    ctx.fillStyle = dangSang ? "#ffffff" : "#fde047";
    rr(ctx, n.x + 14, winY, 26, 24, 5); ctx.fill(); ctx.stroke();
    ctx.strokeStyle = "#78350f"; ctx.lineWidth = 2;
    ctx.beginPath();
    ctx.moveTo(n.x + 27, winY); ctx.lineTo(n.x + 27, winY + 24);
    ctx.moveTo(n.x + 14, winY + 12); ctx.lineTo(n.x + 40, winY + 12);
    ctx.stroke();

    ctx.fillStyle = "#78350f"; ctx.strokeStyle = ink; ctx.lineWidth = 2.5;
    rr(ctx, n.x + n.w - 34, datY - 34, 22, 34, 6); ctx.fill(); ctx.stroke();

    // Tin hieu muc tieu tren mieng ong khoi (giu dung mau qua neu man co yeu cau mau!)
    if (!daNhan) {
      var bob = Math.sin((t || 0) * 5 + (n.pha || 0)) * 4;
      if (n.xinMau >= 0 && mauQua && mauQua[n.xinMau]) {
        veQuang(ctx, okX, y - 46 + bob, 24, "255,255,255", 0.55);
        ctx.fillStyle = mauQua[n.xinMau];
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(okX, y - 46 + bob, 12, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      } else {
        veQuang(ctx, okX, y - 44 + bob, 24, "255,220,70", 0.65);
        ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(okX, y - 44 + bob, 11 + Math.sin((t || 0) * 6) * 2, 0, Math.PI * 2); ctx.stroke();
        ctx.fillStyle = "#fde047";
        ctx.beginPath();
        ctx.moveTo(okX, y - 36 + bob); ctx.lineTo(okX - 7, y - 47 + bob); ctx.lineTo(okX + 7, y - 47 + bob);
        ctx.closePath(); ctx.fill();
      }
    } else {
      // Khoi am bay len sau khi da giao qua
      ctx.fillStyle = "rgba(255,255,255,0.62)";
      var k1 = ((t || 0) * 22 + (n.pha || 0) * 10) % 28;
      ctx.beginPath(); ctx.arc(okX + Math.sin(k1 * 0.2) * 5, y - 38 - k1, 6 + k1 * 0.15, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  // Xe truot tuyet co tich + tuan loc phi nuoc dai + day cuong anh sao (thay 3 hinh chu nhat hong)
  function veXeTruotCaoCap(ctx, opts) {
    var x = opts.x, y = opts.y, t = opts.t || 0, laChi = opts.be !== "lucas";
    var tilt = opts.tilt || 0;
    var sc = opts.sc || 1;
    var ink = "#2b1224";

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sc, sc);
    ctx.rotate(tilt);

    // Dai bui sao phia sau xe
    for (var s = 1; s <= 4; s++) {
      ctx.fillStyle = "rgba(254,240,138," + (0.58 - s * 0.12) + ")";
      ctx.beginPath();
      ctx.arc(-52 - s * 16, 12 + Math.sin(t * 7 + s) * 6, 6 - s, 0, Math.PI * 2);
      ctx.fill();
    }

    // 1. Tuan loc ve tay co chan phi nuoc dai + sung + mui do phat sang
    var rx = 92, ry = Math.sin(t * 9) * 5;
    var gallop = Math.sin(t * 12);
    ctx.save();
    ctx.translate(rx, ry);
    ctx.strokeStyle = ink; ctx.lineWidth = 2.8; ctx.lineJoin = "round";
    // 4 chan tuan loc phi nhip
    ctx.strokeStyle = "#78350f"; ctx.lineWidth = 5; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-14, 8); ctx.lineTo(-22 - gallop * 12, 26);
    ctx.moveTo(-6, 8); ctx.lineTo(-10 + gallop * 10, 26);
    ctx.moveTo(12, 8); ctx.lineTo(18 + gallop * 14, 24);
    ctx.moveTo(18, 6); ctx.lineTo(28 - gallop * 10, 22);
    ctx.stroke();
    // Than tuan loc
    ctx.strokeStyle = ink; ctx.lineWidth = 2.8;
    ctx.fillStyle = "#b45309";
    ctx.beginPath(); ctx.ellipse(0, 2, 24, 13, -0.05, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Co & dau tuan loc
    ctx.beginPath(); ctx.ellipse(22, -10, 12, 10, 0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    // Sung nhanh vang
    ctx.strokeStyle = "#fde68a"; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(18, -18); ctx.lineTo(12, -32); ctx.moveTo(15, -26); ctx.lineTo(22, -30);
    ctx.moveTo(24, -18); ctx.lineTo(28, -32); ctx.moveTo(26, -25); ctx.lineTo(34, -27);
    ctx.stroke();
    // Mui do Rudolph phat sang
    veQuang(ctx, 35, -9, 14, "255,60,60", 0.75);
    ctx.fillStyle = "#ef4444";
    ctx.beginPath(); ctx.arc(34, -9, 4.5, 0, Math.PI * 2); ctx.fill();
    // Khan quang do
    ctx.fillStyle = "#dc2626";
    rr(ctx, 8, -4, 14, 7, 3); ctx.fill();
    ctx.restore();

    // 2. Day cuong anh kim uon cong mem mai
    ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(28, 2);
    ctx.quadraticCurveTo(56, 14 + Math.sin(t * 8) * 3, rx - 14, ry + 2);
    ctx.stroke();

    // 3. Tui qua phia sau xe truot
    ctx.strokeStyle = ink; ctx.lineWidth = 3;
    ctx.fillStyle = "#16a34a";
    ctx.beginPath(); ctx.ellipse(-28, -14, 18, 16, -0.2, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#facc15";
    rr(ctx, -36, -26, 14, 12, 3); ctx.fill(); ctx.stroke();

    // 4. Than xe truot go do-hong vien vang uon luon
    var sg = ctx.createLinearGradient(-44, -12, 34, 24);
    sg.addColorStop(0, laChi ? "#f43f5e" : "#2563eb");
    sg.addColorStop(1, laChi ? "#9f1239" : "#1e3a8a");
    ctx.fillStyle = sg;
    ctx.beginPath();
    ctx.moveTo(-44, -14);
    ctx.quadraticCurveTo(-36, 18, -18, 18);
    ctx.lineTo(26, 18);
    ctx.quadraticCurveTo(42, 18, 44, -4);
    ctx.quadraticCurveTo(32, -8, 22, 2);
    ctx.lineTo(-18, 2);
    ctx.quadraticCurveTo(-28, -18, -44, -14);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Vien vang + thanh truot cong
    ctx.strokeStyle = "#facc15"; ctx.lineWidth = 4; ctx.lineCap = "round";
    ctx.beginPath();
    ctx.moveTo(-42, 25); ctx.lineTo(36, 25);
    ctx.quadraticCurveTo(52, 25, 52, 10);
    ctx.moveTo(-24, 18); ctx.lineTo(-24, 25);
    ctx.moveTo(18, 18); ctx.lineTo(18, 25);
    ctx.stroke();

    // 5. Chan dung 3D Pixar Lucie / Lucas ngoi trong xe truot + khan quang do bay trong gio & mu Noel em ai
    // Khan quang do bay phia sau
    var scarfW = Math.sin(t * 9) * 4;
    ctx.fillStyle = "#dc2626"; ctx.strokeStyle = ink; ctx.lineWidth = 2.2;
    ctx.beginPath();
    ctx.moveTo(-6, -2);
    ctx.quadraticCurveTo(-24, -4 + scarfW, -38, 2 - scarfW);
    ctx.lineTo(-34, 10 - scarfW);
    ctx.quadraticCurveTo(-20, 4 + scarfW, -4, 4);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    // Ao choang long trang co mu dong
    ctx.fillStyle = laChi ? "#f472b6" : "#38bdf8";
    rr(ctx, -14, -6, 32, 16, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    rr(ctx, -12, -8, 28, 7, 4); ctx.fill();
    // Chan dung 3D Pixar co anh sang am ap hoa hop voi xe truot
    veQuang(ctx, 2, -23, 30, laChi ? "255,180,210" : "150,215,255", 0.42);
    veMatThat(ctx, layMat(opts.be, opts.matImg), 2, -23, 24, "#fff7d6");
    ctx.fillStyle = "#dc2626"; ctx.strokeStyle = ink; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-17, -38); ctx.quadraticCurveTo(2, -68, 24, -50); ctx.lineTo(19, -38); ctx.closePath();
    ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ffffff";
    rr(ctx, -19, -43, 40, 8, 4); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.arc(25, -50, 5.5, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();
  }

  // ==================== 3. HOI CHO TET (AO DAI & GIAN HANG VIET) ====================
  function veBeAoDai(ctx, opts) {
    var x = opts.x, y = opts.y, sc = opts.sc || 1, t = opts.t || 0;
    var laChi = opts.be === "lucie";
    var vay = Math.sin(t * 5.2);
    var ink = "#2b1224";

    ctx.save();
    ctx.translate(x, y);
    ctx.scale(sc, sc);

    // Bong dat
    ctx.fillStyle = "rgba(60,20,10,0.28)";
    ctx.beginPath(); ctx.ellipse(0, 48, 28, 8.5, 0, 0, Math.PI * 2); ctx.fill();

    // Uu tien sprite nhan vat Ao Dai Tet 3D Pixar nguyen khoi
    var spTet = sanSang(laChi ? "aoDai_lucie" : "aoDai_lucas");
    if (spTet) {
      var nhunT = Math.abs(Math.sin(t * 3.4 + (laChi ? 0 : 1.1))) * 3.5;
      veQuang(ctx, 0, -6 - nhunT, 56, "255,215,95", 0.34);
      ctx.translate(0, -nhunT);
      ctx.rotate(Math.sin(t * 2.4 + (laChi ? 0 : 1.3)) * 0.032);
      var szT = 148;
      ctx.drawImage(spTet, -szT * 0.5, -szT * 0.66, szT, szT);
      ctx.restore();
      return;
    }

    ctx.strokeStyle = ink; ctx.lineWidth = 2.8; ctx.lineJoin = "round";
    // Quan lua trang/vang + giay
    ctx.fillStyle = "#fffbeb";
    rr(ctx, -14, 18, 12, 26, 5); ctx.fill(); ctx.stroke();
    rr(ctx, 2, 18, 12, 26, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#991b1b";
    ctx.beginPath(); ctx.ellipse(-8, 45, 9, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.ellipse(8, 45, 9, 5, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();

    // Ta ao dai lua viet nam mem mai
    var ag = ctx.createLinearGradient(-20, -14, 20, 34);
    if (laChi) { ag.addColorStop(0, "#fb7185"); ag.addColorStop(0.5, "#e11d48"); ag.addColorStop(1, "#9f1239"); }
    else { ag.addColorStop(0, "#38bdf8"); ag.addColorStop(0.5, "#1d4ed8"); ag.addColorStop(1, "#1e3a8a"); }
    ctx.fillStyle = ag;
    ctx.beginPath();
    ctx.moveTo(-16, -12); ctx.lineTo(16, -12);
    ctx.quadraticCurveTo(22, 14, 20, 34);
    ctx.lineTo(-20, 34);
    ctx.quadraticCurveTo(-22, 14, -16, -12);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Hoa tiet hoa mai vang tren nguc ao dai
    ctx.fillStyle = "#fde047";
    ctx.beginPath(); ctx.arc(0, 4, 6, 0, Math.PI * 2); ctx.fill();
    ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2;
    ctx.beginPath(); ctx.moveTo(-14, 30); ctx.lineTo(14, 30); ctx.stroke();

    // Tay trai cam den long mini
    ctx.strokeStyle = ink; ctx.lineWidth = 2.6;
    ctx.save();
    ctx.translate(-17, -4); ctx.rotate(0.25 - vay * 0.15);
    ctx.fillStyle = laChi ? "#e11d48" : "#1d4ed8";
    rr(ctx, -5, -4, 10, 22, 5); ctx.fill(); ctx.stroke();
    veQuang(ctx, -2, 26, 16, "255,210,80", 0.6);
    ctx.fillStyle = "#ef4444";
    ctx.beginPath(); ctx.ellipse(-2, 26, 8, 10, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#facc15"; ctx.fillRect(-6, 16, 8, 3); ctx.fillRect(-6, 35, 8, 3);
    ctx.restore();

    // Tay phai vay chao vui ve
    ctx.save();
    ctx.translate(17, -4); ctx.rotate(-0.6 + vay * 0.55);
    ctx.fillStyle = laChi ? "#e11d48" : "#1d4ed8";
    rr(ctx, -5, -4, 10, 22, 5); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#fde0c8";
    ctx.beginPath(); ctx.arc(0, 20, 6, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    ctx.restore();

    // Khan dong vang + Mat that
    ctx.fillStyle = "#facc15"; ctx.strokeStyle = "#b45309"; ctx.lineWidth = 2.5;
    ctx.beginPath(); ctx.ellipse(0, -49, 20, 8, 0, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    veMatThat(ctx, layMat(opts.be, opts.matImg), 0, -32, 21, "#fde047");
    ctx.restore();
  }

  // Gian hang dinh lang Viet Nam 2.5D (ngoi cong + cot go son son + tua rua vang)
  function veKhungGianTet(ctx, r, g, sel, docMan, t) {
    var ink = "#3e1c0a";
    ctx.fillStyle = "rgba(38,14,6,0.28)";
    rr(ctx, r.x + 5, r.y + 10, r.w, r.h, 18); ctx.fill();

    // Nen gian hang giay do am ap + hoa tiet vien vang
    var bg = ctx.createLinearGradient(r.x, r.y + 20, r.x, r.y + r.h);
    bg.addColorStop(0, "#fffbeb");
    bg.addColorStop(1, "#fde68a");
    ctx.fillStyle = bg;
    rr(ctx, r.x, r.y + 22, r.w, r.h - 22, 16); ctx.fill();
    ctx.strokeStyle = "#d97706"; ctx.lineWidth = 2.5; ctx.stroke();

    // 2 cot go son son thep vang hai ben
    ctx.fillStyle = "#991b1b";
    ctx.fillRect(r.x + 9, r.y + 30, 10, r.h - 36);
    ctx.fillRect(r.x + r.w - 19, r.y + 30, 10, r.h - 36);
    ctx.fillStyle = "#facc15";
    ctx.fillRect(r.x + 8, r.y + 34, 12, 4);
    ctx.fillRect(r.x + r.w - 20, r.y + 34, 12, 4);

    // Mai dinh cong uon luon co lop ngoi
    var mg = ctx.createLinearGradient(r.x, r.y - 6, r.x, r.y + 36);
    mg.addColorStop(0, g.mai);
    mg.addColorStop(1, g.mau);
    ctx.fillStyle = mg;
    ctx.strokeStyle = ink; ctx.lineWidth = 2.5;
    ctx.beginPath();
    ctx.moveTo(r.x - 14, r.y + 32);
    ctx.quadraticCurveTo(r.x + 4, r.y + 20, r.x + 16, r.y - 2);
    ctx.lineTo(r.x + r.w - 16, r.y - 2);
    ctx.quadraticCurveTo(r.x + r.w - 4, r.y + 20, r.x + r.w + 14, r.y + 32);
    ctx.closePath(); ctx.fill(); ctx.stroke();

    // Vien vang doc theo mep mai + 2 den long nho 2 dau mai
    ctx.strokeStyle = "#fde047"; ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(r.x - 10, r.y + 31); ctx.lineTo(r.x + r.w + 10, r.y + 31);
    ctx.stroke();
    var sway = Math.sin((t || 0) * 2.5) * 3;
    for (var s = 0; s < 2; s++) {
      var lx = s === 0 ? (r.x - 4) : (r.x + r.w + 4);
      ctx.fillStyle = "#ef4444";
      ctx.beginPath(); ctx.ellipse(lx + sway, r.y + 42, 5, 7, 0, 0, Math.PI * 2); ctx.fill();
      ctx.strokeStyle = "#facc15"; ctx.lineWidth = 2;
      ctx.beginPath(); ctx.moveTo(lx + sway, r.y + 49); ctx.lineTo(lx + sway, r.y + 56); ctx.stroke();
    }

    // Hoanh phi ten gian hang son do vien vang
    ctx.fillStyle = g.mau;
    rr(ctx, r.x + 14, r.y + 33, r.w - 28, docMan ? 28 : 34, 9); ctx.fill();
    ctx.strokeStyle = "#fde047"; ctx.lineWidth = 2; ctx.stroke();
  }

  // ==================== 4. NONG TRAI (NONG DAN NON LA, O DAT 2.5D & NHAN THU SACH) ====================
  function veNongDan(ctx, opts) {
    var x = opts.x, y = opts.y, walk = opts.walk || 0, t = opts.t || 0;
    var laChi = opts.who === "lucie";
    var bob = walk > 0 ? Math.abs(Math.sin(t * 14)) * 4 : Math.sin(t * 3) * 1.5;
    var ink = "#2e1a12";

    ctx.save();
    ctx.translate(x, y - bob);
    ctx.strokeStyle = ink; ctx.lineWidth = 2.6; ctx.lineJoin = "round";

    // Bong dat
    ctx.fillStyle = "rgba(20,40,10,0.3)";
    ctx.beginPath(); ctx.ellipse(0, 20 + bob, 20, 6.5, 0, 0, Math.PI * 2); ctx.fill();

    // Uu tien sprite nhan vat Nong Dan 3D Pixar nguyen khoi
    var spND = sanSang(laChi ? "nongDan_lucie" : "nongDan_lucas");
    if (spND) {
      ctx.rotate(walk > 0 ? Math.sin(t * 14) * 0.075 : Math.sin(t * 2.5) * 0.02);
      var szN = 96;
      ctx.drawImage(spND, -szN * 0.5, -szN * 0.77, szN, szN);
      ctx.restore();
      return;
    }

    // Giay ung nong trai buoc nhip
    var leg = walk > 0 ? Math.sin(t * 14) * 5 : 0;
    ctx.fillStyle = "#92400e";
    rr(ctx, -11, 5 + leg * 0.4, 9, 14, 4); ctx.fill(); ctx.stroke();
    rr(ctx, 2, 5 - leg * 0.4, 9, 14, 4); ctx.fill(); ctx.stroke();

    // Ao so mi + Yem bo xanh cel-shading
    ctx.fillStyle = laChi ? "#fbcfe8" : "#bae6fd";
    rr(ctx, -15, -14, 30, 22, 8); ctx.fill(); ctx.stroke();
    ctx.fillStyle = laChi ? "#db2777" : "#2563eb";
    rr(ctx, -13, -4, 26, 15, 6); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#facc15";
    ctx.beginPath(); ctx.arc(-6, -2, 2.5, 0, Math.PI * 2); ctx.arc(6, -2, 2.5, 0, Math.PI * 2); ctx.fill();

    // Binh tuoi cay ben tay phai
    ctx.fillStyle = "#38bdf8";
    rr(ctx, 13, -4, 12, 10, 3); ctx.fill(); ctx.stroke();
    ctx.beginPath(); ctx.moveTo(25, -1); ctx.lineTo(31, -6); ctx.stroke();

    // Mat that cua be
    veMatThat(ctx, layMat(opts.who, opts.matImg), 0, -29, 18, "#fde047");

    // Non la Viet Nam doi duyen dang phia tren mat (khong che mat!)
    ctx.fillStyle = "#fde68a"; ctx.strokeStyle = "#a16207"; ctx.lineWidth = 2.4;
    ctx.beginPath();
    ctx.moveTo(-25, -43); ctx.lineTo(0, -60); ctx.lineTo(25, -43);
    ctx.quadraticCurveTo(0, -39, -25, -43);
    ctx.closePath(); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#ef4444";
    ctx.fillRect(-10, -45, 20, 3);
    ctx.restore();
  }

  function veODatCaoCap(ctx, x, y, w, h, daMo, dangChon, coNuoc) {
    ctx.save();
    // Khung go nong trai 2.5D co do day
    ctx.fillStyle = daMo ? "#78350f" : "rgba(92,64,51,0.45)";
    rr(ctx, x - 3, y - 1, w + 6, h + 7, 13); ctx.fill();
    ctx.fillStyle = daMo ? (coNuoc ? "#5c3317" : "#8d5524") : "rgba(141,110,99,0.52)";
    rr(ctx, x, y, w, h, 11); ctx.fill();
    if (daMo) {
      // Luong dat cay mem + anh sang vien tren
      ctx.strokeStyle = coNuoc ? "rgba(56,189,248,0.32)" : "rgba(255,224,178,0.22)";
      ctx.lineWidth = 2;
      for (var r = 1; r <= 3; r++) {
        var ly = y + (h * r) / 4;
        ctx.beginPath(); ctx.moveTo(x + 8, ly); ctx.lineTo(x + w - 8, ly); ctx.stroke();
      }
    }
    if (dangChon) {
      ctx.strokeStyle = "#fde047";
      ctx.lineWidth = 4;
      rr(ctx, x - 4, y - 4, w + 8, h + 8, 14); ctx.stroke();
    }
    ctx.restore();
  }

  // Nhan THU HOACH noi bat dat cao phia tren dau thu (KHONG bao gio de len dau bo!)
  function veNhanThuHoach(ctx, x, y, t, text) {
    var bob = Math.sin((t || 0) * 6.5) * 4;
    var py = y - 46 + bob;
    ctx.save();
    veQuang(ctx, x, py, 24, "250,204,21", 0.55);
    ctx.fillStyle = "#fef08a";
    ctx.strokeStyle = "#b45309";
    ctx.lineWidth = 2.5;
    rr(ctx, x - 26, py - 11, 52, 22, 11); ctx.fill(); ctx.stroke();
    ctx.fillStyle = "#9a3412";
    ctx.font = "900 12px 'Baloo 2',system-ui,sans-serif";
    ctx.textAlign = "center"; ctx.textBaseline = "middle";
    ctx.fillText(text || "★ THU", x, py + 1);
    ctx.restore();
  }

  root.DoHoa = {
    laTV: laTV,
    taiAnh: taiAnh,
    layMat: layMat,
    sanSang: sanSang,
    veQuang: veQuang,
    veAnhCover: veAnhCover,
    veAnhFlashTrang: veAnhFlashTrang,
    veMatThat: veMatThat,
    veHiepSi: veHiepSi,
    veBossCaoCap: veBossCaoCap,
    veDonTanCong: veDonTanCong,
    veKhienNangLuong: veKhienNangLuong,
    taoHatNen: taoHatNen,
    veHatNen: veHatNen,
    tinhRungLoXo: tinhRungLoXo,
    veSanPhatDen: veSanPhatDen,
    veCauThu: veCauThu,
    veThuMon: veThuMon,
    veBongVang: veBongVang,
    veNenPhatQua: veNenPhatQua,
    veNhaMuaDong: veNhaMuaDong,
    veXeTruotCaoCap: veXeTruotCaoCap,
    veBeAoDai: veBeAoDai,
    veKhungGianTet: veKhungGianTet,
    veNongDan: veNongDan,
    veODatCaoCap: veODatCaoCap,
    veNhanThuHoach: veNhanThuHoach
  };
})(window);
