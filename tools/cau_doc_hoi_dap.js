// Liệt kê MỌI câu mà các game dùng hoi-dap.js đọc lên (câu ghép lúc chơi + câu hỏi + "Đáp án đúng là: ..."),
// tách và tính mã đúng như giong-noi.js, câu nào chưa có mp3 thì ghi vào games/anh-chung/cau-doc-them.json {mã: lời đọc}.
// tools/doc_giong.py đọc tệp này nên máy chủ tự đọc bằng Hoài My. Chạy lại sau khi thêm câu hỏi hoặc sửa lời: node tools/cau_doc_hoi_dap.js
const fs = require("fs"), path = require("path"), AC = path.join(__dirname, "../games/anh-chung/");
const doc = (f) => fs.readFileSync(path.join(__dirname, "../games", f), "utf8").replace(/\r\n/g, "\n");
const gn = doc("anh-chung/giong-noi.js");
const lay = (re) => { const m = gn.match(re); if (!m) throw Error("giong-noi.js đã đổi, không thấy " + re); return m[0]; };
const { CAT, CAT_VE, chuan, ma, coChuSo, vn } = new Function(
  lay(/var CAT = .*;/) + lay(/var CAT_VE = .*;/) + lay(/  function chuanHoaVanNoi\([\s\S]*?\n  }\n/) + lay(/  function chuan\([\s\S]*?\n  }\n/) + lay(/  function ma\([\s\S]*?\n  }\n/) + lay(/  function coChuSo\([\s\S]*?\n  }\n/) +
  "return {CAT:CAT,CAT_VE:CAT_VE,chuan:chuan,ma:ma,coChuSo:coChuSo,vn:chuanHoaVanNoi};")();
const bang = (f, ten) => { const s = doc(f), i = s.indexOf("var " + ten + "=") >= 0 ? s.indexOf("var " + ten + "=") : s.indexOf("var " + ten + " ="); const j = s.indexOf("\n];", i); const k = s.indexOf("];", i); return new Function(s.slice(i, (s.slice(i, s.indexOf("\n", i)).includes("];") ? k : j + 1) + 2) + ";return " + ten)(); };
const C = [], noi = (...a) => C.push(...a), day = (a, b) => Array.from({ length: b - a + 1 }, (_, i) => a + i);
const BE = ["Tường San", "Tường Minh"];

