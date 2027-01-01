# BẢN BÀN GIAO ĐẦY ĐỦ cho trợ lý AI (Gemini / Jules / Claude) làm việc trên kho này

Trang game học tập của hai bé, chạy trên GitHub Pages: https://ngocanhno1.github.io
Chủ kho: anh Nguyễn Hoàng Ngọc Anh. Xưng "em", gọi "anh". Anh rất ít rành kỹ thuật: tự làm trọn vẹn, không bắt anh bấm,
không hỏi lại điều tự quyết được; chỉ hỏi trước việc tốn tiền, xóa dữ liệu, không làm lại được. Báo cáo ngắn, tiếng Việt, kèm link.

## 1. Hai bé
- Lucie = Nguyễn Ngọc Tường San (gọi Tường San), lớp 3A6. Lucas = Nguyễn Ngọc Tường Minh (gọi Tường Minh), lớp 1A5.
  Trường TH&THCS Chu Văn An. Bố Ngọc Anh, mẹ Thu Hà. Luôn lấy từ games/anh-chung/thong-tin.js (window.HS), không ghi cứng.
- Nội dung: Lucie lớp 3 (GDPT 2018, Kết nối tri thức; Tiếng Anh Global Success 3, Fun for Flyers); Lucas lớp 1 (câu rất ngắn, tự đọc to).
- Nhân vật luôn là mặt thật: img/lucie.webp, img/lucas.webp (games/anh-chung/mat-that.js: MatThat.url(c), MatThat.dan(head, c, opts)).
- Tiền thưởng trong nhà là "CIECAS" (đọc "ci cát"), đổi quà ở games/cua-hang/ (bố mẹ duyệt ở games/cua-hang/bo-me/).

## 2. Cấu trúc kho
- index.html: trang chủ. Mảng `GAMES` (game mới thêm lên ĐẦU, `isNew: true`, bỏ isNew của game trước), bảng `CUPS` (đếm cúp mỗi game).
  Lưới 3 ô mỗi hàng; Cửa hàng luôn ở cuối mảng.
- thanh-tich/index.html: Bảng thành tích (đọc `giaDinh_nhatKy`, bảng tên game `duaxe: "...", ...`), chỉnh giới hạn giờ chơi.
- games/<ten-game>/index.html: MỖI GAME MỘT TỆP (HTML + CSS + JS). Hiện có: lucie-lucas, dao-kho-bau-toan-hoc, tho-mo-nhi, dua-xe,
  lucas-racing, rung-chuong-vang, duoi-hinh-bat-chu, hoi-lang-ca-dao, fun-for-flyers, sach-truyen, ky-nang, dua-thuyen, cua-hang.
- tc/index.html: tay cầm điện thoại cho game Đua Thuyền (chơi trên TV, mỗi bé một điện thoại).
- theo-doi-gemini/index.html: trang theo dõi token Claude và Gemini, lượt dùng từng tài khoản.
- tools/tv-lg/: mã app TV LG (webOS) chỉ mở trang chủ; không cần sửa khi thêm game.
- manifest.webmanifest, sw.js: ứng dụng cài được (mọi trang có link manifest + đăng ký /sw.js).

## 3. Tệp dùng chung games/anh-chung/ (game nào cũng phải nạp)
- dong-bo.js: ĐẦU <head>. Đồng bộ localStorage giữa các máy qua Google Apps Script (mã nguồn tools/dong-bo-apps-script.gs).
- dem-gio.js (defer): đồng hồ giờ chơi mỗi ngày (mặc định Lucie 45, Lucas 30 phút), hết giờ màn "nghỉ mắt", bố mẹ giải phép nhân để thêm 15 phút.
  Game cho hai bé chơi cùng lúc thì đặt `window.DEM_GIO_HAI_BE = true` trước khi nạp.
- giong-noi.js: thay giọng máy bằng giọng VieNeu-TTS đọc sẵn. Cứ gọi speechSynthesis bình thường (vi-VN; câu tiếng Anh en-US).
  Câu tiếng Việt nằm sẵn trong mã game sẽ được máy chủ đọc trước (workflow doc-giong.yml). Câu ghép động thì tạm dùng giọng máy.
