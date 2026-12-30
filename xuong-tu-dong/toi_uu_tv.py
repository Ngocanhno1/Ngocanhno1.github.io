#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
Chèn an toàn lớp tối ưu hiển thị TV lớn (tv-toi-uu.css + tv-dpad.js) vào index.html của kho
mà không làm ảnh hưởng đến mảng GAMES, CUPS hay dữ liệu hiện có.
"""

import shutil
import subprocess
from pathlib import Path

DIR = Path(__file__).resolve().parent
ROOT = DIR.parent


def main() -> int:
    index_file = ROOT / "index.html"
    if not index_file.exists():
        print(f"Không tìm thấy {index_file}")
        return 1

    chung_dir = ROOT / "games" / "anh-chung"
    chung_dir.mkdir(parents=True, exist_ok=True)
    shutil.copy2(DIR / "tv-toi-uu.css", chung_dir / "tv-toi-uu.css")
    shutil.copy2(DIR / "tv-dpad.js", chung_dir / "tv-dpad.js")

    html = index_file.read_text(encoding="utf-8")
    thay_doi = False

    css_tag = '<link rel="stylesheet" href="games/anh-chung/tv-toi-uu.css">'
    js_tag = '<script src="games/anh-chung/tv-dpad.js" defer></script>'

    if "tv-toi-uu.css" not in html and "</head>" in html:
        html = html.replace("</head>", f"  {css_tag}\n</head>", 1)
        thay_doi = True

    if "tv-dpad.js" not in html and "</body>" in html:
        html = html.replace("</body>", f"  {js_tag}\n</body>", 1)
        thay_doi = True

    if thay_doi:
        index_file.write_text(html, encoding="utf-8")
        print("Đã cập nhật tối ưu hiển thị TV lớn vào index.html!")
    else:
        print("index.html đã được tối ưu sẵn.")

    if (ROOT / ".git").exists():
        subprocess.run(["git", "config", "user.name", "Nguyễn Hoàng Ngọc Anh"], cwd=str(ROOT))
        subprocess.run(["git", "config", "user.email", "ngocanhbtg88@gmail.com"], cwd=str(ROOT))
        subprocess.run(["git", "add", "index.html", "games/anh-chung/tv-toi-uu.css", "games/anh-chung/tv-dpad.js"], cwd=str(ROOT))
        subprocess.run(["git", "commit", "-m", "Tối ưu hiển thị nhiều game và điều khiển mượt trên màn hình TV lớn"], cwd=str(ROOT))
        subprocess.run(["git", "push", "origin", "main"], cwd=str(ROOT))

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
