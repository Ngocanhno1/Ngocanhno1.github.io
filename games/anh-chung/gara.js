/* Gara nâng cấp xe & thuyền Ultra-HD của Lucie và Lucas — 15 Cấp Siêu Xe & Chiến Hạm!
   Điểm mỗi lượt đua được cộng vào "ví điểm" của từng bé (chung cho xe và thuyền).
   Dùng điểm để đổi xe/thuyền cấp cao hơn: đồ họa 3D ánh kim Ultra-HD, to hơn, nhanh hơn, nhiều Nitro hơn.
   Tương thích tuyệt đối Smart TV LG (Chrome 68 / ES2019).
   API: Gara.cong(be, diem) · Gara.hienTai(be, loai) · Gara.heSo(be, loai) · Gara.mo(be, loai, xong) · Gara.svg(be, loai, cap) */
(function () {
  const GIA = [0, 800, 1600, 2600, 3800, 5200, 6800, 8600, 10600, 13000, 15800, 19000, 22600, 26800, 32000];
  const MAX_CAP = GIA.length - 1;
  const TEN = {
    lucas: {
      xe: [
        "Xe Kart Tí Hon", "Xe Đua Sấm Xanh", "Xe Đua Ngọn Lửa", "Xe Thể Thao Rồng Lục", "Siêu Xe Tia Laze",
        "Xe Đua Vàng Ánh Kim", "Siêu Xe Bão Tố", "Siêu Xe Có Cánh", "Xe Tên Lửa Vũ Trụ", "Siêu Xe Huyền Thoại",
        "Siêu Xe Bão Sấm Ultra", "Siêu Xe Phượng Hoàng Lửa", "Siêu Xe Thiên Hà Neon", "Siêu Xe Kim Cương Bất Bại", "Chiến Xa Vũ Trụ Vô Cực"
      ],
      thuyen: [
        "Thuyền Phao Nhỏ", "Ca Nô Sóng Xanh", "Xuồng Máy Ngọn Lửa", "Tàu Lướt Cá Mập", "Tàu Cao Tốc Tia Chớp",
        "Tàu Phản Lực Vàng", "Siêu Tàu Hai Thân", "Siêu Tàu Có Cánh", "Tàu Tên Lửa Đại Dương", "Siêu Hạm Huyền Thoại",
        "Chiến Hạm Sấm Sét Ultra", "Chiến Hạm Phượng Hoàng", "Du Thuyền Thiên Hà Neon", "Tàu Ngầm Kim Cương", "Siêu Hạm Vũ Trụ Vô Cực"
      ]
    },
    lucie: {
      xe: [
        "Xe Hoa Nhỏ Xinh", "Xe Công Chúa Hồng", "Xe Bướm Lấp Lánh", "Xe Ngọc Trai", "Cỗ Xe Vương Miện",
        "Cỗ Xe Pha Lê", "Xe Thiên Nga Trắng", "Xe Cánh Tiên", "Xe Kỳ Lân Cầu Vồng", "Lâu Đài Nữ Hoàng",
        "Siêu Xe Sao Băng Hồng", "Cỗ Xe Phượng Hoàng Pha Lê", "Siêu Xe Thiên Hà Kim Tuyến", "Cỗ Xe Kim Cương Hoàng Gia", "Lâu Đài Pha Lê Vũ Trụ"
      ],
      thuyen: [
        "Thuyền Lá Sen", "Thuyền Vỏ Sò", "Thuyền Hoa Hồng", "Thuyền Ngọc Trai", "Thuyền Vương Miện",
        "Du Thuyền Pha Lê", "Thuyền Thiên Nga", "Thuyền Cánh Tiên", "Thuyền Kỳ Lân", "Cung Điện Nổi Nữ Hoàng",
        "Du Thuyền Sao Băng Hồng", "Du Thuyền Phượng Hoàng", "Thuyền Thiên Hà Kim Tuyến", "Du Thuyền Kim Cương Hoàng Gia", "Cung Điện Pha Lê Vũ Trụ"
      ]
    }
  };
  const MAU = {
    lucas: [
      ["#64748b", "#e2e8f0"], ["#2563eb", "#93c5fd"], ["#ea580c", "#fde047"], ["#16a34a", "#bbf7d0"], ["#0891b2", "#f0abfc"],
      ["#ca8a04", "#fef08a"], ["#4f46e5", "#22d3ee"], ["#dc2626", "#fbbf24"], ["#111827", "#38bdf8"], ["#7c3aed", "#facc15"],
      ["#0284c7", "#fde047"], ["#b91c1c", "#fb923c"], ["#312e81", "#22d3ee"], ["#06b6d4", "#f5d0fe"], ["#581c87", "#fde047"]
    ],
    lucie: [
      ["#f9a8d4", "#ffffff"], ["#ec4899", "#fde68a"], ["#a855f7", "#f5d0fe"], ["#818cf8", "#f9a8d4"], ["#f472b6", "#facc15"],
      ["#06b6d4", "#ffffff"], ["#e2e8f0", "#f472b6"], ["#c084fc", "#a7f3d0"], ["#fb7185", "#93c5fd"], ["#d946ef", "#fde047"],
      ["#f43f5e", "#fde047"], ["#ea580c", "#fef08a"], ["#7c3aed", "#67e8f9"], ["#0ea5e9", "#f5d0fe"], ["#a21caf", "#fef08a"]
    ]
  };
  const DAC_BIET = [
    "Xe khởi đầu bóng mượt",
    "Sọc đua ánh kim, tăng tốc nhanh hơn",
    "Cánh gió thể thao 3D, bám đường cực chắc",
    "Hoa văn rực rỡ, lực bứt tốc mạnh mẽ",
    "Vương miện / Đèn gầm Neon, thêm sẵn Nitro",
    "Mâm hợp kim 5 chấu phát sáng Neon",
    "Đuôi sao băng lấp lánh khi phóng",
    "Đôi cánh ánh sáng khí động học",
    "Động cơ tên lửa Plasma, bình Nitro lớn",
    "Hào quang Cầu Vồng Huyền Thoại",
    "Tuabin Sấm Sét kép Ultra-HD",
    "Đôi cánh Phượng Hoàng vàng rực rỡ",
    "Hào quang Thiên Hà tinh vân xoay",
    "Giáp Kim Cương phản chiếu 3D cực đỉnh",
    "Đỉnh cao Vũ Trụ Vô Cực — Nhanh số 1!"
  ];
  const be = b => (b === "lucie" ? "lucie" : "lucas");
  const KEY = b => "gara_" + be(b);
  function doc(b) {
    let o; try { o = JSON.parse(localStorage.getItem(KEY(b))); } catch (e) {}
    o = o || {}; o.diem = o.diem || 0; o.tong = o.tong || 0;
    ["xe", "thuyen"].forEach(l => { o[l] = o[l] || { mo: 0, dung: 0 }; });
    return o;
  }
  function ghi(b, o) { try { localStorage.setItem(KEY(b), JSON.stringify(o)); } catch (e) {} }
  function spec(b, loai, cap) {
    b = be(b); loai = loai === "thuyen" ? "thuyen" : "xe";
    cap = Math.max(0, Math.min(MAX_CAP, cap || 0));
    const [mau, mau2] = MAU[b][cap];
    return {
      cap, ten: TEN[b][loai][cap], gia: GIA[cap], mau, mau2,
      to: 1 + Math.min(cap, 10) * 0.042 + Math.max(0, cap - 10) * 0.015,
      toc: 1 + cap * 0.038,
      nitro: Math.min(1, 0.35 + cap * 0.05),
      dacBiet: DAC_BIET[cap], be: b, loai
    };
  }
  function hienTai(b, loai) {
    const o = doc(b);
    return spec(b, loai, Math.min(MAX_CAP, o[loai === "thuyen" ? "thuyen" : "xe"].dung || 0));
  }

  function hexToDark(hex, f) {
    const n = parseInt((hex || "#3b82f6").replace("#", ""), 16);
    const r = Math.max(0, Math.min(255, Math.round(((n >> 16) & 255) * f)));
    const g = Math.max(0, Math.min(255, Math.round(((n >> 8) & 255) * f)));
    const b = Math.max(0, Math.min(255, Math.round((n & 255) * f)));
    return "rgb(" + r + "," + g + "," + b + ")";
  }
  function hexToLight(hex, t) {
    const n = parseInt((hex || "#3b82f6").replace("#", ""), 16);
    const r = Math.min(255, Math.round(((n >> 16) & 255) + (255 - ((n >> 16) & 255)) * t));
    const g = Math.min(255, Math.round(((n >> 8) & 255) + (255 - ((n >> 8) & 255)) * t));
    const b = Math.min(255, Math.round((n & 255) + (255 - (n & 255)) * t));
    return "rgb(" + r + "," + g + "," + b + ")";
  }

  /* ----- Đồ họa SVG Ultra-HD 3D Ánh Kim đa lớp (siêu nét & siêu nhẹ trên TV LG!) ----- */
  let svgSeq = 0;
  function svg(b, loai, cap, w) {
    const s = spec(b, loai, cap), L = s.be === "lucie", c = s.mau, c2 = s.mau2;
    const cHi = hexToLight(c, 0.45), cLo = hexToDark(c, 0.52), c2Lo = hexToDark(c2, 0.62);
    const id = "g" + (++svgSeq) + "_" + cap;
    const W = 220, H = 132;
    let d = `<defs>
      <linearGradient id="${id}_b" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="${cHi}"/><stop offset="46%" stop-color="${c}"/><stop offset="100%" stop-color="${cLo}"/></linearGradient>
      <linearGradient id="${id}_a" x1="0" y1="0" x2="1" y2="1"><stop offset="0%" stop-color="#fff"/><stop offset="45%" stop-color="${c2}"/><stop offset="100%" stop-color="${c2Lo}"/></linearGradient>
      <linearGradient id="${id}_gl" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#e0f2fe"/><stop offset="50%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#0f172a"/></linearGradient>
      <linearGradient id="${id}_ch" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#ffffff"/><stop offset="50%" stop-color="#cbd5e1"/><stop offset="100%" stop-color="#475569"/></linearGradient>
      <linearGradient id="${id}_fl" x1="1" y1="0" x2="0" y2="0"><stop offset="0%" stop-color="#ffffff"/><stop offset="35%" stop-color="${cap >= 10 ? "#38bdf8" : "#fde047"}"/><stop offset="75%" stop-color="${cap >= 10 ? "#c084fc" : "#f97316"}"/><stop offset="100%" stop-color="rgba(255,255,255,0)"/></linearGradient>
      <linearGradient id="${id}_rb" x1="0" y1="0" x2="1" y2="0"><stop offset="0%" stop-color="#f87171"/><stop offset="25%" stop-color="#facc15"/><stop offset="50%" stop-color="#4ade80"/><stop offset="75%" stop-color="#38bdf8"/><stop offset="100%" stop-color="#e879f9"/></linearGradient>
    </defs>`;
    let g = "";
    const sao = (x, y, r, col) => {
      let p = "";
      for (let i = 0; i < 10; i++) {
        const a = Math.PI / 5 * i - Math.PI / 2, rr = i % 2 ? r * 0.42 : r;
        p += (i ? "L" : "M") + (x + rr * Math.cos(a)).toFixed(1) + " " + (y + rr * Math.sin(a)).toFixed(1);
      }
      return `<path d="${p}Z" fill="${col}"/>`;
    };
    const tim = (x, y, r, col) => `<path d="M${x} ${y + r * .9}C${x - r * 1.6} ${y - r * .2} ${x - r * .6} ${y - r * 1.3} ${x} ${y - r * .4}C${x + r * .6} ${y - r * 1.3} ${x + r * 1.6} ${y - r * .2} ${x} ${y + r * .9}Z" fill="${col}"/>`;
    const k = 0.78 + Math.min(cap, 10) * 0.02 + Math.max(0, cap - 10) * 0.008;

    // Hào quang cầu vồng / thiên hà phía sau (Cấp 9+)
    if (cap >= 9) {
      g += `<ellipse cx="110" cy="72" rx="103" ry="52" fill="none" stroke="url(#${id}_rb)" stroke-width="${cap >= 13 ? 7 : 5}" opacity=".85"/>`;
      if (cap >= 12) g += `<ellipse cx="110" cy="72" rx="94" ry="44" fill="none" stroke="#fde047" stroke-width="2" stroke-dasharray="8 6" opacity=".9"/>`;
    }

    g += `<g transform="translate(110 72) scale(${k.toFixed(3)}) translate(-110 -72)">`;

    // Vệt sao băng (Cấp 6+)
    if (cap >= 6) {
      for (let i = 0; i < (cap >= 12 ? 6 : 4); i++) {
        g += sao(10 + i * 9, 50 + (i % 2) * 18 - (i % 3) * 4, 5 - i * 0.45, i % 2 ? "#fde047" : "#67e8f9");
      }
    }

    // Đôi cánh khí động học / cánh Phượng Hoàng (Cấp 7+)
    if (cap >= 7) {
      const wingFill = cap >= 11 ? `url(#${id}_rb)` : `url(#${id}_a)`;
      g += `<path d="M106 58 Q74 10 26 16 Q56 36 64 58Z" fill="${wingFill}" stroke="#fff" stroke-width="2"/>`;
      g += `<path d="M116 58 Q96 22 60 28 Q82 42 86 58Z" fill="#fff" opacity=".68"/>`;
      if (cap >= 11) {
        g += `<path d="M98 46 Q62 18 32 30 Q60 40 72 52Z" fill="#fde047" opacity=".82"/>`;
      }
    }

    // Động cơ tên lửa / Tuabin Plasma (Cấp 8+)
    if (cap >= 8) {
      g += `<path d="M26 60 L2 68 L26 76Z" fill="url(#${id}_fl)"/>`;
      g += `<rect x="20" y="60" width="22" height="14" rx="5" fill="url(#${id}_ch)" stroke="#334155" stroke-width="1.5"/>`;
      if (cap >= 10) {
        g += `<path d="M30 48 L6 53 L30 58Z" fill="url(#${id}_fl)"/>`;
        g += `<rect x="26" y="48" width="18" height="10" rx="4" fill="url(#${id}_a)" stroke="#fff" stroke-width="1.2"/>`;
      }
    }

    if (loai !== "thuyen") {
      // Bóng xe & đèn gầm Neon
      g += `<ellipse cx="112" cy="105" rx="84" ry="8" fill="rgba(0,0,0,.38)"/>`;
      if (cap >= 4) g += `<ellipse cx="112" cy="102" rx="72" ry="5" fill="${cap >= 10 ? "#22d3ee" : c2}" opacity=".55"/>`;

      if (L) {
        // Siêu xe Công Chúa / Thể Thao mềm mại Ultra-HD của Lucie
        if (cap >= 2) {
          g += `<path d="M36 62 L24 44 L44 48 L48 62Z" fill="url(#${id}_a)" stroke="#fff" stroke-width="1.8"/>`;
        }
        g += `<path d="M28 86 Q28 56 62 50 Q84 24 118 24 Q150 24 164 50 Q192 54 194 74 L192 88 Q186 92 174 92 H40 Q28 92 28 86Z" fill="url(#${id}_b)" stroke="#fff" stroke-width="2.5"/>`;
        // Dải bóng sáng clearcoat 3D trên thân xe
        g += `<path d="M44 62 Q92 48 166 56 Q178 60 184 68 Q128 60 44 68Z" fill="#fff" opacity=".32"/>`;
        // Kính lái cong 3D + phản chiếu ánh sáng
        g += `<path d="M80 50 Q92 31 118 31 Q142 31 152 50Z" fill="url(#${id}_gl)" stroke="#fff" stroke-width="2"/>`;
        g += `<path d="M90 46 Q98 35 114 35 L108 46Z" fill="#fff" opacity=".55"/>`;
        // Sọc đua ánh kim
        if (cap >= 1) g += `<path d="M34 76 Q112 72 190 78" stroke="url(#${id}_a)" stroke-width="5.5" stroke-linecap="round" fill="none"/>`;
        // Hoa văn tim pha lê
        if (cap >= 3) [64, 112, 156].forEach(x => g += tim(x, 66, 5.5, cap >= 5 ? "#fde047" : "#fff"));
        // Vương miện kim cương trên mui xe (Cấp 4+)
        if (cap >= 4) {
          g += `<path d="M98 25 L102 10 L111 19 L118 6 L125 19 L134 10 L138 25Z" fill="#facc15" stroke="#b45309" stroke-width="1.6"/>`;
          g += `<circle cx="118" cy="8" r="3" fill="${cap >= 13 ? "#38bdf8" : "#f472b6"}"/>`;
        }
        // Đèn pha LED 3D sáng rực + đèn hậu
        g += `<ellipse cx="187" cy="68" rx="6" ry="4" fill="#fef08a" stroke="#fff" stroke-width="1.5"/>`;
        g += `<rect x="29" y="69" width="7" height="8" rx="3" fill="#fb7185" stroke="#fff" stroke-width="1"/>`;
      } else {
        // Siêu xe Hypercar Khí Động Học Ultra-HD của Lucas
        if (cap >= 2) {
          g += `<path d="M26 66 L20 44 L50 44 L54 50 L36 52 L38 66Z" fill="url(#${id}_a)" stroke="#fff" stroke-width="1.8"/>`;
        }
        g += `<path d="M24 88 L28 66 Q44 58 76 54 L100 34 Q122 30 144 38 L166 56 Q192 58 198 72 L198 86 Q192 92 180 92 H36 Q24 92 24 88Z" fill="url(#${id}_b)" stroke="#fff" stroke-width="2.5"/>`;
        // Dải bóng sáng clearcoat & hốc gió bên hông
        g += `<path d="M40 66 Q104 54 186 64 L180 71 Q108 62 42 72Z" fill="#fff" opacity=".28"/>`;
        g += `<path d="M74 72 L96 66 L92 82 L68 82Z" fill="#0f172a" opacity=".65"/>`;
        // Kính buồng lái 3D cong thể thao
        g += `<path d="M98 40 Q118 35 138 41 L154 56 H86Z" fill="url(#${id}_gl)" stroke="#fff" stroke-width="2"/>`;
        g += `<path d="M104 42 Q116 39 126 42 L118 53 H96Z" fill="#fff" opacity=".5"/>`;
        // Sọc đua & tia lửa thể thao
        if (cap >= 1) g += `<path d="M28 76 L195 76" stroke="url(#${id}_a)" stroke-width="5.5"/>`;
        if (cap >= 3) g += `<path d="M158 62 Q144 52 130 62 Q140 60 142 68 Q132 62 122 70 Q140 70 158 62Z" fill="#fde047"/>`;
        if (cap >= 4) g += `<path d="M62 85 H166" stroke="#22d3ee" stroke-width="3.5" stroke-linecap="round"/>`;
        // Đèn pha LED laser phía trước & đèn hậu LED đỏ
        g += `<polygon points="186,65 197,68 194,74 184,71" fill="#e0f2fe" stroke="#38bdf8" stroke-width="1.4"/>`;
        g += `<rect x="24" y="69" width="8" height="8" rx="2" fill="#ef4444" stroke="#fca5a5" stroke-width="1"/>`;
      }

      // 2 Bánh xe hợp kim 5 chấu 3D sắc nét + vòng Neon (Cấp 5+)
      [[64, 90], [160, 90]].forEach(([x, y]) => {
        const r = 16 + Math.min(cap, 10) * 0.45;
        g += `<circle cx="${x}" cy="${y}" r="${r.toFixed(1)}" fill="#111827" stroke="#334155" stroke-width="2.5"/>`;
        g += `<circle cx="${x}" cy="${y}" r="${(r * 0.64).toFixed(1)}" fill="url(#${id}_ch)"/>`;
        g += `<circle cx="${x}" cy="${y}" r="${(r * 0.28).toFixed(1)}" fill="${cap >= 5 ? c2 : "#1e293b"}"/>`;
        for (let sp = 0; sp < 5; sp++) {
          const a = sp * Math.PI * 2 / 5;
          g += `<line x1="${x}" y1="${y}" x2="${(x + Math.cos(a) * r * 0.62).toFixed(1)}" y2="${(y + Math.sin(a) * r * 0.62).toFixed(1)}" stroke="#1e293b" stroke-width="2"/>`;
        }
        if (cap >= 5) g += `<circle cx="${x}" cy="${y}" r="${(r + 2.4).toFixed(1)}" fill="none" stroke="${c2}" stroke-width="2.4" opacity=".88"/>`;
      });
    } else {
      // Sóng biển lấp lánh & bọt trắng dưới thân thuyền Ultra-HD
      g += `<path d="M12 104 Q60 112 110 104 T208 104" stroke="#38bdf8" stroke-width="6" fill="none" stroke-linecap="round" opacity=".7"/>`;
      g += `<path d="M18 100 Q110 114 202 98" stroke="#e0f2fe" stroke-width="3.5" fill="none" stroke-linecap="round"/>`;

      if (L) {
        // Du thuyền Hoàng Gia Ultra-HD của Lucie
        g += `<path d="M24 72 Q112 110 198 68 Q186 96 112 102 Q38 96 24 72Z" fill="url(#${id}_b)" stroke="#fff" stroke-width="2.5"/>`;
        g += `<path d="M36 78 Q112 96 188 74 Q168 86 112 90 Q58 86 36 78Z" fill="#fff" opacity=".32"/>`;
        if (cap >= 2) g += `<path d="M182 70 Q202 44 186 30 Q174 36 182 50" fill="none" stroke="url(#${id}_b)" stroke-width="7.5" stroke-linecap="round"/>`;
        if (cap >= 5) {
          g += `<rect x="58" y="54" width="52" height="22" rx="10" fill="url(#${id}_ch)" stroke="#fff" stroke-width="2"/>`;
          g += `<circle cx="72" cy="65" r="4.5" fill="#38bdf8"/><circle cx="88" cy="65" r="4.5" fill="#38bdf8"/><circle cx="102" cy="65" r="4.5" fill="#38bdf8"/>`;
        }
        if (cap >= 1) {
          g += `<path d="M114 74 V22" stroke="#b45309" stroke-width="4.5" stroke-linecap="round"/>`;
          g += `<path d="M116 24 Q158 46 116 68Z" fill="url(#${id}_a)" stroke="#fff" stroke-width="2"/>`;
        }
        if (cap >= 3) [66, 152].forEach(x => g += tim(x, 86, 6, "#fff"));
        if (cap >= 4) g += `<path d="M102 22 L106 10 L112 18 L116 6 L120 18 L126 10 L130 22Z" fill="#facc15" stroke="#b45309" stroke-width="1.4"/>`;
      } else {
        // Siêu du thuyền / Chiến hạm cao tốc Ultra-HD của Lucas
        g += `<path d="M20 70 H202 L184 96 Q110 106 36 96Z" fill="url(#${id}_b)" stroke="#fff" stroke-width="2.5"/>`;
        g += `<path d="M26 74 H194 L188 80 H30Z" fill="#fff" opacity=".3"/>`;
        if (cap >= 1) g += `<path d="M24 82 H190" stroke="url(#${id}_a)" stroke-width="5.5"/>`;
        // Khoang lái kính 3D siêu tốc
        g += `<path d="M74 70 L92 46 H142 L158 70Z" fill="url(#${id}_ch)" stroke="#fff" stroke-width="2"/>`;
        g += `<path d="M96 51 H138 L148 64 H88Z" fill="url(#${id}_gl)"/>`;
        g += `<path d="M102 52 H122 L114 62 H96Z" fill="#fff" opacity=".45"/>`;
        if (cap >= 2) g += `<path d="M120 46 V26" stroke="#cbd5e1" stroke-width="3.2"/><path d="M120 26 L146 32 L120 38Z" fill="url(#${id}_a)"/>`;
        if (cap >= 3) g += `<rect x="12" y="60" width="12" height="24" rx="4" fill="#334155" stroke="#94a3b8" stroke-width="1.5"/>`;
        if (cap >= 5) g += `<path d="M94 46 L104 33 H134 L142 46Z" fill="url(#${id}_a)" stroke="#fff" stroke-width="1.8"/>`;
        if (cap >= 6) g += `<path d="M32 96 Q110 108 186 96" stroke="#67e8f9" stroke-width="3.5" fill="none"/>`;
      }
    }

    // Ngôi sao pha lê hộ vệ cho Siêu phẩm Cấp 13–14
    if (cap >= 13) {
      g += sao(188, 34, 9, "#fde047");
      g += sao(34, 30, 7, "#67e8f9");
      g += sao(112, 14, 6.5, "#f5d0fe");
    }

    g += `</g>`;
    return `<svg viewBox="0 0 ${W} ${H}" width="${w || W}" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">${d}${g}</svg>`;
  }

  /* ----- cộng điểm sau mỗi lượt đua ----- */
  function cong(b, diem) {
    diem = Math.max(0, Math.round(diem || 0));
    const o = doc(b); o.diem += diem; o.tong += diem; ghi(b, o);
    return { diem: o.diem, them: diem, coTheDoi: ["xe", "thuyen"].some(l => o[l].mo < MAX_CAP && o.diem >= GIA[o[l].mo + 1]) };
  }
  function the(b, diem) {
    const o = doc(b), l = o.xe.mo <= o.thuyen.mo ? "xe" : "thuyen", n = Math.min(MAX_CAP, o[l].mo + 1);
    const con = o[l].mo >= MAX_CAP ? " · Đã mở tối đa 15 cấp!" : (o.diem >= GIA[n] ? " · Đủ điểm đổi " + TEN[be(b)][l][n] + "!" : " · Còn " + (GIA[n] - o.diem) + " điểm nữa đổi " + TEN[be(b)][l][n]);
    return `🏁 +${diem} điểm vào Gara · Đang có ${o.diem} điểm${con}`;
  }

  /* ----- cửa sổ Gara 15 Cấp Ultra-HD (chuẩn Chrome 68 TV LG, không dùng inset) ----- */
  let css = false;
  function moCss() {
    if (css) return; css = true;
    const st = document.createElement("style");
    st.textContent = `#garaNen{position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;background:rgba(10,16,38,.94);display:flex;flex-direction:column;align-items:center;font-family:'Baloo 2',system-ui,sans-serif;color:#fff;overflow:auto;padding:2vh 2vw}
#garaNen h2{margin:.3em 0 .1em;font-size:clamp(22px,3vw,40px);color:#fde047}#garaNen .vi{font-size:clamp(16px,2vw,26px);margin-bottom:1vh}
#garaNen .tab{display:flex;gap:10px;margin-bottom:1.2vh}#garaNen .tab button,#garaNen .dong{font:inherit;font-size:clamp(15px,1.8vw,22px);border:0;border-radius:14px;padding:.4em 1em;background:#334155;color:#fff;cursor:pointer;font-weight:800}
#garaNen .tab button.on{background:#f59e0b;color:#111}
#garaNen .luoi{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:1vw;width:min(1560px,96vw)}
#garaNen .o{background:linear-gradient(180deg,#1e293b,#0f172a);border:3px solid #334155;border-radius:18px;padding:.55vw;text-align:center;font:inherit;color:#fff;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:2px}
#garaNen .o svg{width:100%;height:auto}#garaNen .o b{font-size:clamp(12px,1.25vw,18px);color:#fef08a}#garaNen .o small{font-size:clamp(10.5px,.95vw,13.5px);opacity:.88;min-height:2.4em}
#garaNen .o .gia{font-weight:800;font-size:clamp(12px,1.15vw,17px)}#garaNen .o.khoa{filter:grayscale(.82) brightness(.62)}#garaNen .o.co{border-color:#22c55e}#garaNen .o.dung{border-color:#f59e0b;box-shadow:0 0 18px rgba(245,158,11,.75)}
#garaNen .o:focus,#garaNen button:focus{outline:5px solid #fde047;outline-offset:2px}
#garaNen .tb{min-height:1.6em;font-size:clamp(15px,1.8vw,24px);margin:1vh 0;color:#fde047;text-align:center;font-weight:800}
@media (max-width:700px){#garaNen .luoi{grid-template-columns:repeat(2,1fr)}}`;
    document.head.appendChild(st);
  }
  function noi(t) { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = "vi-VN"; speechSynthesis.speak(u); } catch (e) {} }
  function amThanh(ok) {
    if (window.Tieng) { Tieng.phat(ok ? "suc-manh" : "sai"); return; }
    try {
      const A = new (window.AudioContext || window.webkitAudioContext)();
      (ok ? [523, 659, 784, 1047] : [220, 180]).forEach((f, i) => {
        const o = A.createOscillator(), g = A.createGain();
        o.type = "triangle"; o.frequency.value = f;
        g.gain.setValueAtTime(.15, A.currentTime + i * .12);
        g.gain.exponentialRampToValueAtTime(.001, A.currentTime + i * .12 + .3);
        o.connect(g).connect(A.destination);
        o.start(A.currentTime + i * .12); o.stop(A.currentTime + i * .12 + .35);
      });
      setTimeout(() => A.close(), 1500);
    } catch (e) {}
  }

  function mo(b, loai, xong) {
    moCss(); b = be(b); loai = loai === "thuyen" ? "thuyen" : "xe";
    const cu = document.getElementById("garaNen"); if (cu) cu.remove();
    const nen = document.createElement("div"); nen.id = "garaNen"; document.body.appendChild(nen);
    const tenBe = (window.HS && HS[b] && (HS[b].goi || HS[b].ten)) || (b === "lucie" ? "Lucie" : "Lucas");
    function ve(tb) {
      const o = doc(b), st = o[loai];
      nen.innerHTML = `<h2>🔧 Gara Ultra-HD 15 Cấp của ${tenBe}</h2><div class="vi">⭐ Ví điểm: <b>${o.diem}</b> điểm · Đã mở: <b>${Math.min(GIA.length, st.mo + 1)}/${GIA.length}</b></div>
<div class="tab"><button data-l="xe" class="${loai === "xe" ? "on" : ""}">🏎️ 15 Siêu Xe</button><button data-l="thuyen" class="${loai === "thuyen" ? "on" : ""}">🚤 15 Chiến Hạm</button></div>
<div class="luoi">${GIA.map((g, i) => { const s = spec(b, loai, i), da = i <= st.mo, ke = i === st.mo + 1, du = ke && o.diem >= g;
        return `<button class="o ${i === st.dung ? "dung" : da ? "co" : "khoa"}" data-i="${i}">${svg(b, loai, i)}<b>${i + 1}. ${s.ten}</b><small>${s.dacBiet} · Tốc độ +${Math.round((s.toc - 1) * 100)}%</small><span class="gia">${i === st.dung ? "✅ Đang dùng" : da ? "Bấm để dùng" : ke ? (du ? "🔓 Đổi " + g + " điểm" : "🔒 " + g + " điểm") : "🔒 Mở chiếc trước đã"}</span></button>`; }).join("")}</div>
<div class="tb">${tb || ""}</div><button class="dong">⬅ Quay lại</button>`;
      nen.querySelectorAll(".tab button").forEach(x => x.onclick = () => { loai = x.dataset.l; ve(); nen.querySelector(".tab .on").focus(); });
      nen.querySelector(".dong").onclick = dong;
      nen.querySelectorAll(".o").forEach(x => x.onclick = () => chon(+x.dataset.i));
      const f = nen.querySelector(`.o[data-i="${Math.min(MAX_CAP, st.mo + 1)}"]`) || nen.querySelector(".o"); f && f.focus();
    }
    function chon(i) {
      const o = doc(b), st = o[loai], s = spec(b, loai, i);
      if (i <= st.mo) { st.dung = i; ghi(b, o); ve("Đã chọn " + s.ten + "!"); noi(tenBe + " lái " + s.ten); return; }
      if (i > st.mo + 1) { amThanh(false); ve("Con cần mở lần lượt từng chiếc nhé!"); return; }
      if (o.diem < s.gia) { amThanh(false); const t = "Con cần thêm " + (s.gia - o.diem) + " điểm nữa. Đua tiếp nào!"; ve(t); noi(t); return; }
      o.diem -= s.gia; st.mo = i; st.dung = i; ghi(b, o); amThanh(true);
      const t = "Tuyệt vời! " + tenBe + " đã đổi được " + s.ten + "!"; ve("🎉 " + t); noi(t);
    }
    function dong() { removeEventListener("keydown", phim, true); nen.remove(); if (xong) try { xong(hienTai(b, loai)); } catch (e) {} }
    function phim(e) {
      if (!document.getElementById("garaNen")) return;
      const ds = [...nen.querySelectorAll("button")], i = ds.indexOf(document.activeElement);
      if (e.key === "Escape" || e.key === "Backspace" || e.keyCode === 10009 || e.keyCode === 461) { e.preventDefault(); e.stopPropagation(); dong(); return; }
      if (e.key === "Enter" || e.key === " ") { e.preventDefault(); e.stopPropagation(); if (i >= 0) ds[i].click(); return; }
      if (!e.key.startsWith("Arrow")) return;
      e.preventDefault(); e.stopPropagation();
      if (i < 0) { ds[0].focus(); return; }
      const r = ds[i].getBoundingClientRect(), dx = { ArrowLeft: -1, ArrowRight: 1 }[e.key] || 0, dy = { ArrowUp: -1, ArrowDown: 1 }[e.key] || 0;
      let best = null, bd = 1e9;
      ds.forEach((x, j) => {
        if (j === i) return;
        const q = x.getBoundingClientRect(), vx = (q.left + q.width / 2) - (r.left + r.width / 2), vy = (q.top + q.height / 2) - (r.top + r.height / 2);
        if ((dx && Math.sign(vx) === dx && Math.abs(vy) < r.height * .6) || (dy && Math.sign(vy) === dy)) {
          const d = Math.abs(vx) * (dy ? 3 : 1) + Math.abs(vy) * (dx ? 3 : 1);
          if (d < bd) { bd = d; best = x; }
        }
      });
      if (best) best.focus();
    }
    addEventListener("keydown", phim, true);
    ve();
  }

  window.Gara = { GIA, MAX_CAP, spec, hienTai, heSo: (b, l) => hienTai(b, l).toc, cong, the, mo, svg, doc };
})();
