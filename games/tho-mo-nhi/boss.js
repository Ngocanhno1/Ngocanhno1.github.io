/* Trận đánh BOSS Ultra-HD 2.5D cuối mỗi bài — Thợ Mỏ Nhí (15 Boss x 15 Đấu trường sắc nét).
   Tương thích tuyệt đối Smart TV LG (Chrome 68 / ES2019, 0 inset, 0 shadowBlur). */
(function () {
  const BOSSES = [
    { ten: "Slime Lá Xanh", than: "#4ade80", toi: "#15803d", mat: "#052e16", cao: 5, rong: 6, kieu: "slime" },
    { ten: "Bọ Cạp Cát", than: "#f59e0b", toi: "#92400e", mat: "#3b2106", cao: 5, rong: 7, kieu: "bo" },
    { ten: "Người Tuyết Khổng Lồ", than: "#f1f5f9", toi: "#64748b", mat: "#0f172a", cao: 8, rong: 6, kieu: "tuyet" },
    { ten: "Khỉ Đá Rừng Rậm", than: "#a8a29e", toi: "#44403c", mat: "#fde047", cao: 7, rong: 6, kieu: "khi" },
    { ten: "Bạch Tuộc Biển Sâu", than: "#c084fc", toi: "#6b21a8", mat: "#1e1b4b", cao: 7, rong: 7, kieu: "tuoc" },
    { ten: "Rồng Dung Nham", than: "#ef4444", toi: "#991b1b", mat: "#fde047", cao: 8, rong: 8, kieu: "rong" },
    { ten: "Gấu Kẹo Dẻo", than: "#f472b6", toi: "#be185d", mat: "#3b0764", cao: 8, rong: 7, kieu: "gau" },
    { ten: "Golem Pha Lê", than: "#38bdf8", toi: "#0e7490", mat: "#f0abfc", cao: 9, rong: 8, kieu: "golem" },
    { ten: "Robot Mặt Trăng", than: "#cbd5e1", toi: "#475569", mat: "#22d3ee", cao: 9, rong: 7, kieu: "robot" },
    { ten: "Vua Thiên Hà", than: "#6366f1", toi: "#312e81", mat: "#fde047", cao: 10, rong: 9, kieu: "vua" },
    { ten: "Rồng Pha Lê Băng", than: "#22d3ee", toi: "#0369a1", mat: "#fef08a", cao: 9, rong: 8, kieu: "rong" },
    { ten: "Hiệp Sĩ Kim Cương", than: "#60a5fa", toi: "#1d4ed8", mat: "#f5d0fe", cao: 9, rong: 8, kieu: "golem" },
    { ten: "Kỳ Lân Kẹo Bông", than: "#e879f9", toi: "#86198f", mat: "#fde047", cao: 9, rong: 8, kieu: "gau" },
    { ten: "Phượng Hoàng Ánh Sáng", than: "#fb923c", toi: "#b91c1c", mat: "#fef08a", cao: 10, rong: 9, kieu: "rong" },
    { ten: "Hoàng Đế Vũ Trụ Vô Cực", than: "#a855f7", toi: "#1e1b4b", mat: "#67e8f9", cao: 10, rong: 9, kieu: "vua" }
  ];
  const CANH = [
    ["#38bdf8", "#4ade80", "#8b5a2b"], ["#fbbf24", "#e8cf8a", "#a16207"], ["#bae6fd", "#f4f8ff", "#64748b"], ["#4ade80", "#22c55e", "#4d331c"],
    ["#0284c7", "#fde68a", "#1e3a8a"], ["#f97316", "#7c2d12", "#3a1414"], ["#f9a8d4", "#fbcfe8", "#be185d"], ["#4c1d95", "#a78bfa", "#2e1065"],
    ["#0f172a", "#cbd5e1", "#475569"], ["#312e81", "#4ade80", "#3730a3"],
    ["#0ea5e9", "#cffafe", "#0c4a6e"], ["#1d4ed8", "#93c5fd", "#1e293b"], ["#ec4899", "#fbcfe8", "#831843"], ["#ea580c", "#fef08a", "#7c2d12"], ["#581c87", "#fde047", "#0f172a"]
  ];
  const MON_MAU = { "Toán": "#2563eb", "Tiếng Việt": "#dc2626", "Tiếng Anh": "#16a34a" };
  const coChuAnh = s => /[a-z]{3,}/i.test(s) && !/[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(s.replace(/'[^']*'|"[^"]*"/g, ""));
  const tron = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

  function rrect(g, x, y, w, h, r) {
    r = Math.min(r, w / 2, h / 2);
    g.beginPath(); g.moveTo(x + r, y); g.arcTo(x + w, y, x + w, y + h, r); g.arcTo(x + w, y + h, x, y + h, r);
    g.arcTo(x, y + h, x, y, r); g.arcTo(x, y, x + w, y, r); g.closePath();
  }

  function start(o) {
    const idxMan = Math.max(0, Math.min(BOSSES.length - 1, (o.man || 1) - 1));
    const B = BOSSES[idxMan], C = CANH[idxMan];
    const at = o.amThanh || {}, kb = k => { try { at[k] && at[k](); } catch (e) {} };
    const noi = (t, l) => { try { o.noi && o.noi(t, l); } catch (e) {} };
    const tim0 = o.child === "lucas" ? 4 : 3;
    const S = {
      mauQuai: o.soCau, mauQuaiMax: o.soCau, tim: tim0, idx: 0, hang: o.cauHoi.slice(), sai: [], ds: [], khoa: true, xong: false,
      anim: null, t0: performance.now(), hat: [], so: [], rung: 0, chop: 0, chopDo: 0, slashT: 0, ketThuc: null
    };

    const root = document.createElement("div");
    root.style.cssText = "position:fixed;top:0;left:0;right:0;bottom:0;z-index:99990;display:flex;flex-direction:column;background:#0f172a;font-family:'Baloo 2',system-ui,sans-serif;color:#fff;user-select:none";
    root.innerHTML = `<canvas style="display:block;width:100%;flex:0 0 auto"></canvas>
<div class="bq" style="flex:1;display:flex;flex-direction:column;gap:1.2vh;padding:1.4vh 2vw 2vh;background:linear-gradient(180deg,#1e1b4b,#0f172a);border-top:5px solid #facc15;min-height:0">
 <div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap"><span class="bm" style="border-radius:10px;padding:2px 14px;font-weight:800;font-size:clamp(14px,1.8vw,22px)"></span>
  <span class="bt" style="font-weight:700;color:#fde68a;font-size:clamp(14px,1.8vw,22px)"></span><span style="flex:1"></span>
  <button class="bd" style="font:inherit;font-weight:800;font-size:clamp(14px,1.7vw,20px);border:3px solid #fde047;border-radius:12px;background:linear-gradient(#2563eb,#1d4ed8);color:#fff;padding:3px 16px;cursor:pointer">🔊 Đọc</button></div>
 <div class="bc" style="font-weight:800;font-size:clamp(18px,2.6vw,34px);line-height:1.25;text-shadow:0 2px 0 #000"></div>
 <div class="ba" style="display:grid;grid-template-columns:1fr 1fr;gap:1.2vh 1.4vw;flex:1;min-height:0"></div>
 <div class="bg" style="min-height:1.4em;font-weight:700;font-size:clamp(14px,1.8vw,22px)"></div></div>`;
    document.body.appendChild(root);
    const cv = root.querySelector("canvas"), g = cv.getContext("2d"), q$ = s => root.querySelector(s);
    let W = 0, H = 0, P = 1;
    function doCo() {
      const dt = innerWidth < 700 ? 0.42 : 0.5;
      H = Math.round(innerHeight * dt); W = innerWidth;
      P = window.CHE_DO_TV ? 1 : Math.min(2, devicePixelRatio || 1);
      cv.width = W * P; cv.height = H * P; cv.style.height = H + "px";
      g.setTransform(P, 0, 0, P, 0, 0); g.imageSmoothingEnabled = true;
    }
    doCo(); addEventListener("resize", doCo);
    const mat = new Image(); if (o.faceUrl) mat.src = o.faceUrl;

    /* ---------- Vẽ Đấu Trường & Nhân Vật Ultra-HD 2.5D (0 shadowBlur) ---------- */
    function nen(t) {
      const gr = g.createLinearGradient(0, 0, 0, H);
      gr.addColorStop(0, C[0]); gr.addColorStop(0.68, C[2]); gr.addColorStop(1, "#090d1e");
      g.fillStyle = gr; g.fillRect(0, 0, W, H);
      // Hào quang bầu trời + ngôi sao lung linh
      const aura = g.createRadialGradient(W * 0.5, H * 0.35, 10, W * 0.5, H * 0.35, W * 0.48);
      aura.addColorStop(0, "rgba(255,255,255,.18)"); aura.addColorStop(1, "rgba(255,255,255,0)");
      g.fillStyle = aura; g.fillRect(0, 0, W, H);
      for (let i = 0; i < 32; i++) {
        const al = 0.35 + 0.55 * Math.abs(Math.sin(t * 2 + i));
        g.fillStyle = i % 3 ? "rgba(255,255,255," + al.toFixed(2) + ")" : "rgba(253,224,71," + al.toFixed(2) + ")";
        g.beginPath(); g.arc((i * 107) % W, (i * 59) % (H * 0.62), (i % 2 ? 2.2 : 1.4), 0, Math.PI * 2); g.fill();
      }
      // Dãy núi xa 2.5D
      g.fillStyle = "rgba(15,23,42,.36)";
      g.beginPath(); g.moveTo(0, H * 0.78);
      for (let x = 0; x <= W + 120; x += 120) g.lineTo(x + 60, H * (0.48 + (x % 240 ? 0.08 : 0)));
      g.lineTo(W, H * 0.78); g.closePath(); g.fill();
      // Nền đấu trường lát đá 3D bóng mượt
      const y0 = H * 0.78;
      const gnd = g.createLinearGradient(0, y0, 0, H);
      gnd.addColorStop(0, C[1]); gnd.addColorStop(0.24, C[2]); gnd.addColorStop(1, "#0f172a");
      g.fillStyle = gnd; g.fillRect(0, y0, W, H - y0);
      g.fillStyle = "rgba(255,255,255,.35)"; g.fillRect(0, y0, W, 4);
    }

    function nguoi(x, y, s, t) {
      const nhun = Math.sin(t * 5.5) * s * 0.025, ao = o.mauAo || "#3b82f6", cuocCol = o.mauCuoc || "#38bdf8";
      // Bóng dưới chân
      g.fillStyle = "rgba(0,0,0,.35)"; g.beginPath(); g.ellipse(x, y + 4, s * 0.34, s * 0.09, 0, 0, Math.PI * 2); g.fill();
      // Chân & thân áo giáp tròn mượt 3D
      g.fillStyle = "#1e293b";
      rrect(g, x - s * 0.18, y - s * 0.42, s * 0.14, s * 0.42, s * 0.05); g.fill();
      rrect(g, x + s * 0.04, y - s * 0.42, s * 0.14, s * 0.42, s * 0.05); g.fill();
      const bg = g.createLinearGradient(x - s * 0.24, y - s * 0.94, x + s * 0.24, y - s * 0.4);
      bg.addColorStop(0, "#ffffff"); bg.addColorStop(0.25, ao); bg.addColorStop(1, "#1e1b4b");
      g.fillStyle = bg; rrect(g, x - s * 0.24, y - s * 0.94 + nhun, s * 0.48, s * 0.56, s * 0.14); g.fill();
      g.strokeStyle = "#fde047"; g.lineWidth = 2.5; g.stroke();
      // Tay cầm Cuốc Huyền Thoại Ultra-HD (lưỡi cong ánh kim + lõi phát sáng)
      const vung = S.anim && S.anim.k === "danh" ? Math.sin(Math.min(1, S.anim.p * 2) * Math.PI) : 0;
      g.save(); g.translate(x + s * 0.22, y - s * 0.8 + nhun); g.rotate(-1.05 + vung * 2.35);
      g.strokeStyle = "#92400e"; g.lineWidth = Math.max(4, s * 0.07); g.lineCap = "round";
      g.beginPath(); g.moveTo(0, 0); g.lineTo(0, s * 0.78); g.stroke();
      const pg = g.createLinearGradient(-s * 0.34, s * 0.6, s * 0.34, s * 0.82);
      pg.addColorStop(0, "#ffffff"); pg.addColorStop(0.45, cuocCol); pg.addColorStop(1, "#0f172a");
      g.fillStyle = pg;
      g.beginPath(); g.moveTo(-s * 0.34, s * 0.6); g.quadraticCurveTo(0, s * 0.86, s * 0.34, s * 0.6);
      g.quadraticCurveTo(0, s * 0.68, -s * 0.34, s * 0.6); g.closePath(); g.fill();
      g.strokeStyle = "#ffffff"; g.lineWidth = 2; g.stroke();
      g.fillStyle = "#fef08a"; g.beginPath(); g.arc(0, s * 0.72, s * 0.075, 0, Math.PI * 2); g.fill();
      g.restore();
      // Đầu + Chân dung 3D Pixar của Lucie/Lucas trong khung huy chương vàng
      const rHead = s * 0.31, hy = y - s * 1.24 + nhun;
      g.save(); g.beginPath(); g.arc(x, hy, rHead, 0, Math.PI * 2); g.clip();
      if (mat.complete && mat.naturalWidth) g.drawImage(mat, x - rHead, hy - rHead, rHead * 2, rHead * 2);
      else { g.fillStyle = "#fde68a"; g.fillRect(x - rHead, hy - rHead, rHead * 2, rHead * 2); }
      g.restore();
      g.strokeStyle = "#fde047"; g.lineWidth = Math.max(3, s * 0.035); g.beginPath(); g.arc(x, hy, rHead, 0, Math.PI * 2); g.stroke();
    }

    function quai(x, y, s, t) {
      if (S.mauQuai <= 0 && S.ketThuc) return;
      const u = s / 8, R = B.rong * u, Hh = B.cao * u, nhun = Math.abs(Math.sin(t * 3.2)) * u * 0.65;
      const cx = x, cy = y - Hh * 0.5 - nhun, y0 = y - Hh - nhun;
      const trang = S.chop > 0 && Math.floor(t * 20) % 2 === 0;
      const th = trang ? "#ffffff" : B.than, toi = trang ? "#ffffff" : B.toi;
      // Bóng + hào quang boss
      g.fillStyle = "rgba(0,0,0,.38)"; g.beginPath(); g.ellipse(cx, y + 5, R * 0.55, u * 0.85, 0, 0, Math.PI * 2); g.fill();
      const rg = g.createRadialGradient(cx, cy, R * 0.1, cx, cy, R * 0.72);
      rg.addColorStop(0, trang ? "rgba(255,255,255,.55)" : "rgba(250,204,21,.22)"); rg.addColorStop(1, "rgba(0,0,0,0)");
      g.fillStyle = rg; g.beginPath(); g.arc(cx, cy, R * 0.72, 0, Math.PI * 2); g.fill();
      // Cánh rồng / xúc tu / sừng phía sau
      if (B.kieu === "rong") {
        const wv = Math.sin(t * 5) * u * 1.1;
        g.fillStyle = toi; g.strokeStyle = "#fde047"; g.lineWidth = 2.5;
        g.beginPath(); g.moveTo(cx - R * 0.35, cy); g.quadraticCurveTo(cx - R * 0.95, cy - Hh * 0.45 + wv, cx - R * 0.82, cy + Hh * 0.12); g.closePath(); g.fill(); g.stroke();
        g.beginPath(); g.moveTo(cx + R * 0.35, cy); g.quadraticCurveTo(cx + R * 0.95, cy - Hh * 0.45 - wv, cx + R * 0.82, cy + Hh * 0.12); g.closePath(); g.fill(); g.stroke();
      } else if (B.kieu === "tuoc") {
        for (let i = 0; i < 6; i++) {
          const tx = cx - R * 0.42 + i * R * 0.168, sw = Math.sin(t * 5 + i) * u * 0.7;
          g.strokeStyle = toi; g.lineWidth = u * 0.95; g.lineCap = "round";
          g.beginPath(); g.moveTo(tx, cy + Hh * 0.12); g.quadraticCurveTo(tx + sw, cy + Hh * 0.36, tx - sw * 0.6, y - nhun); g.stroke();
        }
      }
      // Thân Boss 3D đổ bóng gradient mượt
      const bodyGr = g.createRadialGradient(cx - R * 0.18, cy - Hh * 0.22, u * 0.4, cx, cy, Math.max(R, Hh) * 0.68);
      bodyGr.addColorStop(0, "#ffffff"); bodyGr.addColorStop(0.28, th); bodyGr.addColorStop(1, toi);
      g.fillStyle = bodyGr;
      if (B.kieu === "slime") {
        g.beginPath(); g.moveTo(cx - R * 0.5, y - nhun); g.quadraticCurveTo(cx - R * 0.52, y0, cx, y0);
        g.quadraticCurveTo(cx + R * 0.52, y0, cx + R * 0.5, y - nhun); g.closePath(); g.fill();
      } else if (B.kieu === "tuyet") {
        g.beginPath(); g.arc(cx, y - Hh * 0.3 - nhun, R * 0.42, 0, Math.PI * 2); g.fill();
        g.beginPath(); g.arc(cx, y - Hh * 0.72 - nhun, R * 0.31, 0, Math.PI * 2); g.fill();
      } else {
        rrect(g, cx - R * 0.46, y0 + Hh * 0.08, R * 0.92, Hh * 0.88, R * 0.26); g.fill();
      }
      g.strokeStyle = "rgba(255,255,255,.55)"; g.lineWidth = 2.5; g.stroke();
      // Vương miện / Sừng / Pha lê đỉnh đầu
      if (B.kieu === "vua") {
        g.fillStyle = "#facc15"; g.strokeStyle = "#b45309"; g.lineWidth = 2;
        g.beginPath(); g.moveTo(cx - R * 0.3, y0 + Hh * 0.1); g.lineTo(cx - R * 0.25, y0 - u * 1.4); g.lineTo(cx - R * 0.1, y0 - u * 0.3);
        g.lineTo(cx, y0 - u * 1.8); g.lineTo(cx + R * 0.1, y0 - u * 0.3); g.lineTo(cx + R * 0.25, y0 - u * 1.4); g.lineTo(cx + R * 0.3, y0 + Hh * 0.1); g.closePath(); g.fill(); g.stroke();
      } else if (B.kieu === "golem" || B.kieu === "rong") {
        g.fillStyle = "#fde047";
        g.beginPath(); g.moveTo(cx - R * 0.28, y0 + Hh * 0.12); g.lineTo(cx - R * 0.38, y0 - u * 1.5); g.lineTo(cx - R * 0.14, y0 + Hh * 0.06); g.closePath(); g.fill();
        g.beginPath(); g.moveTo(cx + R * 0.28, y0 + Hh * 0.12); g.lineTo(cx + R * 0.38, y0 - u * 1.5); g.lineTo(cx + R * 0.14, y0 + Hh * 0.06); g.closePath(); g.fill();
      }
      // Đôi mắt sáng & nụ cười tinh nghịch
      const chop = (t % 3.2) < 0.14, my = y0 + Hh * 0.36;
      [cx - R * 0.18, cx + R * 0.18].forEach(ex => {
        g.fillStyle = "#ffffff";
        g.beginPath(); g.ellipse(ex, my, u * 0.72, chop ? u * 0.14 : u * 0.76, 0, 0, Math.PI * 2); g.fill();
        if (!chop) {
          g.fillStyle = B.mat; g.beginPath(); g.arc(ex, my + u * 0.08, u * 0.38, 0, Math.PI * 2); g.fill();
          g.fillStyle = "#ffffff"; g.beginPath(); g.arc(ex - u * 0.14, my - u * 0.12, u * 0.16, 0, Math.PI * 2); g.fill();
        }
      });
      g.fillStyle = "#1e1b4b"; rrect(g, cx - R * 0.18, my + u * 1.1, R * 0.36, u * 0.55, u * 0.25); g.fill();
      g.fillStyle = "#ffffff"; g.fillRect(cx - R * 0.11, my + u * 1.1, u * 0.42, u * 0.32); g.fillRect(cx + R * 0.04, my + u * 1.1, u * 0.42, u * 0.32);
    }

    function thanhMau(x, y, w, ten, a, b, mau, la) {
      const hBar = Math.max(16, H * 0.055);
      g.font = `800 ${Math.max(13, H * 0.058)}px 'Baloo 2',system-ui`; g.fillStyle = "#fff"; g.textAlign = la ? "left" : "right";
      g.fillText(ten, la ? x : x + w, y - 6);
      g.fillStyle = "#0f172a"; rrect(g, x, y, w, hBar, hBar / 2); g.fill();
      g.strokeStyle = "#fde047"; g.lineWidth = 2.5; g.stroke();
      const fillW = Math.max(0, (w - 6) * (a / b));
      if (fillW > 2) {
        const bg = g.createLinearGradient(x, y, x, y + hBar);
        bg.addColorStop(0, "#ffffff"); bg.addColorStop(0.28, mau); bg.addColorStop(1, "#1e1b4b");
        g.fillStyle = bg; rrect(g, x + 3, y + 3, fillW, hBar - 6, (hBar - 6) / 2); g.fill();
      }
      for (let i = 1; i < b; i++) { g.fillStyle = "rgba(0,0,0,.35)"; g.fillRect(x + 3 + (w - 6) * i / b, y + 3, 2, hBar - 6); }
    }

    function chu(text, size, mau, y, dich) {
      g.save(); g.font = `800 ${size}px 'Baloo 2',system-ui`; g.textAlign = "center"; g.lineWidth = size * 0.14; g.strokeStyle = "#0f172a";
      g.strokeText(text, W / 2 + (dich || 0), y); g.fillStyle = mau; g.fillText(text, W / 2 + (dich || 0), y); g.restore();
    }

    let raf = 0, tTruoc = performance.now();
    function khung(now) {
      raf = requestAnimationFrame(khung);
      const dt = Math.min(0.05, (now - tTruoc) / 1000); tTruoc = now; const t = now / 1000;
      g.save();
      if (S.rung > 0) { S.rung -= dt; g.translate((Math.random() - 0.5) * 10 * S.rung * 3, (Math.random() - 0.5) * 8 * S.rung * 3); }
      nen(t);
      const s = H * 0.42, nenY = H * 0.78; let px = W * 0.24, qx = W * 0.73;
      if (S.anim) {
        S.anim.p += dt / S.anim.d; const p = Math.min(1, S.anim.p), lao = Math.sin(p * Math.PI);
        if (S.anim.k === "danh") px += lao * (qx - px - s * 0.72);
        else if (S.anim.k === "huc") qx -= lao * (qx - px - s * 0.62);
        if (p >= 1) { const f = S.anim.f; S.anim = null; f && f(); }
      }
      nguoi(px, nenY, s, t);
      quai(qx, nenY, s * 1.15, t);
      // Hiệu ứng nhát chém ánh sao Ultra-HD khi đánh trúng Boss!
      if (S.slashT > 0) {
        S.slashT = Math.max(0, S.slashT - dt * 2.8);
        const k = S.slashT;
        g.save(); g.globalAlpha = k;
        g.strokeStyle = o.mauCuoc || "#38bdf8"; g.lineWidth = 16 * k; g.lineCap = "round";
        g.beginPath(); g.arc(qx - s * 0.1, nenY - s * 0.7, s * (0.95 - k * 0.2), -1.1, 0.9); g.stroke();
        g.strokeStyle = "#ffffff"; g.lineWidth = 6 * k;
        g.beginPath(); g.arc(qx - s * 0.1, nenY - s * 0.7, s * (0.95 - k * 0.2), -0.9, 0.7); g.stroke();
        g.restore();
      }
      if (S.chop > 0) S.chop -= dt;
      for (let i = S.hat.length - 1; i >= 0; i--) {
        const h = S.hat[i]; h.vy += 880 * dt; h.x += h.vx * dt; h.y += h.vy * dt; h.l -= dt;
        g.fillStyle = h.c; g.beginPath(); g.arc(h.x, h.y, h.s * 0.55, 0, Math.PI * 2); g.fill();
        if (h.l <= 0) S.hat.splice(i, 1);
      }
      for (let i = S.so.length - 1; i >= 0; i--) {
        const n = S.so[i]; n.y -= 64 * dt; n.l -= dt;
        g.globalAlpha = Math.max(0, n.l); chu(n.t, H * 0.12, n.c, n.y, n.x - W / 2); g.globalAlpha = 1;
        if (n.l <= 0) S.so.splice(i, 1);
      }
      g.restore();
      if (S.chopDo > 0) { S.chopDo -= dt; g.fillStyle = `rgba(239,68,68,${S.chopDo})`; g.fillRect(0, 0, W, H); }
      const bw = Math.min(W * 0.38, 420);
      thanhMau(W * 0.03, H * 0.1, bw, (o.child === "lucas" ? "Lucas" : "Lucie") + " ♥ " + S.tim, S.tim, tim0, "#ef4444", true);
      thanhMau(W * 0.97 - bw, H * 0.1, bw, B.ten, S.mauQuai, S.mauQuaiMax, "#a855f7", false);
      const vao = (now - S.t0) / 1000;
      if (vao < 1.6) {
        const k = Math.min(1, vao / 0.4);
        g.fillStyle = `rgba(0,0,0,${0.5 * (1 - Math.max(0, vao - 1.2) / 0.4)})`; g.fillRect(0, 0, W, H);
        chu("BOSS MÀN " + o.man, H * 0.13, "#fde047", H * 0.42, (1 - k) * -W);
        chu(B.ten, H * 0.1, "#fff", H * 0.58, (1 - k) * W);
        if (vao > 0.4 && vao < 1) S.rung = 0.1;
      }
      if (S.ketThuc) chu(S.ketThuc.text, H * 0.16, S.ketThuc.mau, H * 0.45 + Math.sin(t * 5) * 6);
    }
    raf = requestAnimationFrame(khung);
    function no(x, y, mau, n, manh) {
      for (let i = 0; i < n; i++) S.hat.push({ x, y, vx: (Math.random() - 0.5) * 620 * (manh || 1), vy: -Math.random() * 520 * (manh || 1), l: 0.9 + Math.random() * 0.5, s: 5 + Math.random() * 8, c: mau[i % mau.length] });
    }

    /* ---------- Câu hỏi ---------- */
    let Q = null, foc = 0;
    function hienCau() {
      if (S.idx >= S.hang.length) { if (!S.sai.length) S.sai = o.cauHoi.slice(); S.hang = S.hang.concat(tron(S.sai)); S.sai = []; }
      Q = S.hang[S.idx]; window.__bossQ = Q; const opts = tron([Q.dung, ...Q.sai.filter(x => x && x !== Q.dung).slice(0, 3)]); Q.opts = opts;
      const bm = q$(".bm"); bm.textContent = Q.mon; bm.style.background = MON_MAU[Q.mon] || "#7c3aed";
      q$(".bt").textContent = "Câu " + (S.mauQuaiMax - S.mauQuai + 1) + "/" + S.mauQuaiMax + " · Đánh bại " + B.ten + "!";
      q$(".bc").textContent = Q.q; q$(".bg").textContent = "";
      const box = q$(".ba"); box.innerHTML = "";
      opts.forEach((x, i) => {
        const b = document.createElement("button");
        b.style.cssText = "font:inherit;font-weight:800;font-size:clamp(16px,2.2vw,30px);border:3px solid #334155;border-radius:14px;background:linear-gradient(#334155,#1e293b);color:#fff;text-shadow:0 2px 0 #000;cursor:pointer;display:flex;align-items:center;gap:10px;padding:4px 14px;text-align:left;min-height:0";
        b.innerHTML = `<i style="font-style:normal;background:#0f172a;border-radius:8px;padding:0 10px;color:#fde047">${i + 1}</i><span></span>`;
        b.querySelector("span").textContent = x;
        b.onclick = () => chon(i); box.appendChild(b);
      });
      datFoc(0); S.khoa = false;
      if (o.tuDoc) doc();
    }
    function datFoc(i) { const bs = [...q$(".ba").children]; foc = (i + 4) % bs.length; bs.forEach((b, k) => b.style.outline = k === foc ? "5px solid #fde047" : "none"); }
    function doc() { if (!Q) return; const t = Q.q + ". " + Q.opts.map((x, i) => "Số " + (i + 1) + ": " + x).join(". "); noi(t, Q.mon === "Tiếng Anh" && coChuAnh(Q.q) ? "en-US" : "vi-VN"); }
    q$(".bd").onclick = doc;
    function chon(i) {
      if (S.khoa || !Q || S.xong) return; S.khoa = true;
      const ok = Q.opts[i] === Q.dung, bs = [...q$(".ba").children];
      bs.forEach((b, k) => { b.style.outline = "none"; if (Q.opts[k] === Q.dung) b.style.background = "linear-gradient(#4ade80,#16a34a)"; else if (k === i) b.style.background = "linear-gradient(#f87171,#b91c1c)"; else b.style.opacity = ".5"; });
      S.ds.push({ q: Q.q, ok }); S.idx++;
      if (ok) {
        q$(".bg").textContent = "Chính xác! Tấn công siêu tốc!"; q$(".bg").style.color = "#86efac";
        S.anim = { k: "danh", p: 0, d: 0.7, f: () => {} };
        setTimeout(() => {
          kb("hit"); S.mauQuai--; S.chop = 0.4; S.slashT = 1; S.rung = 0.25;
          no(W * 0.7, H * 0.48, [B.than, o.mauCuoc || "#38bdf8", "#fff", "#fde047"], 30);
          S.so.push({ t: "⚡ -1", x: W * 0.73, y: H * 0.34, l: 1, c: "#fde047" });
          if (S.mauQuai <= 0) thang(); else setTimeout(hienCau, 650);
        }, 330);
      } else {
        S.sai.push(Q); kb("wrong");
        q$(".bg").textContent = "Chưa đúng. " + (Q.giai || ("Đáp án: " + Q.dung)); q$(".bg").style.color = "#fca5a5";
        S.anim = { k: "huc", p: 0, d: 0.7 };
        setTimeout(() => {
          kb("hurt"); S.tim--; S.chopDo = 0.45; S.rung = 0.3;
          S.so.push({ t: "-1 ♥", x: W * 0.26, y: H * 0.34, l: 1, c: "#f87171" });
          if (S.tim <= 0) thua(); else setTimeout(hienCau, 1300);
        }, 350);
      }
    }
    function thang() {
      S.xong = true; S.ketThuc = { text: "CHIẾN THẮNG!", mau: "#fde047" }; kb("win"); noi("Chiến thắng! Con đã đánh bại " + B.ten + "!", "vi-VN");
      no(W * 0.72, H * 0.55, [B.than, B.toi, "#fff", "#fde047"], 70, 1.4);
      let k = 0; const ph = setInterval(() => { no(W * (0.2 + Math.random() * 0.6), H * (0.2 + Math.random() * 0.3), ["#fde047", "#f472b6", "#60a5fa", "#4ade80"], 30); if (++k > 6) clearInterval(ph); }, 300);
      setTimeout(() => ket(true), 2800);
    }
    function thua() { S.xong = true; S.ketThuc = { text: "Thử lại nhé!", mau: "#fca5a5" }; setTimeout(() => ket(false), 2200); }
    function ket(thangKQ) {
      cancelAnimationFrame(raf); removeEventListener("resize", doCo); removeEventListener("keydown", phim, true); root.remove();
      try { o.onDone && o.onDone({ thang: thangKQ, dung: S.ds.filter(x => x.ok).length, tong: o.soCau, ds: S.ds }); } catch (e) { console.warn(e); }
    }
    function phim(e) {
      const k = e.key; e.stopPropagation();
      if (/^[1-4]$/.test(k)) { e.preventDefault(); chon(+k - 1); return; }
      if (k === "ArrowLeft" || k === "ArrowRight") { e.preventDefault(); datFoc(foc ^ 1); return; }
      if (k === "ArrowUp" || k === "ArrowDown") { e.preventDefault(); datFoc(foc ^ 2); return; }
      if (k === "Enter" || k === " ") { e.preventDefault(); chon(foc); }
    }
    addEventListener("keydown", phim, true);
    setTimeout(hienCau, 1600);
  }
  window.BossFight = { start };
  window.__bossTest = function () { start({ child: "lucie", faceUrl: "", man: 6, bai: 20, soCau: 3, cauHoi: [{ mon: "Toán", q: "2 + 3 = ?", dung: "5", sai: ["4", "6", "7"], giai: "2 + 3 = 5" }, { mon: "Tiếng Việt", q: "Từ nào chỉ màu sắc?", dung: "Xanh", sai: ["Chạy", "Bàn", "Nhanh"], giai: "Xanh là màu" }, { mon: "Tiếng Anh", q: "'cat' là con gì?", dung: "Con mèo", sai: ["Con chó", "Con gà", "Con cá"], giai: "cat = con mèo" }], mauAo: "#ff5fa8", mauCuoc: "#5decf5", noi: function () {}, amThanh: {}, tuDoc: false, onDone: function (k) { window.__bossKQ = k; } }); };
})();