- nhac-nen.js: nhạc nền (data-ten, data-bpm, data-goc, data-kieu, data-not, data-vitri).
- anh-that.js: đổi emoji thành ảnh thật (bảng anh-nguon.json); phần tử có data-giu-icon thì giữ nguyên.
- mat-that.js, thong-tin.js.

## 4. Quy tắc làm game
- Chơi tốt trên TV (màn ngang, phím mũi tên/OK, phím 1-4 chọn đáp án) và điện thoại (chạm).
- Mỗi câu hỏi có nút "🔊 Đọc"; lượt của Lucas tự đọc.
- Ghi kết quả: localStorage `giaDinh_nhatKy` mảng {t, g: mã game, c: "lucie"|"lucas", s: môn, q: câu hỏi, ok}. Cúp: `<maGame>_<lucie|lucas>`.
- Lưu ván đang dở, vào lại tự chơi tiếp (hoặc nút "Chơi tiếp").
- Kiểm tra kỹ phép tính, mỗi câu đúng 1 đáp án, đáp án sai hợp lý, câu hợp lứa tuổi. Không nhân vật/thương hiệu có bản quyền. Không ghi "Sách Cánh Diều".
- Tranh minh họa: ghi games/<ten-game>/anh-nguon.json ({"mã": {"ai": "mô tả tiếng Anh", "seed": n}} hoặc {"t": "bài Wikipedia"});
  máy chủ (lay-anh.yml) tự vẽ/tải về anh/<mã>.webp. Trong game luôn có đường lui khi chưa có ảnh (không để khung trống).
- Tự chạy thử trước khi đưa lên (mở trang, chơi hết một ván, không lỗi console).

## 5. Việc tự động trên máy chủ GitHub (.github/workflows) — không cần ai bật máy
- doc-giong.yml: đọc giọng VieNeu cho mọi câu trong game và truyện (mỗi đêm + khi sửa game).
- lay-anh.yml: lấy/vẽ ảnh minh họa theo anh-nguon.json (mỗi đêm).
- ve-tranh.yml: vẽ bù tranh Sách truyện bằng FLUX miễn phí (mỗi đêm).
- nhan-tranh.yml: 20 phút/lần kéo tranh Gemini (tab vẽ gửi qua Firebase) về kho; có GEMINI_API_KEY thì soát lỗi trước, tranh lỗi ghi vào *-ve-lai.
- xuong-gemini.yml: gọi Gemini API làm việc theo tệp xuong/viec/*.json (cần secret GEMINI_API_KEY).
- gia-han-tv.yml: thứ Hai hằng tuần gia hạn Developer Mode của TV LG (để app không bị xóa).

## 6. Dữ liệu trên Firebase Realtime Database
Gốc: https://lucie-lucas-ciecas-default-rtdb.asia-southeast1.firebasedatabase.app/gd_hh1g8b83gym1g74zmily/
- argon/lan (sổ lượt Gemini: e, t, tok, viec, phien, kq), argon/tk (tài khoản: tt, ve:"duoc"), argon/claude (sổ token Claude).
- phong/dt_<mã> (tay cầm Đua Thuyền), sach-truyen-tai / ky-nang-tai (tranh chờ nhận), sach-truyen-ve-lai / ky-nang-ve-lai (tranh cần vẽ lại), ví CIECAS của cửa hàng.

## 7. Sách truyện nói và Trường Kỹ Năng
- Sách truyện: games/sach-truyen/truyen/tuan-XX.json. Thêm truyện bằng tools/them_truyen.py (định dạng ghi ở đầu tệp đó); 2 ngày phát 1 truyện,
  luôn làm sẵn trước ~10 truyện. Mỗi truyện: tiêu đề, bìa, 5-8 trang, bài học, 3 câu hỏi riêng Lucie, 3 câu riêng Lucas, lời chúc ngủ ngon.
- Tranh có hai bé: vẽ bằng Nano Banana Pro trong AI Studio (tools/gemini-trinh-duyet.js, tools/gemini-ky-nang.js chạy trong Chrome),
  theo bảng nhân vật games/sach-truyen/anh/nhan-vat.webp. Lỗi hay gặp: vẽ Lucas hai lần, Lucas đeo kính (chỉ Lucie đeo kính hồng).
- Trường Kỹ Năng (games/ky-nang): bài học kỹ năng mềm, mỗi bài 5 trang tranh + câu hỏi kiểm tra, nhận CIECAS.

## 8. Đưa lên
- Commit thẳng vào main (anh không duyệt PR), tác giả "Nguyễn Hoàng Ngọc Anh" <ngocanhbtg88@gmail.com>, lời commit tiếng Việt.
- Không xóa tệp trong games/anh-chung/giong/, anh/, games/*/anh/ (máy chủ tạo).
- GitHub Pages cập nhật sau ~1 phút; TV, điện thoại tự thấy bản mới.

