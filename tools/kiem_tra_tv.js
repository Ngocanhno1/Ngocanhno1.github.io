// Kiểm tra cú pháp JavaScript mà TV LG đời cũ (Chrome 68) không hiểu. Chạy: node tools/kiem_tra_tv.js
// Cần thư viện acorn (npm i acorn). Không có acorn thì dò bằng mẫu chữ.
const fs = require("fs"), path = require("path"); let ac = null; try { ac = require("acorn"); } catch (e) {}
const goc = path.join(__dirname, ".."), tep = []; let loi = 0;
(function di(d) { for (const t of fs.readdirSync(d)) { const p = path.join(d, t); if (/\.git$|node_modules|thu-vien|giong|video|xuong|scripts|tools/.test(p.slice(goc.length))) continue; const s = fs.statSync(p); if (s.isDirectory()) di(p); else if (/\.(html|js)$/.test(t) && t !== "sw.js") tep.push(p); } })(goc);
for (const p of tep) {
  const s = fs.readFileSync(p, "utf8"), ten = path.relative(goc, p), doan = [];
  if (/^(<<<<<<<|>>>>>>>) /m.test(s)) { loi++; console.log(ten + ": còn dấu xung đột git (<<<<<<< / >>>>>>>), cả tệp sẽ không chạy"); }
  if (p.endsWith(".js") && !/^\s*(import|export)\s/m.test(s)) { try { new (require("vm").Script)(s, { filename: ten }); } catch (e) { loi++; console.log(ten + ": hỏng cú pháp: " + e.message); } }
  if (p.endsWith(".js")) doan.push([s, 0, false]);
  else { const re = /<script\b([^>]*)>([\s\S]*?)<\/script>/gi; let m; while ((m = re.exec(s))) if (!/src=|json|importmap/.test(m[1])) doan.push([m[2], s.slice(0, m.index).split("\n").length - 1, /module/.test(m[1])]);
    if (/^games\/[^/]+\/index\.html$/.test(ten.replace(/\\/g, "/")) && s.indexOf("tuong-thich.js") < 0) { loi++; console.log(ten + ": thiếu thẻ nạp tuong-thich.js ở đầu <head>"); } }
  for (const [c, dong, mod] of doan) {
    if (ac) { try { ac.parse(c, { ecmaVersion: 10, sourceType: mod ? "module" : "script" }); } catch (e) { loi++; console.log(ten + ":" + (dong + e.loc.line) + ": " + e.message); } }
    else c.split("\n").forEach((d, i) => { if (d.length < 4000 && /[\w)\]]\?\.[\w([]|\?\?[^?]|\|\|=|&&=/.test(d.replace(/(["'`])(?:\\.|(?!\1).)*\1/g, ""))) { loi++; console.log(ten + ":" + (dong + i + 1) + ": " + d.trim().slice(0, 100)); } });
  }
}
console.log(loi ? loi + " chỗ TV không chạy được" : "Tốt: " + tep.length + " tệp đều chạy được trên TV đời cũ"); process.exit(loi ? 1 : 0);
