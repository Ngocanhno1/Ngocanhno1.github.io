// Gộp câu hỏi đã có trong các game thành ngân hàng dùng chung: games/anh-chung/cau-hoi/{lucie,lucas}.json
// Chạy: node tools/gop_cau_hoi.js   — mỗi câu: [môn, mức 1-3, câu hỏi, đáp án đúng, sai1, sai2, sai3, giải thích, đợt ôn thi]
const fs = require("fs");
const dong = f => fs.readFileSync(`games/${f}/index.html`, "utf8").split("\n");
const lay = (f, re) => { const l = dong(f).find(x => re.test(x)); return eval("(" + l.replace(re, "").trim().replace(/;\s*$/, "") + ")"); };
const ra = { lucie: [], lucas: [] }, co = { lucie: new Set(), lucas: new Set() }; let loai = {}; const mau = {};
const bo = (l, q) => { loai[l] = (loai[l] || 0) + 1; (mau[l] = mau[l] || []).push(q); };
function tinh(q, a) {          // tự tính lại phép tính đơn giản để chặn đáp án sai
  const m = /(?:^|: |bằng |thức |của )?((?:\d+\s*[+\-−–x×:]\s*)+\d+)\s*(?:=|bằng|là)/.exec(q); if (!m || /[()…_]/.test(q)) return true;
  if (!/^\d+$/.test(String(a).trim())) return true;
  if (/số dư|dư|lớn nhất|bé nhất|sai|điền|chữ số/i.test(q)) return true;
  const v = eval(m[1].replace(/[x×]/g, "*").replace(/:/g, "/").replace(/[−–]/g, "-"));
  return v === +a;
}
function them(be, mon, lv, q, a, w, e, thi) {
  q = String(q || "").trim(); a = String(a == null ? "" : a).trim(); w = [...new Set((w || []).map(x => String(x).trim()))].filter(x => x && x !== a).slice(0, 3);
  if (!q || !a || w.length < 2) return bo("thiếu đáp án", q);
  if (/cánh diều/i.test(q)) return bo("tên sách", q);
  if (/(tranh|hình) (bên|dưới|trên|sau|này)|nhìn (hình|tranh)|bấm (loa|nghe)/i.test(q)) return bo("cần hình", q);
  if (q.length > 170) return bo("dài", q);
  if (!tinh(q, a)) return bo("SAI PHÉP TÍNH", q + " => " + a);
  const k = q.toLowerCase(); if (co[be].has(k)) return bo("trùng", ""); co[be].add(k);
  ra[be].push([mon, +lv || 1, q, a, w[0], w[1], w[2] || "", String(e || "").trim(), thi || ""]);
}
const HK = lay("on-thi-hk1", /^\s*const GAME_DATA = /);
for (const be of ["lucas", "lucie"]) for (const s of HK[be].subjects) for (const q of s.questions) them(be, s.short, q.lv, q.q, q.a, q.w, q.e, s.examDate);
for (const [g, re] of [["tho-mo-nhi", /^\s*const MO_TMN = /], ["dua-xe", /^\s*const GIAI_DX = /]])
  for (const m of lay(g, re)) for (const be of ["lucie", "lucas"]) for (const q of m[be] || []) them(be, q[0], q[1], q[2], q[3], q.slice(4, 7), q[7]);
lay("rung-chuong-vang", /^\s*const VONG_RCV = /).forEach((v, i) => { for (const [k, be] of [["c3", "lucie"], ["c1", "lucas"]]) for (const q of v[k] || []) {
  const o = q.slice(2, 6); them(be, q[0], i < 10 ? 1 : i < 20 ? 2 : 3, q[1], o[q[6]], o.filter((_, j) => j !== q[6])); } });
const DK = lay("dao-kho-bau-toan-hoc", /^\s*const LV_CAU = /);
for (const [k, be] of [["1", "lucas"], ["3", "lucie"]]) (DK[k] || []).forEach((lv, i) => lv.forEach(q => them(be, "Toán", i < 8 ? 1 : i < 17 ? 2 : 3, q[0], q[2], q[1].filter(x => x !== q[2]), q[3])));
for (const be of ["lucie", "lucas"]) {
  fs.writeFileSync(`games/anh-chung/cau-hoi/${be}.json`, "[\n" + ra[be].map(x => JSON.stringify(x)).join(",\n") + "\n]\n");
  const m = {}; ra[be].forEach(x => m[x[0]] = (m[x[0]] || 0) + 1); console.log(be, ra[be].length, m);
}
console.log("loại:", loai); for (const k of Object.keys(mau)) if (k !== "trùng") console.log(k, mau[k].slice(0, 12));