// Boss Cuối Tuần
for (const q of bang("boss-cuoi-tuan/index.html", "DS_QUAI")) {
  noi(`Chào mừng tới lâu đài! Tuần này có ${q.ten}. Hãy bấm Vào trận để cùng góp sức đánh quái nhé!`, `${q.ten} ra đòn! Bấm nhanh khi vòng vàng chạm vào khiên để đỡ nhé!`);
  for (const c of bang("boss-cuoi-tuan/index.html", "TEN_CAP")) noi(`Tuyệt vời! Cả hai chị em Lucie và Lucas đã cùng nhau hạ được ${q.ten} cấp ${c}!`);
}
const chieu = bang("boss-cuoi-tuan/index.html", "DS_CHIEU_BOSS");
for (const q of bang("boss-cuoi-tuan/index.html", "DS_QUAI")) chieu.forEach((c) => noi(`${q.ten} tung chiêu ${c.ten}! Bấm OK đúng lúc để đỡ nhé!`));
const kn = [...doc("anh-chung/tien-hoa-nhan-vat.js").matchAll(/id: "sk\d", ten: "([^"]+)"/g)].map((m) => m[1]);
BE.forEach((b) => kn.forEach((k) => noi(`${b} bật ${k} hồi phục và bảo vệ!`, `${b} kích hoạt ${k}!`, `${b} tung tuyệt chiêu ${k}!`)));
noi("Chúc mừng con mở được rương kho báu!", "Hai chị em hòa nhau quá tuyệt vời! Cả hai đều nhận phần thưởng lớn!");
for (const m of doc("anh-chung/tien-hoa-nhan-vat.js").matchAll(/bac: *(\d+)[^\n]*?tenLucie: *"([^"]+)"[^\n]*?tenLucas: *"([^"]+)"/g)) noi(`Chúc mừng! Chị Tường San vừa tiến hóa lên bậc ${m[1]}: ${m[2]}!`, `Chúc mừng! Em Tường Minh vừa tiến hóa lên bậc ${m[1]}: ${m[3]}!`);
["Em Tường Minh", "Chị Tường San"].forEach((b) => { noi(`${b} kích hoạt Hợp Thể Song Thần Thú!`); kn.forEach((k) => noi(`${b} tung tuyệt chiêu ${k}!`)); [5, 10].forEach((n) => noi(`${b} đúng liên tiếp ${n} câu rồi! Siêu đỉnh luôn!`)); noi(`${b} vừa phá kỷ lục mới, xuất sắc quá!`); });
for (const m of doc("anh-chung/khung-va-ky-luc.js").matchAll(/^    "([^"]+[!?])",?$/gm)) noi(m[1]);
BE.forEach((b) => noi(`Lượt đầu tiên của ${b}! Chọn vũ khí, Kỹ năng Anh Hùng hoặc Hợp Thể Song Thú nhé!`, `Trận đấu kết thúc! Rủ ${b} cùng vào góp sức hạ quái nhé!`));
noi("Trận đấu kết thúc! Hai chị em phối hợp quá ăn ý luôn!");
// Hội Chợ Tết
const T = "hoi-cho-tet/index.html";
bang(T, "KHAY_GOC").forEach((m) => noi(`Con chọn ${m.ten} nhé!`));
for (const [c, n] of bang(T, "CAU_DOI")) { noi(`Mình cùng xếp câu đối ${c} nhé!`, `${c}. ${n}`); c.split(" ").forEach((w) => noi("Chữ tiếp theo là " + w)); }
bang(T, "DO_TRANG_TRI").forEach((m) => noi(`Con đã mua ${m.ten} rồi!`));
[5, 10, 15, 20, 30].forEach((n) => noi(`Chúc mừng con nhận được ${n} xu lì xì!`));
day(0, 5).forEach((n) => noi(`Con đã gói xong ${n} chiếc bánh chưng! Giỏi quá, xu lì xì của con đây!`, "Lần sau mình gói nhanh hơn nhé!"));
day(0, 6).forEach((n) => noi(`Con đã hoàn thành ${n} câu đối! Ông đồ khen con giỏi lắm!`));
noi("Tuyệt vời! Con được nhân đôi số xu!", "Con chưa đủ xu, ra chợ chơi thêm nhé!", "Con đã hái được thật nhiều xu lì xì từ cây đào Tết!", "Tuyệt vời! Con đã thắp sáng cả bầu trời đêm giao thừa!", "Chào mừng Tường San và Tường Minh đến Hội Chợ Tết! Cùng chọn một gian hàng nhé!");
[3, 4, 5, 6, 7, 8].forEach((k) => noi("Bắn quả có số chia hết cho " + k)); [300, 400, 450, 500].forEach((k) => noi("Bắn quả có số lớn hơn " + k));
[8, 10, 12].forEach((k) => noi("Bắn quả có số bé hơn " + k)); [6, 9, 12, 15, 18].forEach((k) => noi("Bắn quả mang số " + k));
day(3, 9).forEach((a) => day(3, 9).forEach((b) => noi(`Kết quả của ${a} x ${b}`))); day(2, 8).forEach((a) => day(2, 7).forEach((b) => noi(`Kết quả của ${a} + ${b}`)));
// Xe Trượt Phát Quà
day(1, 100).forEach((m) => noi(`Màn ${m}. Phát ${Math.min(26, Math.round(6 + (m - 1) * 16 / 55))} gói quà nào!`, `Tuyệt vời! Con đã phát quà xong màn ${m}!`));
// Sút Phạt Đền
const thu = bang("phat-den/index.html", "ANIMALS");
day(1, 100).forEach((l) => noi(`Trận ${l}! Đối thủ là thủ môn ${thu[(l - 1) % thu.length].ten}!`, `Con đã thắng trận ${l} rồi! Xuất sắc lắm!`));
BE.forEach((b, i) => { const k = BE[1 - i]; noi(`${b} quay mặt đi nhé! ${k} chọn hướng bay đi nào!`, `Xong rồi! Đến lượt ${b} sút bóng!`, `Siêu phẩm góc cao! Hai điểm cho ${b}!`, `Đỉnh cao! Trúng hồng tâm vàng! Cộng hai điểm và mười xu CIECAS cho ${b}!`, `Vào rồi! Tuyệt vời ${b} ơi!`, `Bắt dính bóng rồi! ${b} là thủ môn siêu đẳng!`, `Chúc mừng ${b} đoạt Cúp Vô Địch và ${k} nhận Huy chương Fair Play!`); });
// Nông Trại Của Em
const N = "nong-trai/index.html", cay = bang(N, "CROPS"), con = bang(N, "ANIMALS");
day(2, 100).forEach((c) => noi(`Chúc mừng lên cấp ${c}! Nông trại thêm rộng lớn!`, `Lên cấp ${c} để mở ô ruộng này nhé!`)); noi("Con được mở thêm 1 ô ruộng mới!");
cay.forEach((c) => noi(`Con được trồng ${c.ten}!`, `Thu hoạch ${c.ten}!`, `Cây ${c.ten} mở ở cấp ${c.cap} nhé!`, `Cần ${c.gia} xu để mua hạt ${c.ten}!`, `Đã trồng ${c.ten}! Chạm vào cây để tưới nước nhé!`));
con.forEach((a) => noi(`Con được nuôi ${a.ten}!`, `${a.ten} rất vui khi được em vuốt ve!`, `Thu được ${a.spTen}!`, `${a.ten} ăn no rồi! Chờ một lát để thu ${a.spTen} nhé!`, `${a.ten} kêu ${a.keu}`));
bang(N, "DECORS").forEach((d) => noi(`Nông trại đã có ${d.ten} rồi!`, `Cần ${d.gia} xu để mua ${d.ten}!`, `Đã đặt ${d.ten} lên nông trại!`));
bang(N, "VILLAGERS").forEach((v) => noi(`Giao đơn cho ${v} thành công!`)); noi("Đã nhận xu quà mỗi ngày!", "Cây này đã tưới đủ 2 lần rồi, chờ chín nhé!", "Cố lên! Cây vẫn lớn nhanh hơn 20%!");
["Đang thăm nông trại chị Lucie!", "Đang thăm nông trại em Lucas!"].forEach((x) => noi(x + " Chọn cây đang lớn để tưới giúp nhé!"));
// Mọi câu viết liền trong lời gọi noi("...") / say("...") / toast("...") / goiHoi("...") của 5 game
for (const g of ["thu-thanh", "boss-cuoi-tuan", "hoi-cho-tet", "phat-qua", "phat-den", "nong-trai"]) for (const m of doc(g + "/index.html").matchAll(/"([^"\\\n]*[^\x00-\x7f][^"\\\n]*[!?.])"/g)) if (!/[<>{}]/.test(m[1])) noi(m[1]);
["Đúng rồi, giỏi quá!", "Chính xác!", "Tuyệt vời!", "Con làm tốt lắm!", "Cố lên con nhé!"].forEach((x) => noi(x));
const soCauGame = C.length;
// Hộp hỏi đáp
const hd = doc("anh-chung/hoi-dap.js"), laAnh = new Function(hd.match(/  function laAnh\([\s\S]*?\n  }\n/)[0] + "\nreturn laAnh;")();
const EN = []; day(1, 4).forEach((n) => noi("Đáp án " + n)); noi("Đáp án đúng là");
for (const b of ["lucie", "lucas"]) for (const q of JSON.parse(doc(`anh-chung/cau-hoi/${b}.json`))) [q[2], q[3], q[4], q[5], q[6], q[7]].forEach((x) => { if (x) (laAnh(x, q[0]) ? EN : C).push(String(x)); });