## 9. Clip hoạt hình và giọng đọc (chốt 05/12/2026 — mọi AI phải giữ)
- LUÔN lấy bản mới nhất trên kho (git pull / tải raw từ GitHub) TRƯỚC khi sửa một tệp rồi đóng gói DEPLOY, vì gói zip ghi đè cả tệp:
  dùng bản cũ trong trí nhớ sẽ xóa mất bản vá của người khác (hoat-hinh-truyen.js, giong-noi.js, nhac-nen.js, auto_gemini_web_video.py, tools/doc_giong*.py).
- Clip: chỉ phát clip có tên trong games/<sach-truyen|ky-nang>/video/veo-done.json. Clip không đạt thì XÓA hẳn tệp, không để thừa trong kho.
  Nén bằng tools/lap_muot_video.py (H.264 main 3.1, yuv420p, 24fps, rộng tối đa 960px, không tiếng, faststart, hòa mờ 0,8 giây cuối vào đầu để LẶP LIỀN MẠCH).
  Tên clip trùng tên ảnh gốc (tuan-XX-bia, tuan-XX-1..6; Trường Kỹ Năng 01-1 ... theo tên ảnh trong games/ky-nang/anh/).
  hoat-hinh-truyen.js tự cho clip phủ kín đúng khung tranh (không đặt height:auto). Soát clip trước khi thêm vào veo-done: mặt không nhòe, nhân vật không quay lưng, Lucie kính hồng, Lucas không kính.
- Máy cơ quan (scripts/auto_gemini_web_video.py) làm clip theo thứ tự: truyện dở dang → truyện sắp phát (ngày gần nhất) → Trường Kỹ Năng → truyện cũ.
- Giọng đọc: DUY NHẤT Hoài My (edge-tts vi-VN-HoaiMyNeural). Không dùng VieNeu, không chạy tools/kiem_giong.py (đọc lại bằng VieNeu).
  Máy chủ: doc-giong.yml (mỗi đêm + khi sửa game, đọc câu mới) và doc-giong-edge.yml (đọc lại hàng loạt, 6 máy). Sổ đã đọc: games/anh-chung/giong/edge-xong-*.txt.
  Truyện đã đọc bằng Gemini TTS ghi ở giong-gemini/da-doc.json (không đọc đè).
- Nhạc nền (nhac-nen.js) tự nhỏ xuống 35% khi đang có giọng đọc.

## 10. Bot Telegram (06/12/2026)
- scripts/bot_telegram.py chạy trên máy cơ quan (Start_AutoVideo.bat tự bật, hoặc Chay_Bot_Telegram.bat). Chỉ dùng thư viện chuẩn Python.
- Token/chat_id: C:\GeminiAutoVideo\telegram.json hoặc C:\GeminiBot\.env; chưa có chat_id thì nhắn /start, bot tự lưu. Chỉ trả lời đúng chat_id đã lưu.
- Lệnh: /trangthai /clip /giong /loi /giup. Tự báo 10 phút/lần: workflow lỗi, gói DEPLOY mới, cảnh báo giữ bản vá, máy ngừng đẩy clip >2 giờ, tổng kết 21h.
- Dữ liệu lấy từ GitHub công khai (raw + API), nên đúng cả khi kho trên máy chưa cập nhật. Nhật ký: C:\GeminiAutoVideo\Logs\bot-telegram.log.

## 11. Bộ khung game mới (23/12/2026)
- Game mới KHÔNG tự viết câu hỏi hay hộp câu hỏi: nạp games/anh-chung/hoi-dap.js (HoiDap.chonBe / hoi / ketQua / noi / tieng). Kho câu dùng chung ở
  games/anh-chung/cau-hoi/{lucie,lucas}.json (~2.000 câu, gộp bằng `node tools/gop_cau_hoi.js`). Hộp hỏi tự chống lặp, cho gặp lại câu sai, tự chỉnh độ khó, ưu tiên môn sắp thi.
