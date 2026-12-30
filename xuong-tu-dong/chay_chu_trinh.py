#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Điều phối tự động hóa 0-token cho kho Ngocanhno1/Ngocanhno1.github.io
Chạy định kỳ trên máy cơ quan (Windows 24/7):
1. git pull --rebase từ nhánh main
2. Tải ảnh Wikipedia còn thiếu trong games/*/anh-nguon.json (nhanh, miễn phí)
3. Gọi tu_dong_ve_gemini.mjs để vẽ ảnh AI còn thiếu qua Gemini Web (0 token AI điều khiển, 0 phí API)
4. Chạy tools/doc_giong.py (VieNeu-TTS) nếu máy đã cài thư viện đọc giọng
5. Tự động git commit & push thẳng lên main với tác giả Nguyễn Hoàng Ngọc Anh
"""

import json
import os
import subprocess
import sys
import urllib.parse
import urllib.request
from datetime import datetime
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LOG_FILE = Path(__file__).resolve().parent / "nhat-ky.log"
GIT_AUTHOR_NAME = "Nguyễn Hoàng Ngọc Anh"
GIT_AUTHOR_EMAIL = "ngocanhbtg88@gmail.com"


def ghi_log(msg: str) -> None:
    ts = datetime.now().strftime("%Y-%m-%d %H:%M:%S")
    line = f"[{ts}] {msg}"
    print(line, flush=True)
    try:
        with open(LOG_FILE, "a", encoding="utf-8") as f:
            f.write(line + "\n")
    except Exception:
        pass


def chay_lenh(cmd: list[str], cwd: Path = ROOT, bo_qua_loi: bool = False) -> int:
    ghi_log(f"Chạy lệnh: {' '.join(cmd)}")
    proc = subprocess.run(cmd, cwd=str(cwd), text=True)
    if proc.returncode != 0 and not bo_qua_loi:
        ghi_log(f"Cảnh báo: lệnh thoát với mã {proc.returncode}")
    return proc.returncode


def tai_anh_wikipedia() -> int:
    """Tải ảnh thật từ Wikipedia cho các mục {"t": "tên bài"} trong games/*/anh-nguon.json."""
    so_anh_moi = 0
    try:
        from PIL import Image
    except ImportError:
        ghi_log("Chưa cài Pillow — bỏ qua bước chuyển ảnh .webp cho Wikipedia.")
        return 0

    games_dir = ROOT / "games"
    if not games_dir.exists():
        return 0

    for anh_nguon in sorted(games_dir.glob("*/anh-nguon.json")):
        thu_muc_anh = anh_nguon.parent / "anh"
        thu_muc_anh.mkdir(parents=True, exist_ok=True)
        try:
            data = json.loads(anh_nguon.read_text(encoding="utf-8"))
        except Exception as e:
            ghi_log(f"Lỗi đọc {anh_nguon}: {e}")
            continue

        for ma, info in data.items():
            if not isinstance(info, dict) or "t" not in info:
                continue
            dich = thu_muc_anh / f"{ma}.webp"
            if dich.exists() and dich.stat().st_size > 1000:
                continue

            tieu_de = urllib.parse.quote(info["t"].strip())
            api_url = f"https://vi.wikipedia.org/api/rest_v1/page/summary/{tieu_de}"
            try:
                req = urllib.request.Request(
                    api_url,
                    headers={"User-Agent": "NgocAnhEduBot/1.0 (ngocanhbtg88@gmail.com)"},
                )
                with urllib.request.urlopen(req, timeout=15) as resp:
                    summary = json.loads(resp.read().decode("utf-8"))
                img_url = (
                    summary.get("originalimage", {}).get("source")
                    or summary.get("thumbnail", {}).get("source")
                )
                if not img_url:
                    continue

                tmp_file = thu_muc_anh / f"_tmp_{ma}"
                req_img = urllib.request.Request(
                    img_url,
                    headers={"User-Agent": "NgocAnhEduBot/1.0 (ngocanhbtg88@gmail.com)"},
                )
                with urllib.request.urlopen(req_img, timeout=20) as r_img:
                    tmp_file.write_bytes(r_img.read())

                with Image.open(tmp_file) as im:
                    im = im.convert("RGB")
                    im.thumbnail((1024, 1024))
                    im.save(dich, "WEBP", quality=85)
                tmp_file.unlink(missing_ok=True)
                so_anh_moi += 1
                ghi_log(f"Đã tải ảnh Wikipedia: {dich.relative_to(ROOT)}")
            except Exception as e:
                ghi_log(f"Không tải được ảnh Wikipedia cho {ma} ({info['t']}): {e}")
    return so_anh_moi


def kiem_tra_co_thay_doi() -> bool:
    proc = subprocess.run(
        ["git", "status", "--porcelain"],
        cwd=str(ROOT),
        capture_output=True,
        text=True,
    )
    return bool(proc.stdout.strip())


def main() -> int:
    ghi_log("=== BẮT ĐẦU CHU TRÌNH TỰ ĐỘNG HÓA ===")

    # 1. Đồng bộ code mới nhất từ GitHub
    if (ROOT / ".git").exists():
        chay_lenh(["git", "pull", "--rebase", "origin", "main"], bo_qua_loi=True)

    # 2. Tải ảnh Wikipedia còn thiếu
    tai_anh_wikipedia()

    # 3. Chạy Playwright 0-token vẽ ảnh AI bằng Gemini Web
    script_gemini = Path(__file__).resolve().parent / "tu_dong_ve_gemini.mjs"
    if script_gemini.exists():
        chay_lenh(["node", str(script_gemini)], bo_qua_loi=True)

    # 4. Chạy đọc giọng VieNeu-TTS nếu máy đã cài môi trường Python phù hợp
    doc_giong = ROOT / "tools" / "doc_giong.py"
    if doc_giong.exists():
        try:
            import importlib.util
            if importlib.util.find_spec("vieneu") is not None:
                env = os.environ.copy()
                env.setdefault("HAN_PHUT", "120")
                ghi_log("Phát hiện có VieNeu-TTS, bắt đầu đọc giọng còn thiếu...")
                subprocess.run([sys.executable, str(doc_giong)], cwd=str(ROOT), env=env)
                kiem_giong = ROOT / "tools" / "kiem_giong.py"
                if kiem_giong.exists():
                    subprocess.run([sys.executable, str(kiem_giong)], cwd=str(ROOT), env=env)
            else:
                ghi_log("Máy chưa cài thư viện 'vieneu' — giữ nguyên việc đọc giọng trên GitHub Actions.")
        except Exception as e:
            ghi_log(f"Bỏ qua bước đọc giọng: {e}")

    # 5. Tự động commit & push nếu có ảnh hoặc giọng mới
    if (ROOT / ".git").exists() and kiem_tra_co_thay_doi():
        chay_lenh(["git", "config", "user.name", GIT_AUTHOR_NAME])
        chay_lenh(["git", "config", "user.email", GIT_AUTHOR_EMAIL])
        chay_lenh(["git", "add", "-A"])
        chay_lenh(
            [
                "git",
                "commit",
                "-m",
                f"Tự động cập nhật ảnh và giọng đọc ({datetime.now().strftime('%d/%m %H:%M')})",
            ],
            bo_qua_loi=True,
        )
        chay_lenh(["git", "push", "origin", "main"], bo_qua_loi=True)
    else:
        ghi_log("Không có tệp mới nào cần đẩy lên GitHub.")

    ghi_log("=== KẾT THÚC CHU TRÌNH ===")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
