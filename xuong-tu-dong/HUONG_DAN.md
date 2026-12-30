# Hướng dẫn chạy Xưởng Tự Động 0-Token trên máy cơ quan

Bộ công cụ này thay thế việc để AI điều khiển trình duyệt (tốn token) và các workflow vẽ ảnh FLUX hay lỗi trên GitHub Actions, chạy hoàn toàn **miễn phí (0 token điều khiển, 0 phí API)** trên máy cơ quan bật cả ngày.

## Cách cài đặt (chỉ làm 1 lần, mất ~2 phút)
1. Giải nén thư mục `xuong-tu-dong` vào thẳng thư mục gốc kho `Ngocanhno1.github.io` trên máy cơ quan.
2. Bấm đúp **`CAI_DAT_1_LAN.bat`** để máy tự cài thư viện, cấu hình tên tác giả Git và đặt lịch tự chạy mỗi 30 phút.
3. Bấm đúp **`DANG_NHAP_GEMINI.bat`** và đăng nhập tài khoản Google (Gemini Pro) của anh rồi đóng cửa sổ Chrome lại.
4. Bấm đúp **`CHAY_NGAY.bat`** để kiểm tra chạy thử lượt đầu tiên.

## Cơ chế tự động chạy ngầm mỗi 30 phút
- Tự `git pull --rebase` lấy truyện/game mới nhất từ GitHub.
- Tự tải ảnh thật từ Wikipedia (cho các mục `{"t": ...}` trong `anh-nguon.json`) và nén `.webp`.
- Tự mở Gemini Web vẽ các ảnh game/truyện còn thiếu (kèm ảnh mẫu `games/sach-truyen/anh/nhan-vat.webp` để Lucie đeo kính hồng, Lucas không đeo kính) rồi lưu `.webp`.
- Tự chạy `tools/doc_giong.py` (VieNeu-TTS) nếu máy đã cài thư viện đọc giọng.
- Tự `git commit` và `git push` thẳng lên nhánh `main`.

## Cách tắt tạm nếu cần
Mở Command Prompt và gõ:
`schtasks /Delete /TN "NgocAnh_XuongTuDong_24x7" /F`