- Hình đồ vật, con vật trong Canvas: games/anh-chung/hinh-3d.js (H3.ve), hình ở games/anh-chung/hinh3d/ (Fluent Emoji 3D, giấy phép MIT).
- Thư viện ngoài (three, qrcode, font-awesome, twemoji, cubejs) để sẵn ở games/anh-chung/thu-vien/. KHÔNG gọi CDN. Tailwind dựng sẵn: sửa class xong chạy `bash tools/dung_tailwind.sh`.
- Mẫu tham khảo: games/phat-den, games/phat-qua (30 màn), games/nong-trai (cây lớn theo giờ thật). Bìa game là ảnh chụp trong game: games/<game>/bia.webp.

## 12. Nhạc nền và chơi trên TV (23/12/2026)
- Nhạc nền là NHẠC THẬT (Kevin MacLeod, CC BY 4.0) ở games/anh-chung/nhac/*.mp3, phát bằng games/anh-chung/nhac-nen.js. TUYỆT ĐỐI không viết lại nhạc tự tổng hợp (oscillator) làm nhạc nền; thuộc tính data-bpm/data-goc/data-not đã bỏ.
  Game mới: thêm một dòng vào bảng BAI (tên thư mục game -> mã bài), nạp script với data-ten. Giữ dòng ghi nguồn nhạc ở chân trang chủ và nhac/nguon.html (điều kiện của giấy phép).
- TV LG yếu: games/anh-chung/che-do-tv.js tự đổi chất liệu 3D sang Lambert, giảm số mặt, tắt bóng, tự hạ độ nét khi khựng, khóa 30 khung/giây. Phải nạp ngay SAU three và TRƯỚC mã game.
  Game dùng module (duoi-hinh-bat-chu) tự xử lý qua window.CHE_DO_TV. Game Canvas 2D: trên TV vẽ tối đa 1280 điểm ngang.

## 13. Boss Cuối Tuần và Hội Chợ Tết (23/12/2026)
- games/boss-cuoi-tuan (mã bosstuan): máu boss trừ theo số câu đúng cả tuần của HAI con ở MỌI game (đọc giaDinh_nhatKy), câu trong game này tính gấp đôi. 12 boss đổi theo tuần (thứ Hai). Lưu bosstuan_<be>.
- games/hoi-cho-tet (mã hoichotet): 4 gian (bánh chưng, câu đối, lì xì, pháo hoa) và ngôi nhà trang trí. Lưu hoichotet_<be>. Màn ngang vẽ theo khung cao 720 rồi phóng (biến tiLe), chạm phải chia cho tiLe.

## 14. TV LG: khung 1280, trình duyệt cũ, điều khiển từ xa (24/12/2026)
- TV LG chạy Chrome đời cũ (webOS 5 = Chrome 68, webOS 6 = 79, webOS 22 = 87). Dòng ĐẦU TIÊN trong <head> mọi trang phải là
  `<script src="/games/anh-chung/tuong-thich.js"></script>`: tự dịch CSS mới (inset, clamp, min/max, gap trong flex, aspect-ratio, :focus-visible, :where) và bù hàm JS thiếu.
  CÚ PHÁP JavaScript thì không dịch được: CẤM `?.`, `??`, `||=`, trường riêng `#x`, `static {}`. Một chữ `?.` là cả game không chạy trên TV.
  Trước khi đẩy lên: `node tools/kiem_tra_tv.js` (báo tệp và dòng có cú pháp TV không hiểu).
- App TV chạy màn 1920x1080: tuong-thich.js bọc trang trong khung 1280x720 rồi phóng lên (chữ to gấp rưỡi, chip nhẹ hơn 2 lần). Thiết kế cho TV ở cỡ 1280x720. Tắt thử: ?khung=0.
  Sách truyện và Trường Kỹ Năng (có phim) chạy ngoài khung.
- Điều khiển từ xa: games/anh-chung/dieu-khien-tv.js lo mũi tên (nhảy tới nút gần nhất đúng hướng), OK, Quay lại và tự làm sáng nút chính. Game mới chỉ cần nút là <button>/<a>.
  Game tự xử lý phím nào thì PHẢI gọi e.preventDefault() cho phím đó, nếu không nút sáng sẽ nhảy hai lần.
- CSS riêng cho TV: đặt trong `.tv-nhe ...`. Chữ câu hỏi từ 30px, đáp án từ 24px, không chữ nào dưới 15px; cả 4 đáp án phải nằm trong một màn, không phải cuộn.
- Tranh bìa trang chủ: img/bia/<tên game>.webp (640x326), thêm tên vào CO_BIA trong index.html.

## 15. Âm thanh 5 game mới (24/12/2026)
- Tiếng động: bản ghi thật `games/anh-chung/tieng/*.mp3` (56 tệp, ~0,9 MB; nguồn và giấy phép ở `tieng/nguon.html`, công thức cắt trộn ở `tools/lam_tieng_dong.py`). Phát bằng `HoiDap.tieng("ten", {to, toc, sau})`, đầu game gọi `HoiDap.nap([...])` để tải sẵn. Chạy bằng Web Audio, tự nhỏ xuống khi có giọng đọc. KHÔNG quay lại tiếng oscillator.
- Giọng đọc: mọi câu ghép lúc chơi phải nằm trong `tools/cau_doc_hoi_dap.js`. Sửa lời thoại, thêm câu hỏi thì chạy `node tools/cau_doc_hoi_dap.js` rồi đẩy `games/anh-chung/cau-doc-them.json`; máy chủ tự đọc bằng Hoài My. Tránh ghép số không giới hạn (tổng xu, tổng điểm) vào câu nói.
- `HoiDap.noiSau(câu, ms)`: đọc sau khi câu trước xong, không cắt ngang.

## 16. iPhone, nhạc nền bản 8 (31/12/2026) — đọc trước khi sửa
- Nhạc: `games/anh-chung/nhac-nen.js`, bảng `BO` (mỗi game 2-3 bài, tự luân phiên). Tệp mp3 phải là VÒNG LẶP đã cắt bằng `tools/lam_vong_nhac.py` (dưới 1,4 MB, -17 LUFS, có đệm 0,2 giây đầu), kèm độ dài trong bảng `VONG`. KHÔNG bỏ cả bài gốc 5-12 MB vào `nhac/`: iPhone và TV hết bộ nhớ.
- Tiếng động mọi game: `Tieng.phat("ten")` (nhac-nen.js) hoặc `HoiDap.tieng("ten")`. CẤM tự ghép tiếng/nhạc bằng createOscillator.
- Điện thoại: `tuong-thich.js` gắn lớp `dien-thoai` (và `ios`) cho <html>; khi nằm ngang tự thu nhỏ cả trang qua thẻ viewport. CSS điện thoại ngang dùng `@media (orientation:landscape) and (max-height:520px)`. Đừng thêm chiều rộng cố định, đừng dùng `100vh` mà thiếu `100dvh`.
- Trong game chỉ có MỘT nút nhạc nổi, tự né nút bấm. Đồng hồ chơi và thẻ linh vật chỉ hiện vài giây. Không thêm nút, huy hiệu nổi mới ở góc màn hình.
- Câu nói ghép lúc chơi: thêm vào `tools/cau_doc_hoi_dap.js` rồi chạy lại (mục 15). Không đưa số tự do vào câu nói.
- Trang nào cũng phải nạp `tuong-thich.js`, `dong-bo.js`, `che-do-tv.js`, `dem-gio.js` (sách truyện từng bị mất 3 tệp sau nên không đồng bộ được TV).

## 17. Chống màn hình đen ở game 3D trên TV LG (01/01/2027) — đọc trước khi sửa
- TV LG ít bộ nhớ hình, có thể thu mất phần vẽ 3D giữa lúc chơi: chữ vẫn chạy, hình đen. Bộ cứu nằm ở `tuong-thich.js` mục 0a (chờ 2,5 giây, rồi gọi `window.__matHinh3D` hoặc mở lại trang). Số lần mất hình ghi ở `tvDo.matHinh`.
- `che-do-tv.js`: KHÔNG gọi `setPixelRatio`/`setSize` giữa ván; ảnh dán 3D tối đa 512 điểm trên TV. Canvas chỉ để thử WebGL phải đặt `__boQua3D = true` và trả lại bằng `WEBGL_lose_context`.
- Game 3D mới nên có bản 2D dự phòng (như `init2D` của dua-xe) và thêm tên vào `CO_2D`.
- Trước khi đẩy LUÔN chạy `node tools/kiem_tra_tv.js`. Ngày 01/01/2027 `dem-gio.js` và `nhac-nen.js` bị đẩy lên kèm dấu `<<<<<<<` làm mọi game mất nhạc, mất đồng hồ. Công cụ tự đồng bộ không được đẩy khi còn dấu xung đột.
- Hộp thưởng bật giữa màn hình (rương, quà) KHÔNG được hiện khi đang có câu hỏi, trận boss hay đang đua. Game khai báo `window.__dangBan = () => true/false`, hộp thưởng chờ tới lúc rảnh (`choRoiMo` trong sieu-nang-cap-toan-dien.js).
- Bản 2 (v18): TV thật vẫn đen dù không mất ngữ cảnh. `che-do-tv.js` vẽ WebGL vào khung ẩn rồi chép sang canvas 2D; tự soi điểm ảnh, đen thì đổi kiểu vẽ 0→1→2→bản 2D (khóa `cheDoTV_kieu3D`). Dòng chữ nhỏ góc dưới trái (`#nhanKieu3D`) ghi phiên bản, kiểu vẽ, chip hình để đọc qua ảnh chụp: giữ tới khi anh xác nhận TV hết đen. Đổi cách vẽ thì tăng `PHIEN_BAN`.
- Game dùng three dạng module: `new (window.TV3D ? TV3D(THREE.WebGLRenderer) : THREE.WebGLRenderer)({...})`.

## 18. Rà soát toàn bộ (01/01/2027) — quy tắc rút ra
- Thử trên trình duyệt đời cũ bằng `tools/choi-thu/ra.js` (bấm phím ngẫu nhiên như trẻ, tự soi chữ tràn, nút bị đè, màn đứng yên). Màn đứng yên trên 40 bước thường là KẸT.
- Hộp thoại dùng chung đặt id `ll-pop-...` hoặc `ll-modal-...`: `tuong-thich.js` mục 0z tự chặn phím lọt xuống game.
- Hộp chỉ có nút "Đóng" vẫn đóng được bằng điều khiển nhờ `hopPhu` trong dieu-khien-tv.js. Đừng bỏ.
- KHÔNG dùng CSS `zoom` trên TV (trình duyệt cũ tính sai vị trí nút). KHÔNG đặt huy hiệu, thẻ nổi ở góc dưới phải khi đang chơi: che đáp án.
- Nút xóa tiến độ: ẩn trên TV, ở máy khác phải giải phép tính của người lớn.
- Trang chủ trên TV và điện thoại nằm ngang: lưới trò chơi đứng trước, dải tiện ích (`ll-dai-...`) đứng sau bằng CSS order. Lưới có `autofocus` ở game đầu.

## 19. Nhạc tự động, cài đặt để cuối trang (anh yêu cầu 01/01/2027)
- KHÔNG thêm lại bảng chọn nhạc, nút nhạc, nút loa trong game. Nhạc tự chọn, tự bật (`nhac-nen.js`); chỉ có một nút bật/tắt `#caiDatNhac` ở cuối trang chủ (khóa `nhacNen2`).
- Mở trang nào cũng phải thấy nội dung chơi trước. Mọi cài đặt, dải tiện ích, chọn màu, hồ sơ đặt ở CUỐI trang.

## 20. Phim trong Sách truyện (01/01/2027)
- 40 truyện `tuan-XX` có phim từng trang: `video/tuan-XX-N.mp4`, tranh `anh/tuan-XX-N.webp`. Trong `truyen/*.json`, trường `anh` và `bia` là CÂU MÔ TẢ để vẽ, không phải đường dẫn.
- Phim hiện được nhờ thẻ `#tranhTrang` nằm dưới khung vẽ; `hoat-hinh-truyen.js` thay nó bằng `<video>`. Làm lại giao diện thì phải giữ thẻ này và khung vẽ trong suốt. Ảnh bìa ngoài kệ phải có class `bia` để không tốn bộ giải mã.
- Tập đã xem ghi ở `sachtruyen_doc`.