const co = new Set(fs.readdirSync(AC + "giong").filter((f) => f.endsWith(".mp3")).map((f) => f.slice(0, -4)));
const sua = (t) => vn(t).replace(/_{2,}|\.{3,}|…|(^|\s)_(?=\s|$)/g, " chấm chấm ").replace(/=>|⇒|→|bằng >|bằng lớn hơn/g, ", ").replace(/²/g, " vuông").replace(/³/g, " khối").replace(/[\u{1F000}-\u{1FFFF}\u2600-\u27BF\uFE0F\u200D]/gu, " ").replace(/\s*>\s*/g, " lớn hơn ").replace(/\s*<\s*/g, " bé hơn ").replace(/(\d)\.(\d{3})\b/g, "$1$2").replace(/(\d)\s*[x×]\s*(?=\d)/gi, "$1 nhân ").replace(/(\d)\s*\+\s*(?=\d)/g, "$1 cộng ").replace(/(\d)\s*[-−]\s*(?=\d)/g, "$1 trừ ").replace(/\s*\/\s*(?=\D)/g, ", ").replace(/["“”'‘’()\[\]«»*_]/g, " ").replace(/\s+([,?!])/g, "$1").replace(/\s+/g, " ").trim();
let them = {}; try { them = JSON.parse(fs.readFileSync(AC + "cau-doc-them.json", "utf8")); } catch (e) {}
const thieu = new Map(), khoa = (p) => [ma(chuan(p)), ma(chuan(vn(p)))], roi = (p) => khoa(p).some((k) => co.has(k));
let hut = 0, tong = 0; const anh = new Map(); let gom = null;
const quet = (ds) => ds.forEach((c) => c.split(CAT).forEach((p) => {
  p = p.trim(); if (!p || !coChuSo(p)) return; tong++; if (roi(p)) return;
  const ve = p.split(CAT_VE).filter(coChuSo); if (ve.length > 1 && ve.every(roi)) return;
  hut++; (ve.length > 1 ? ve : [p]).filter((x) => !roi(x)).forEach((x) => { const t = gom === anh ? x.trim() : sua(x); if (coChuSo(t)) gom.set(khoa(x)[gom === anh ? 0 : 1], t); });
}));
gom = thieu; quet(C); gom = anh; quet(EN);   // câu tiếng Anh để giọng Mỹ đọc (TV LG không có giọng máy tiếng Anh)
let themAnh = {}; try { themAnh = JSON.parse(fs.readFileSync(AC + "cau-doc-anh.json", "utf8")); } catch (e) {}
anh.forEach((t, k) => { themAnh[k] = t; });
fs.writeFileSync(AC + "cau-doc-anh.json", JSON.stringify(themAnh, Object.keys(themAnh).sort(), 0).replace(/","/g, '",\n"'));
thieu.forEach((t, k) => { them[k] = t; });
fs.writeFileSync(AC + "cau-doc-them.json", JSON.stringify(them, Object.keys(them).sort(), 0).replace(/","/g, '",\n"'));
console.log(`${soCauGame} câu trong game, ${C.length - soCauGame} câu hỏi/đáp án; ${tong} đoạn đọc, ${hut} đoạn chưa có giọng, ${thieu.size} câu Việt và ${anh.size} câu Anh cần đọc thêm`);
if (process.argv[2] === "xem") console.log([...thieu.values()].join("\n"));
