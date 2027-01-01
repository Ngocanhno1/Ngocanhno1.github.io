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
    if (!im) return null;
    if (im.tagName === "CANVAS") return im;
    return (im.complete && im.naturalWidth > 0) ? im : null;
  }

  // Cat nen trang tinh khiet (#F4F4F4..#FFFFFF) 1 lan duy nhat ra offscreen canvas (nhe, muot 60fps tren TV LG)
  function catNenTrang(im, maxDim) {
    try {
      var lim = maxDim || (laTV() ? 280 : 384);
      var iw = im.naturalWidth || im.width, ih = im.naturalHeight || im.height;
      if (!iw || !ih) return im;
      var sc = Math.min(1, lim / Math.max(iw, ih));
      var w = Math.max(1, Math.round(iw * sc)), h = Math.max(1, Math.round(ih * sc));
      var c = document.createElement("canvas");
      c.width = w; c.height = h;
      var g = c.getContext("2d");
      g.drawImage(im, 0, 0, w, h);
      var imgd = g.getImageData(0, 0, w, h);
      var d = imgd.data;
      var bg = new Uint8Array(w * h);
      var q = new Int32Array(w * h);
      var qh = 0, qt = 0;
      function isW(off) {
        var r = d[off], gr = d[off + 1], b = d[off + 2];
        var mx = r > gr ? (r > b ? r : b) : (gr > b ? gr : b);
        var mn = r < gr ? (r < b ? r : b) : (gr < b ? gr : b);
        return mn >= 242 && (mx - mn) <= 14;
      }
      var x, y, idx;
      for (x = 0; x < w; x++) {
        if (!bg[x] && isW(x * 4)) { bg[x] = 1; q[qt++] = x; }
        idx = (h - 1) * w + x;
        if (!bg[idx] && isW(idx * 4)) { bg[idx] = 1; q[qt++] = idx; }
      }
      for (y = 1; y < h - 1; y++) {
        idx = y * w;
        if (!bg[idx] && isW(idx * 4)) { bg[idx] = 1; q[qt++] = idx; }
        idx = y * w + (w - 1);
        if (!bg[idx] && isW(idx * 4)) { bg[idx] = 1; q[qt++] = idx; }
      }
      while (qh < qt) {
        var cur = q[qh++], cx = cur % w, cy = (cur - cx) / w, n;
        if (cx > 0) { n = cur - 1; if (!bg[n] && isW(n * 4)) { bg[n] = 1; q[qt++] = n; } }
        if (cx + 1 < w) { n = cur + 1; if (!bg[n] && isW(n * 4)) { bg[n] = 1; q[qt++] = n; } }
        if (cy > 0) { n = cur - w; if (!bg[n] && isW(n * 4)) { bg[n] = 1; q[qt++] = n; } }
        if (cy + 1 < h) { n = cur + w; if (!bg[n] && isW(n * 4)) { bg[n] = 1; q[qt++] = n; } }
      }
      for (idx = 0; idx < w * h; idx++) {
        var off = idx * 4;
        if (bg[idx]) {
          d[off + 3] = 0;
        } else {
          var cx2 = idx % w, cy2 = (idx - cx2) / w;
          if ((cx2 > 0 && bg[idx - 1]) || (cx2 + 1 < w && bg[idx + 1]) || (cy2 > 0 && bg[idx - w]) || (cy2 + 1 < h && bg[idx + w])) {
            var r2 = d[off], g2 = d[off + 1], b2 = d[off + 2];
            var lum = (r2 + g2 + b2) / 3;
            var mx2 = Math.max(r2, g2, b2), mn2 = Math.min(r2, g2, b2);
            if (lum > 230 && (mx2 - mn2) < 22) d[off + 3] = Math.max(0, Math.min(255, Math.round((250 - lum) * 13)));
          }
        }
      }
      g.putImageData(imgd, 0, 0);
      return c;
    } catch (e) {
      return im;
    }
  }

  function taiSprite(ma, url, onLoad, maxDim) {
    if (!ma || !url) return null;
    if (ANH[ma]) return ANH[ma];
    var im = new Image();
    im.decoding = "async";
    im.addEventListener("load", function () {
      var res = /\.jpe?g(\?|$)/i.test(url) ? catNenTrang(im, maxDim) : im;
      ANH[ma] = res;
      if (onLoad) try { onLoad(res); } catch (e) {}
    });
    im.src = url;
    ANH[ma] = im;
    return im;
  }

  // Quầng sáng pre-baked 128x128 (thay thế hoàn toàn shadowBlur trên TV LG)
  // Chỉ lưu 1 canvas/màu RGB ở alpha=1 (tối đa 24 màu) và đổi độ mờ bằng globalAlpha để tuyệt đối KHÔNG rò rỉ GPU RAM!
  var HAO_KEYS = [];
  function layQuang(mauRgb) {
    var k = String(mauRgb || "255,220,100");
    if (HAO[k]) return HAO[k];
    var c = document.createElement("canvas");
    c.width = 128; c.height = 128;
    var x = c.getContext("2d");
    var g = x.createRadialGradient(64, 64, 4, 64, 64, 64);
    g.addColorStop(0, "rgba(" + k + ",1)");
    g.addColorStop(0.42, "rgba(" + k + ",0.45)");
    g.addColorStop(1, "rgba(" + k + ",0)");
    x.fillStyle = g;
    x.fillRect(0, 0, 128, 128);
    HAO[k] = c;
    HAO_KEYS.push(k);
    if (HAO_KEYS.length > 24) {
      var oldK = HAO_KEYS.shift();
      if (oldK && oldK !== k) delete HAO[oldK];
    }
    return c;
  }

  function veQuang(ctx, x, y, r, mauRgb, alpha) {
    var a = alpha == null ? 0.65 : Number(alpha);
    if (!(a > 0.01) || !(r > 0)) return;
    if (a > 1) a = 1;
    var q = layQuang(mauRgb || "255,220,100");
    var prevA = ctx.globalAlpha;
    ctx.globalAlpha = prevA * a;
    ctx.drawImage(q, x - r, y - r, r * 2, r * 2);
    ctx.globalAlpha = prevA;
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

    // Hào quang & Cánh Tiến Hóa 3D + Bộ Trang Bị 3D phát sáng của Anh Hùng Lucie/Lucas
    if (root.TienHoaNV && typeof root.TienHoaNV.veHaoQuang3D === "function") {
      root.TienHoaNV.veHaoQuang3D(ctx, be, x + dx, y + dy, co, t);
    }
    if (root.TrangBi3D && typeof root.TrangBi3D.veTrangBi3D === "function") {
      root.TrangBi3D.veTrangBi3D(ctx, be, x + dx, y + dy, co, t);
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
    // Phối cảnh 3D uốn lượn nhẹ (yaw foreshortening + nghiêng thân theo đòn đánh, thay đứng phẳng 2D!)
    var yawH = phase === "lunge" ? (0.9 + 0.14 * Math.sin(atkT * Math.PI)) : (0.96 + 0.04 * Math.cos(t * 2.2 + (laChi ? 0 : 1.5)));
    var shearH = phase === "lunge" ? -0.1 * Math.sin(atkT * Math.PI) : (Math.sin(t * 2.2 + (laChi ? 0 : 1.5)) * 0.035);
    ctx.transform(sx * yawH, shearH, 0, sy, 0, 0);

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

    // Vòng phép 3D nằm nghiêng trên mặt đất dưới chân Boss (elip phối cảnh xoay cực đẹp!)
    if (cap >= 1 || chargeT > 0) {
      ctx.save();
      ctx.translate(0, co * 0.44);
      ctx.scale(1, 0.34);
      ctx.rotate(t * (chargeT > 0 ? 2.8 : (cap >= 2 ? 1.2 : 0.7)));
      ctx.strokeStyle = chargeT > 0 ? "rgba(255,95,95,0.82)" : ("rgba(" + rgb + ",0.68)");
      ctx.lineWidth = 5;
      ctx.setLineDash([20, 12]);
      ctx.beginPath();
      ctx.arc(0, 0, co * 0.56, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
      ctx.restore();
    }

    // Chuyển động uốn lượn 3D hình số 8 (yaw nghiêng góc + độ sâu thở 3D!)
    var swayX = Math.sin(t * 1.9) * co * 0.055;
    var swayY = Math.sin(t * 3.8) * co * 0.028;
    var yawB = 0.94 + 0.06 * Math.abs(Math.cos(t * 1.9));
    var shearB = Math.cos(t * 1.9) * 0.045;
    ctx.translate(swayX, swayY);
    ctx.rotate(rot + Math.cos(t * 1.9) * 0.035);
    var scx = (1 - tho * 0.6) * (1 + chargeT * 0.08) * yawB;
    var scy = (1 + tho) * (1 - chargeT * 0.06);
    ctx.transform(scx, shearB, 0, scy, 0, 0);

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

  // VŨ KHÍ 3D ULTRA-HD (dùng ảnh sprite 3D thật nếu có + bộ vẽ kim loại pha lê đa tầng siêu sắc nét)
  function veVuKhi3D(ctx, idx, x, y, sz, rot, t) {
    var k = "vk_" + (idx || 0);
    var sp = sanSang(k);
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate(rot || 0);
    var r = (sz || 56) * 0.5;
    if (sp) {
      ctx.drawImage(sp, -r * 1.15, -r * 1.15, r * 2.3, r * 2.3);
      ctx.restore();
      return;
    }
    var pulse = 0.78 + 0.22 * Math.sin((t || 0) * 6);
    var ink = "#1e1b4b";
    ctx.lineJoin = "round"; ctx.lineCap = "round";

    if (idx === 0) {
      // 0: KIẾM ÁNH SAO PHA LÊ 3D
      veQuang(ctx, 0, 0, r * 1.4, "56,189,248", 0.5 * pulse);
      ctx.rotate(-0.78);
      // Lưỡi kiếm vát 2 mặt sáng-tối tạo khối 3D
      var bg0 = ctx.createLinearGradient(-r * 0.2, -r, r * 0.2, r * 0.35);
      bg0.addColorStop(0, "#ffffff"); bg0.addColorStop(0.45, "#7dd3fc"); bg0.addColorStop(1, "#0284c7");
      ctx.fillStyle = bg0; ctx.strokeStyle = ink; ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(0, -r * 1.08); ctx.lineTo(r * 0.22, -r * 0.72); ctx.lineTo(r * 0.16, r * 0.34);
      ctx.lineTo(-r * 0.16, r * 0.34); ctx.lineTo(-r * 0.22, -r * 0.72); ctx.closePath();
      ctx.fill(); ctx.stroke();
      // Sống kiếm ánh bạc lấp lánh
      ctx.fillStyle = "rgba(255,255,255,0.85)";
      ctx.beginPath();
      ctx.moveTo(0, -r * 1.04); ctx.lineTo(r * 0.08, -r * 0.65); ctx.lineTo(r * 0.05, r * 0.3); ctx.lineTo(0, r * 0.3); ctx.closePath();
      ctx.fill();
      // Chắn kiếm cánh vàng chạm ngọc
      var gd0 = ctx.createLinearGradient(-r * 0.5, r * 0.2, r * 0.5, r * 0.5);
      gd0.addColorStop(0, "#fef08a"); gd0.addColorStop(0.5, "#f59e0b"); gd0.addColorStop(1, "#b45309");
      ctx.fillStyle = gd0;
      ctx.beginPath();
      ctx.moveTo(-r * 0.52, r * 0.22); ctx.quadraticCurveTo(0, r * 0.45, r * 0.52, r * 0.22);
      ctx.lineTo(r * 0.38, r * 0.46); ctx.quadraticCurveTo(0, r * 0.56, -r * 0.38, r * 0.46); ctx.closePath();
      ctx.fill(); ctx.stroke();
      // Chuôi & ngọc ngôi sao hồng
      ctx.fillStyle = "#7c3aed"; rr(ctx, -r * 0.1, r * 0.44, r * 0.2, r * 0.44, 4); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#facc15"; ctx.beginPath(); ctx.arc(0, r * 0.94, r * 0.15, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#ec4899"; ctx.beginPath(); ctx.arc(0, r * 0.38, r * 0.13, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (idx === 1) {
      // 1: QUYỀN TRƯỢNG PHƯỢNG HOÀNG LỬA 3D
      veQuang(ctx, r * 0.15, -r * 0.2, r * 1.45, "251,146,60", 0.62 * pulse);
      ctx.rotate(-0.7);
      // Thân trượng vàng ánh kim
      var st1 = ctx.createLinearGradient(-r * 0.12, 0, r * 0.12, 0);
      st1.addColorStop(0, "#fef08a"); st1.addColorStop(0.5, "#d97706"); st1.addColorStop(1, "#78350f");
      ctx.fillStyle = st1; ctx.strokeStyle = ink; ctx.lineWidth = 2.4;
      rr(ctx, -r * 0.1, -r * 0.25, r * 0.2, r * 1.25, 6); ctx.fill(); ctx.stroke();
      // Cánh phượng hoàng ôm ngọc lửa
      ctx.fillStyle = "#f59e0b";
      ctx.beginPath();
      ctx.moveTo(-r * 0.12, -r * 0.15); ctx.quadraticCurveTo(-r * 0.68, -r * 0.38, -r * 0.48, -r * 0.85);
      ctx.quadraticCurveTo(-r * 0.26, -r * 0.52, -r * 0.1, -r * 0.32); ctx.closePath(); ctx.fill(); ctx.stroke();
      ctx.beginPath();
      ctx.moveTo(r * 0.12, -r * 0.15); ctx.quadraticCurveTo(r * 0.68, -r * 0.38, r * 0.48, -r * 0.85);
      ctx.quadraticCurveTo(r * 0.26, -r * 0.52, r * 0.1, -r * 0.32); ctx.closePath(); ctx.fill(); ctx.stroke();
      // Quả cầu lửa thiên thạch 3D sáng rực
      var fg1 = ctx.createRadialGradient(-r * 0.12, -r * 0.62, r * 0.05, 0, -r * 0.52, r * 0.4);
      fg1.addColorStop(0, "#ffffff"); fg1.addColorStop(0.35, "#fde047"); fg1.addColorStop(0.75, "#f97316"); fg1.addColorStop(1, "#b91c1c");
      ctx.fillStyle = fg1; ctx.beginPath(); ctx.arc(0, -r * 0.52, r * 0.38, 0, Math.PI * 2); ctx.fill(); ctx.stroke();
    } else if (idx === 2) {
      // 2: BÚA SẤM SÉT THIÊN LÔI 3D
      veQuang(ctx, 0, -r * 0.15, r * 1.45, "250,204,21", 0.62 * pulse);
      ctx.rotate(-0.68);
      // Cán búa bọc da + vàng
      ctx.fillStyle = "#92400e"; ctx.strokeStyle = ink; ctx.lineWidth = 2.4;
      rr(ctx, -r * 0.11, -r * 0.25, r * 0.22, r * 1.2, 6); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#facc15"; rr(ctx, -r * 0.15, r * 0.78, r * 0.3, r * 0.18, 5); ctx.fill(); ctx.stroke();
      // Đầu búa khối thép xanh-vàng vát cạnh 3D
      var hg2 = ctx.createLinearGradient(-r * 0.62, -r * 0.85, r * 0.62, -r * 0.15);
      hg2.addColorStop(0, "#93c5fd"); hg2.addColorStop(0.45, "#1d4ed8"); hg2.addColorStop(1, "#1e1b4b");
      ctx.fillStyle = hg2;
      rr(ctx, -r * 0.64, -r * 0.82, r * 1.28, r * 0.68, 12); ctx.fill(); ctx.stroke();
      // Viền vàng 2 đầu búa
      ctx.fillStyle = "#facc15";
      rr(ctx, -r * 0.68, -r * 0.8, r * 0.18, r * 0.64, 5); ctx.fill(); ctx.stroke();
      rr(ctx, r * 0.5, -r * 0.8, r * 0.18, r * 0.64, 5); ctx.fill(); ctx.stroke();
      // Tia sét pha lê rực giữa đầu búa
      ctx.fillStyle = "#fef08a";
      ctx.beginPath();
      ctx.moveTo(r * 0.08, -r * 0.74); ctx.lineTo(-r * 0.16, -r * 0.46); ctx.lineTo(r * 0.02, -r * 0.46);
      ctx.lineTo(-r * 0.1, -r * 0.22); ctx.lineTo(r * 0.2, -r * 0.52); ctx.lineTo(r * 0.02, -r * 0.52);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else if (idx === 3) {
      // 3: CUNG BĂNG PHA LÊ 3D (VŨ KHÍ MỚI!)
      veQuang(ctx, 0, 0, r * 1.45, "103,232,249", 0.6 * pulse);
      ctx.strokeStyle = "#e0f2fe"; ctx.lineWidth = 2.5;
      ctx.beginPath(); ctx.moveTo(-r * 0.28, -r * 0.85); ctx.lineTo(-r * 0.52, 0); ctx.lineTo(-r * 0.28, r * 0.85); ctx.stroke();
      // Thân cung pha lê xanh uốn cong 3D
      var cg3 = ctx.createLinearGradient(-r * 0.3, -r, r * 0.55, r);
      cg3.addColorStop(0, "#ffffff"); cg3.addColorStop(0.5, "#38bdf8"); cg3.addColorStop(1, "#0369a1");
      ctx.strokeStyle = ink; ctx.lineWidth = 10;
      ctx.beginPath(); ctx.arc(-r * 0.32, 0, r * 0.86, -1.35, 1.35); ctx.stroke();
      ctx.strokeStyle = cg3; ctx.lineWidth = 6;
      ctx.beginPath(); ctx.arc(-r * 0.32, 0, r * 0.86, -1.35, 1.35); ctx.stroke();
      // Mũi tên băng kim cương sáng chói
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.moveTo(-r * 0.52, 0); ctx.lineTo(r * 0.85, 0); ctx.stroke();
      ctx.fillStyle = "#67e8f9"; ctx.strokeStyle = ink; ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(r * 1.0, 0); ctx.lineTo(r * 0.62, -r * 0.22); ctx.lineTo(r * 0.72, 0); ctx.lineTo(r * 0.62, r * 0.22);
      ctx.closePath(); ctx.fill(); ctx.stroke();
    } else {
      // 4: ĐẠI PHÁO CẦU VỒNG THẦN THOẠI 3D (VŨ KHÍ TỐI THƯỢNG MỚI!)
      veQuang(ctx, 0, 0, r * 1.55, "232,121,249", 0.68 * pulse);
      ctx.rotate(-0.35);
      // Nòng pháo ngọc trai - vàng vát 3D
      var pg4 = ctx.createLinearGradient(0, -r * 0.45, 0, r * 0.45);
      pg4.addColorStop(0, "#ffffff"); pg4.addColorStop(0.45, "#f5d0fe"); pg4.addColorStop(1, "#7e22ce");
      ctx.fillStyle = pg4; ctx.strokeStyle = ink; ctx.lineWidth = 2.4;
      ctx.beginPath();
      ctx.moveTo(-r * 0.78, -r * 0.28); ctx.lineTo(r * 0.66, -r * 0.44);
      ctx.lineTo(r * 0.66, r * 0.44); ctx.lineTo(-r * 0.78, r * 0.28); ctx.closePath();
      ctx.fill(); ctx.stroke();
      // 3 đai cầu vồng phát sáng quanh nòng pháo
      var rb = ["#f43f5e", "#facc15", "#38bdf8"];
      for (var ri = 0; ri < 3; ri++) {
        ctx.fillStyle = rb[ri];
        rr(ctx, -r * 0.42 + ri * r * 0.34, -r * (0.34 + ri * 0.04), r * 0.16, r * (0.68 + ri * 0.08), 4);
        ctx.fill(); ctx.stroke();
      }
      // Miệng pháo vàng rực + ngôi sao năng lượng
      ctx.fillStyle = "#facc15"; rr(ctx, r * 0.56, -r * 0.5, r * 0.22, r * 1.0, 7); ctx.fill(); ctx.stroke();
      ctx.fillStyle = "#fef08a";
      ctx.beginPath(); ctx.arc(r * 0.86, 0, r * 0.18, 0, Math.PI * 2); ctx.fill();
    }
    ctx.restore();
  }

  // HIỆU ỨNG ĐÒN TẤN CÔNG ULTRA-HD 5 VŨ KHÍ ĐA PHA — 0 shadowBlur!
  // opts: { donIdx, k, hx, hy, qx, qy, qCo, chiMang, W, H }
  function veDonTanCong(ctx, opts) {
    var don = opts.donIdx || 0;
    var k = Math.max(0, Math.min(1, opts.k || 0));
    var hx = opts.hx, hy = opts.hy, qx = opts.qx, qy = opts.qy;
    var qCo = opts.qCo || 220;
    var cm = !!opts.chiMang;
    var nowS = (Date.now() % 100000) * 0.001;
    var rgbList = ["125,211,252", "251,146,60", "250,204,21", "103,232,249", "232,121,249"];
    var hexList = ["#38bdf8", "#fb923c", "#facc15", "#22d3ee", "#e879f9"];
    var rgbC = rgbList[don] || "125,211,252";
    var hexC = hexList[don] || "#38bdf8";

    // Pha tụ lực (0..0.22): Triệu hồi vũ khí 3D + vòng sáng co tụ năng lượng
    if (k < 0.22) {
      var p = k / 0.22;
      veQuang(ctx, hx + 38, hy - 22, (32 + p * 60) * (cm ? 1.3 : 1), rgbC, 0.78);
      ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3.5;
      ctx.beginPath(); ctx.arc(hx + 38, hy - 22, (1 - p) * 68 + 14, 0, Math.PI * 2); ctx.stroke();
      ctx.strokeStyle = hexC; ctx.lineWidth = 3;
      ctx.beginPath(); ctx.arc(hx + 38, hy - 22, (1 - p) * 44 + 20, p * 4, p * 4 + Math.PI * 1.4); ctx.stroke();
      veVuKhi3D(ctx, don, hx + 38, hy - 22, (cm ? 86 : 68) * (0.75 + p * 0.35), -0.4 + p * 0.6, nowS);
      return;
    }

    // Pha tung đòn bay (0.22..0.64)
    if (k < 0.64) {
      var f = (k - 0.22) / 0.42;
      var ease = 1 - Math.pow(1 - f, 2.2);
      var ex = hx + (qx - hx) * ease;
      var ey = hy + (qy - hy) * ease - Math.sin(ease * Math.PI) * 58;

      if (don === 0) {
        // 0: KIẾM ÁNH SAO PHA LÊ — Vũ khí 3D xoay + trăng khuyết ánh sao đôi + vệt sao
        for (var s0 = 4; s0 >= 1; s0--) {
          var sf = Math.max(0, ease - s0 * 0.06);
          var sx0 = hx + (qx - hx) * sf, sy0 = hy + (qy - hy) * sf - Math.sin(sf * Math.PI) * 58;
          veQuang(ctx, sx0, sy0, (cm ? 44 : 32) * (1 - s0 * 0.14), "125,211,252", 0.55 - s0 * 0.1);
        }
        veQuang(ctx, ex, ey, cm ? 105 : 78, "125,211,252", 0.85);
        ctx.save();
        ctx.translate(ex, ey);
        ctx.rotate(-0.4 + ease * 0.55);
        var sc = cm ? 1.38 : 1.08;
        ctx.scale(sc, sc);
        ctx.fillStyle = "#38bdf8";
        ctx.beginPath(); ctx.arc(0, 0, 58, -1.2, 1.2); ctx.arc(-20, 0, 50, 1.1, -1.1, true); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#fef08a";
        ctx.beginPath(); ctx.arc(5, 0, 51, -1.0, 1.0); ctx.arc(-11, 0, 44, 0.92, -0.92, true); ctx.closePath(); ctx.fill();
        ctx.fillStyle = "#ffffff";
        ctx.beginPath(); ctx.arc(9, 0, 44, -0.82, 0.82); ctx.arc(-5, 0, 39, 0.78, -0.78, true); ctx.closePath(); ctx.fill();
        ctx.restore();
        veVuKhi3D(ctx, 0, ex - 18, ey, cm ? 84 : 66, ease * 10, nowS);
      } else if (don === 1) {
        // 1: QUYỀN TRƯỢNG PHƯỢNG HOÀNG LỬA — Ruy-băng thiên thạch + vòng xoáy lửa rực
        veVuKhi3D(ctx, 1, hx + 44, hy - 26, 72, 0.45, nowS);
        for (var tr = 6; tr >= 1; tr--) {
          var tf = Math.max(0, ease - tr * 0.05);
          var tx = hx + (qx - hx) * tf;
          var ty = hy + (qy - hy) * tf - Math.sin(tf * Math.PI) * 58 + Math.sin(tr * 1.6 + nowS * 20) * 6;
          ctx.fillStyle = tr % 2 === 0 ? "rgba(251,146,60,0.55)" : "rgba(239,68,68,0.42)";
          ctx.beginPath(); ctx.arc(tx, ty, (cm ? 38 : 30) * (1 - tr * 0.11), 0, Math.PI * 2); ctx.fill();
        }
        veQuang(ctx, ex, ey, cm ? 122 : 92, "255,120,40", 0.9);
        ctx.fillStyle = "#dc2626"; ctx.beginPath(); ctx.arc(ex, ey, cm ? 46 : 36, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#fb923c"; ctx.beginPath(); ctx.arc(ex - 3, ey - 3, cm ? 36 : 28, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#fef08a"; ctx.beginPath(); ctx.arc(ex - 6, ey - 6, cm ? 24 : 18, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = "#ffffff"; ctx.beginPath(); ctx.arc(ex - 8, ey - 8, cm ? 12 : 9, 0, Math.PI * 2); ctx.fill();
      } else if (don === 2) {
        // 2: BÚA SẤM SÉT THIÊN LÔI — Búa 3D giáng trời + lưới sét xanh-vàng rạch màn hình
        ctx.fillStyle = "rgba(15,23,42," + (0.3 * Math.sin(f * Math.PI)) + ")";
        ctx.fillRect(0, 0, opts.W || 1280, opts.H || 720);
        veQuang(ctx, qx, qy, qCo * (cm ? 1.05 : 0.78), "250,204,21", 0.88);
        var soTia = cm ? 4 : 3;
        for (var st = 0; st < soTia; st++) {
          var offX = (st - (soTia - 1) * 0.5) * 42;
          veTiaSet(ctx, qx + offX, 0, qx + offX * 0.28, qy + qCo * 0.14, cm ? 12 : 9, st % 2 === 0 ? "#facc15" : "#38bdf8");
          veTiaSet(ctx, qx + offX, 0, qx + offX * 0.28, qy + qCo * 0.14, cm ? 5 : 3.5, "#ffffff");
        }
        veVuKhi3D(ctx, 2, qx, qy - qCo * 0.55 * (1 - ease) - 22, cm ? 110 : 88, -0.8 + ease * 1.4, nowS);
      } else if (don === 3) {
        // 3: CUNG BĂNG PHA LÊ — Loạt 3 mũi tên băng kim cương sáng rực bay theo quỹ đạo cầu vồng!
        veVuKhi3D(ctx, 3, hx + 40, hy - 18, 76, -0.15, nowS);
        for (var ar = -1; ar <= 1; ar++) {
          var af = Math.max(0, Math.min(1, ease * 1.15 - Math.abs(ar) * 0.08));
          var ax = hx + (qx - hx) * af;
          var ay = hy + (qy - hy) * af - Math.sin(af * Math.PI) * (54 + ar * 34);
          var angA = Math.atan2((qy - hy) - Math.cos(af * Math.PI) * 90, qx - hx);
          veQuang(ctx, ax, ay, cm ? 54 : 40, "103,232,249", 0.72);
          ctx.save();
          ctx.translate(ax, ay); ctx.rotate(angA);
          ctx.strokeStyle = "#38bdf8"; ctx.lineWidth = cm ? 8 : 6;
          ctx.beginPath(); ctx.moveTo(-48, 0); ctx.lineTo(18, 0); ctx.stroke();
          ctx.strokeStyle = "#ffffff"; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(-44, 0); ctx.lineTo(20, 0); ctx.stroke();
          ctx.fillStyle = "#e0f2fe";
          ctx.beginPath(); ctx.moveTo(34, 0); ctx.lineTo(12, -12); ctx.lineTo(17, 0); ctx.lineTo(12, 12); ctx.closePath(); ctx.fill();
          ctx.restore();
        }
      } else {
        // 4: ĐẠI PHÁO CẦU VỒNG THẦN THOẠI — Chùm tia năng lượng cầu vồng 5 sắc rực rỡ nhất game!
        veVuKhi3D(ctx, 4, hx + 46, hy - 14, 92, -0.1, nowS);
        var cols5 = ["#f43f5e", "#fb923c", "#facc15", "#34d399", "#38bdf8"];
        var bw5 = (cm ? 16 : 12) * (0.65 + 0.35 * Math.sin(f * Math.PI));
        var bx2 = hx + 72 + (qx - hx - 72) * Math.min(1, ease * 1.45);
        var by2 = hy - 14 + (qy - (hy - 14)) * Math.min(1, ease * 1.45);
        veQuang(ctx, bx2, by2, cm ? 120 : 90, "232,121,249", 0.85);
        ctx.save();
        ctx.lineCap = "round";
        for (var ci = 0; ci < 5; ci++) {
          var oy5 = (ci - 2) * bw5 * 0.85;
          ctx.strokeStyle = cols5[ci];
          ctx.lineWidth = bw5;
          ctx.beginPath(); ctx.moveTo(hx + 68, hy - 14 + oy5 * 0.4); ctx.lineTo(bx2, by2 + oy5); ctx.stroke();
        }
        ctx.strokeStyle = "#ffffff"; ctx.lineWidth = bw5 * 0.7;
        ctx.beginPath(); ctx.moveTo(hx + 68, hy - 14); ctx.lineTo(bx2, by2); ctx.stroke();
        ctx.restore();
      }
      return;
    }

    // Pha nổ va chạm Ultra-HD (0.64..1.0): Sóng xung kích đa tầng + ngôi sao / tinh thể băng / cầu vồng
    var b = (k - 0.64) / 0.36;
    var inv = 1 - b;
    veQuang(ctx, qx, qy, qCo * (0.5 + b * 0.85) * (cm ? 1.3 : 1), rgbC, inv * 0.94);

    ctx.save();
    ctx.globalAlpha = inv;
    ctx.strokeStyle = "#ffffff";
    ctx.lineWidth = Math.max(2, 12 * inv);
    ctx.beginPath(); ctx.arc(qx, qy, qCo * (0.2 + b * 0.9), 0, Math.PI * 2); ctx.stroke();

    ctx.strokeStyle = hexC;
    ctx.lineWidth = Math.max(2, 8 * inv);
    ctx.beginPath(); ctx.arc(qx, qy, qCo * (0.12 + b * 1.18), 0, Math.PI * 2); ctx.stroke();

    if (don === 3) {
      // Hoa tuyết tinh thể băng 6 cánh khi trúng Cung Băng Pha Lê
      ctx.strokeStyle = "#e0f2fe"; ctx.lineWidth = Math.max(2, 7 * inv);
      var flR = qCo * (0.48 + b * 0.45);
      for (var fi = 0; fi < 6; fi++) {
        var fa = fi * Math.PI / 3 + b * 0.5;
        ctx.beginPath(); ctx.moveTo(qx, qy); ctx.lineTo(qx + Math.cos(fa) * flR, qy + Math.sin(fa) * flR); ctx.stroke();
      }
    } else if (don === 4) {
      // Siêu tân tinh 8 tia cầu vồng khi trúng Đại Pháo Cầu Vồng
      var rb8 = ["#f43f5e", "#fb923c", "#facc15", "#34d399", "#38bdf8", "#a855f7", "#ec4899", "#ffffff"];
      var spR = qCo * (0.58 + b * 0.55);
      for (var r8 = 0; r8 < 8; r8++) {
        var ra = r8 * Math.PI / 4 + b * 0.8;
        ctx.strokeStyle = rb8[r8]; ctx.lineWidth = Math.max(3, 10 * inv);
        ctx.beginPath(); ctx.moveTo(qx + Math.cos(ra) * 14, qy + Math.sin(ra) * 14); ctx.lineTo(qx + Math.cos(ra) * spR, qy + Math.sin(ra) * spR); ctx.stroke();
      }
    } else if (don === 0 || cm) {
      // Đường chém chữ X siêu sắc nét
      ctx.strokeStyle = "#ffffff";
      ctx.lineWidth = Math.max(3, 13 * inv);
      var sl = qCo * (0.58 + b * 0.38);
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
    veThoiTiet3D(ctx, W, H, t || 0);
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

    // Hào quang tiến hóa 3D của cầu thủ nhí
    if (root.TienHoaNV && typeof root.TienHoaNV.veHaoQuang3D === "function") {
      root.TienHoaNV.veHaoQuang3D(ctx, opts.id || "lucie", 0, -8, 68, t);
    }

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
    // Uốn lượn 3D nghiêng vai & đổ người bắt bóng tự nhiên
    var gkYaw = 0.94 + 0.06 * Math.abs(Math.cos(t * 2.8));
    var gkShear = Math.sin(t * 2.8) * 0.045 + (rot || 0) * 0.14;
    ctx.transform(sc * gkYaw, gkShear * sc, 0, sc, 0, 0);

    // Bong san
    ctx.fillStyle = "rgba(5,25,12,0.34)";
    ctx.beginPath(); ctx.ellipse(0, 46, 32, 9, 0, 0, Math.PI * 2); ctx.fill();

    // Uu tien sprite Thu Mon 3D Pixar that (gk_<ma>) neu da tai!
    if (!opts.kidId && an && an.h) {
      var spAn = sanSang("gk_" + an.h);
      if (spAn) {
        if (an.boss) veQuang(ctx, 0, -14, 62, "250,204,21", 0.52);
        var szAn = an.boss ? 148 : 132;
        ctx.drawImage(spAn, -szAn * 0.5, -szAn * 0.64, szAn, szAn);
        ctx.restore();
        return;
      }
    }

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
    veThoiTiet3D(ctx, W, H, t || 0, chuDe === "noel" ? "tuyet_roi" : null);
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

  // Xe truot tuyet co tich + tuan loc phi nuoc dai + uon luon 3D muot ma
  function veXeTruotCaoCap(ctx, opts) {
    var x = opts.x, y = opts.y, t = opts.t || 0, laChi = opts.be !== "lucas";
    var tilt = opts.tilt || 0;
    var sc = opts.sc || 1;
    var ink = "#2b1224";
    var waveY = Math.sin(t * 3.4) * 5.5;
    var waveRoll = Math.cos(t * 3.4) * 0.05;

    ctx.save();
    ctx.translate(x, y + waveY);
    ctx.rotate(tilt + waveRoll);
    ctx.transform(sc, Math.sin(t * 2.5) * 0.03 * sc, 0, sc, 0, 0);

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

    // Hào quang tiến hóa 3D nhẹ cho nông dân nhí
    if (root.TienHoaNV && typeof root.TienHoaNV.veHaoQuang3D === "function") {
      root.TienHoaNV.veHaoQuang3D(ctx, opts.who || "lucie", 0, -14, 42, t);
    }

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

  // Hop qua 3D Ultra-HD xoay nhao lon phoi canh 3D that (khong xoay phang 2D!)
  function veHopQua3D(ctx, g, chuDe, mauQua) {
    ctx.save();
    ctx.translate(g.x, g.y);
    var ang = g.xoay || 0;
    ctx.rotate(ang * 0.55);
    var perspX = 0.72 + 0.28 * Math.abs(Math.cos(ang * 1.4));
    ctx.transform(perspX, Math.sin(ang * 1.4) * 0.14, 0, 1, 0, 0);
    var col = g.vang ? "#f59e0b" : ((mauQua && mauQua[g.mau]) || "#ec4899");
    var r = g.vang ? 21 : 18;
    if (g.vang) veQuang(ctx, 0, 0, 42, "255,216,77", 0.85);
    else veQuang(ctx, 0, 0, 26, "255,255,255", 0.35);

    var bg = ctx.createLinearGradient(-r, -r, r, r);
    bg.addColorStop(0, g.vang ? "#fef08a" : "#ffffff");
    bg.addColorStop(0.28, col);
    bg.addColorStop(1, g.vang ? "#b45309" : "#1e1b4b");
    ctx.fillStyle = bg; ctx.strokeStyle = "#1e1b4b"; ctx.lineWidth = 2.4;
    rr(ctx, -r, -r * 0.82, r * 2, r * 1.72, 6); ctx.fill(); ctx.stroke();
    // Nap hop qua noi khoi 3D
    ctx.fillStyle = col;
    rr(ctx, -r * 1.08, -r * 0.96, r * 2.16, r * 0.45, 5); ctx.fill(); ctx.stroke();
    // Dai ruy-bang vang anh kim
    ctx.fillStyle = g.vang ? "#ef4444" : "#fde047";
    ctx.fillRect(-r * 0.18, -r * 0.94, r * 0.36, r * 1.82);
    ctx.fillRect(-r, -r * 0.12, r * 2, r * 0.32);
    // No 2 canh 3D
    ctx.beginPath();
    ctx.ellipse(-r * 0.35, -r * 1.1, r * 0.34, r * 0.2, -0.35, 0, Math.PI * 2);
    ctx.ellipse(r * 0.35, -r * 1.1, r * 0.34, r * 0.2, 0.35, 0, Math.PI * 2);
    ctx.fill(); ctx.stroke();
    // Anh phan quang bong
    ctx.fillStyle = "rgba(255,255,255,0.45)";
    rr(ctx, -r * 0.78, -r * 0.78, r * 0.42, r * 0.2, 3); ctx.fill();
    ctx.restore();
  }

  // ==================== 5. HỆ THỐNG THỜI TIẾT ĐỘNG & NGÀY/ĐÊM 3D (60FPS CHUẨN TV LG) ====================
  var WX_SEEDS = null;
  function taoHatThoiTiet() {
    if (WX_SEEDS) return WX_SEEDS;
    WX_SEEDS = [];
    var n = laTV() ? 18 : 34;
    for (var i = 0; i < n; i++) {
      WX_SEEDS.push({
        rx: (i * 0.6180339) % 1,
        ry: (i * 0.381966 + 0.17) % 1,
        z: 0.45 + ((i * 7) % 10) * 0.08, // chiều sâu 3D (gần to nhanh, xa nhỏ chậm!)
        ph: i * 1.37
      });
    }
    return WX_SEEDS;
  }
  var _wxCfgMode = null, _wxCfgAt = 0;
  function _xoaWxCache() { _wxCfgAt = 0; }
  if (root.addEventListener) {
    root.addEventListener("storage", _xoaWxCache);
    root.addEventListener("dongbo", _xoaWxCache);
  }
  function docCheDoThoiTiet(macDinh) {
    var now = Date.now();
    if (!_wxCfgAt || now - _wxCfgAt > 30000) {
      _wxCfgAt = now;
      _wxCfgMode = null;
      try {
        var cfg = JSON.parse(localStorage.getItem("ll_bome_cfg") || "null");
        if (cfg && cfg.thoiTiet && cfg.thoiTiet !== "auto") _wxCfgMode = cfg.thoiTiet;
      } catch (e) {}
    }
    if (_wxCfgMode) return _wxCfgMode;
    if (macDinh) return macDinh;
    var h = new Date().getHours();
    if (h >= 6 && h < 11) return "binh_minh";
    if (h >= 16 && h < 19) return "hoang_hon";
    if (h >= 19 || h < 5) return "sao_bang";
    return "binh_minh";
  }
  function veThoiTiet3D(ctx, W, H, t, modeOverride) {
    var mode = docCheDoThoiTiet(modeOverride);
    var arr = taoHatThoiTiet();
    var tt = t || (Date.now() * 0.001);
    ctx.save();
    if (mode === "hoang_hon") {
      // Ánh hoàng hôn vàng cam ấm áp + đom đóm 3D lượn nhẹ
      var gH = ctx.createLinearGradient(0, 0, 0, H * 0.55);
      gH.addColorStop(0, "rgba(249,115,22,0.16)");
      gH.addColorStop(1, "rgba(236,72,153,0)");
      ctx.fillStyle = gH; ctx.fillRect(0, 0, W, H * 0.55);
      for (var i0 = 0; i0 < arr.length; i0++) {
        var s0 = arr[i0];
        var x0 = ((s0.rx * W + Math.sin(tt * 0.9 + s0.ph) * 42 * s0.z) % W + W) % W;
        var y0 = ((s0.ry * H * 0.72 - tt * 14 * s0.z) % (H * 0.72) + H * 0.72) % (H * 0.72);
        var a0 = 0.35 + 0.45 * Math.sin(tt * 3.2 + s0.ph);
        ctx.fillStyle = "rgba(254,240,138," + Math.max(0.1, a0).toFixed(2) + ")";
        ctx.beginPath(); ctx.arc(x0, y0, 2.2 + s0.z * 2.4, 0, Math.PI * 2); ctx.fill();
      }
    } else if (mode === "sao_bang") {
      // Mưa sao băng 3D xẹt ngang bầu trời + bụi tinh tú chiều sâu
      for (var i1 = 0; i1 < 4; i1++) {
        var cyc = (tt * 0.52 + i1 * 0.77) % 2.4;
        if (cyc < 0.75) {
          var sx = W * (0.18 + i1 * 0.24) + cyc * W * 0.38;
          var sy = H * (0.04 + (i1 % 2) * 0.1) + cyc * H * 0.22;
          var sg = ctx.createLinearGradient(sx, sy, sx - 90, sy - 38);
          sg.addColorStop(0, "rgba(255,255,255,0.92)");
          sg.addColorStop(0.4, "rgba(253,224,71,0.55)");
          sg.addColorStop(1, "rgba(56,189,248,0)");
          ctx.strokeStyle = sg; ctx.lineWidth = 3;
          ctx.beginPath(); ctx.moveTo(sx, sy); ctx.lineTo(sx - 90, sy - 38); ctx.stroke();
          ctx.fillStyle = "#ffffff";
          ctx.beginPath(); ctx.arc(sx, sy, 3.2, 0, Math.PI * 2); ctx.fill();
        }
      }
      for (var j1 = 0; j1 < Math.min(14, arr.length); j1++) {
        var p1 = arr[j1];
        var al = 0.25 + 0.55 * Math.abs(Math.sin(tt * 2.4 + p1.ph));
        ctx.fillStyle = "rgba(224,242,254," + al.toFixed(2) + ")";
        ctx.beginPath(); ctx.arc(p1.rx * W, p1.ry * H * 0.45, 1.5 + p1.z * 1.6, 0, Math.PI * 2); ctx.fill();
      }
    } else if (mode === "tuyet_roi") {
      // Tuyết rơi xoáy 3D đa lớp (hạt gần to & nhanh, hạt xa nhỏ & chậm)
      for (var i2 = 0; i2 < arr.length; i2++) {
        var s2 = arr[i2];
        var x2 = ((s2.rx * W + Math.sin(tt * 1.4 + s2.ph) * 55 * s2.z + tt * 18 * s2.z) % W + W) % W;
        var y2 = ((s2.ry * H + tt * (34 + s2.z * 52)) % H + H) % H;
        ctx.fillStyle = "rgba(255,255,255," + (0.38 + s2.z * 0.45).toFixed(2) + ")";
        ctx.beginPath(); ctx.arc(x2, y2, 1.8 + s2.z * 3.1, 0, Math.PI * 2); ctx.fill();
      }
    } else {
      // Bình minh nắng vàng + hạt sáng lấp lánh nhẹ
      var gB = ctx.createLinearGradient(0, 0, W * 0.5, H * 0.5);
      gB.addColorStop(0, "rgba(254,240,138,0.16)");
      gB.addColorStop(1, "rgba(254,240,138,0)");
      ctx.fillStyle = gB; ctx.fillRect(0, 0, W, H * 0.5);
      for (var i3 = 0; i3 < Math.min(18, arr.length); i3++) {
        var s3 = arr[i3];
        var x3 = ((s3.rx * W + Math.sin(tt * 0.7 + s3.ph) * 28) % W + W) % W;
        var y3 = ((s3.ry * H * 0.65 - tt * 10 * s3.z) % (H * 0.65) + H * 0.65) % (H * 0.65);
        ctx.fillStyle = "rgba(255,255,255," + (0.22 + 0.35 * Math.abs(Math.sin(tt * 2 + s3.ph))).toFixed(2) + ")";
        ctx.beginPath(); ctx.arc(x3, y3, 1.6 + s3.z * 1.8, 0, Math.PI * 2); ctx.fill();
      }
    }
    ctx.restore();
  }

  root.DoHoa = {
    laTV: laTV,
    taiAnh: taiAnh,
    taiSprite: taiSprite,
    catNenTrang: catNenTrang,
    layMat: layMat,
    sanSang: sanSang,
    veQuang: veQuang,
    veAnhCover: veAnhCover,
    veAnhFlashTrang: veAnhFlashTrang,
    veMatThat: veMatThat,
    veHiepSi: veHiepSi,
    veBossCaoCap: veBossCaoCap,
    veVuKhi3D: veVuKhi3D,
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
    veHopQua3D: veHopQua3D,
    veBeAoDai: veBeAoDai,
    veKhungGianTet: veKhungGianTet,
    veNongDan: veNongDan,
    veODatCaoCap: veODatCaoCap,
    veNhanThuHoach: veNhanThuHoach,
    veThoiTiet3D: veThoiTiet3D
  };
})(window);
