#!/usr/bin/env python3
# -*- coding: utf-8 -*-
r"""
Bảng điều khiển giao diện tiếng Việt cho Xưởng Tự Động 0-Token (tương thích Python 3.10–3.14).
Không dùng pip/Pillow để tránh lỗi trên Python 3.14; toàn bộ xử lý ảnh do Playwright + Node.js đảm nhận.
"""

import os
import shutil
import subprocess
import sys
import threading
import tkinter as tk
from pathlib import Path
from tkinter import messagebox, scrolledtext

REPO_URL = "https://github.com/Ngocanhno1/Ngocanhno1.github.io.git"
THU_MUC_GOI_Y = Path(r"D:\OneDrive\BTGTW\2026\Game Lucie Lucas")
DIR = Path(__file__).resolve().parent
PROFILE_BASE = Path(os.environ.get("GEMINI_PROFILE_DIR", r"C:\GeminiAutoProfile"))


def xac_dinh_thu_muc_kho() -> Path:
    if (DIR.parent / "AGENTS.md").exists() and (DIR.parent / ".git").exists():
        return DIR.parent
    if (THU_MUC_GOI_Y / "AGENTS.md").exists() and (THU_MUC_GOI_Y / ".git").exists():
        return THU_MUC_GOI_Y
    return THU_MUC_GOI_Y / "Ngocanhno1.github.io"


def tim_chrome() -> str | None:
    candidates = [
        Path(os.environ.get("ProgramFiles", r"C:\Program Files")) / "Google/Chrome/Application/chrome.exe",
        Path(os.environ.get("ProgramFiles(x86)", r"C:\Program Files (x86)")) / "Google/Chrome/Application/chrome.exe",
        Path(os.environ.get("LocalAppData", "")) / "Google/Chrome/Application/chrome.exe",
    ]
    for p in candidates:
        if p.exists():
            return str(p)
    return shutil.which("chrome") or shutil.which("chrome.exe")


class App:
    def __init__(self, root: tk.Tk) -> None:
        self.root = root
        self.repo_dir = xac_dinh_thu_muc_kho()
        root.title("Xưởng Tự Động 0-Token — Ngocanhno1.github.io")
        root.geometry("760x540")

        tk.Label(
            root,
            text="Xưởng Tự Động Vẽ Ảnh Gemini Pro & Đồng Bộ GitHub",
            font=("Segoe UI", 13, "bold"),
        ).pack(pady=(12, 2))
        tk.Label(
            root,
            text=f"Thư mục kho làm việc: {self.repo_dir}",
            fg="#2563eb",
            font=("Segoe UI", 9, "bold"),
        ).pack(pady=(0, 10))

        frame_btn = tk.Frame(root)
        frame_btn.pack(pady=4)

        tk.Button(
            frame_btn,
            text="1. Tải kho & Cài đặt (1 lần)",
            width=26,
            bg="#2563eb",
            fg="white",
            font=("Segoe UI", 10, "bold"),
            command=lambda: self.chay_nen(self.cai_dat),
        ).grid(row=0, column=0, padx=6, pady=4)

        tk.Button(
            frame_btn,
            text="3. Chạy vẽ & đẩy lên GitHub ngay",
            width=28,
            bg="#059669",
            fg="white",
            font=("Segoe UI", 10, "bold"),
            command=lambda: self.chay_nen(self.chay_ngay),
        ).grid(row=0, column=1, padx=6, pady=4)

        tk.Button(
            frame_btn,
            text="4. Tắt lịch tự chạy ngầm",
            width=26,
            bg="#dc2626",
            fg="white",
            font=("Segoe UI", 9, "bold"),
            command=lambda: self.chay_nen(self.tat_lich),
        ).grid(row=1, column=0, padx=6, pady=4)

        tk.Button(
            frame_btn,
            text="5. Tối ưu giao diện TV to (4-5 cột)",
            width=28,
            bg="#7c3aed",
            fg="white",
            font=("Segoe UI", 9, "bold"),
            command=lambda: self.chay_nen(self.toi_uu_tv),
        ).grid(row=1, column=1, padx=6, pady=4)

        frame_acc = tk.Frame(root)
        frame_acc.pack(pady=8)
        tk.Label(frame_acc, text="2. Đăng nhập Chrome Gemini Pro:", font=("Segoe UI", 10)).pack(side=tk.LEFT, padx=6)
        for i in range(1, 6):
            tk.Button(
                frame_acc,
                text=f"Acc {i}",
                width=6,
                command=lambda n=i: self.dang_nhap_acc(n),
            ).pack(side=tk.LEFT, padx=3)

        self.log_box = scrolledtext.ScrolledText(root, height=16, font=("Consolas", 9))
        self.log_box.pack(fill=tk.BOTH, expand=True, padx=12, pady=10)
        self.ghi("Sẵn sàng! Anh có thể bấm nút 5 để tối ưu giao diện TV to ngay, hoặc nút 1 & 3 để vẽ ảnh.")

    def ghi(self, text: str) -> None:
        self.root.after(0, lambda: (self.log_box.insert(tk.END, text + "\n"), self.log_box.see(tk.END)))

    def chay_nen(self, fn) -> None:
        threading.Thread(target=fn, daemon=True).start()

    def chay_lenh(self, cmd: list[str], cwd: Path) -> int:
        self.ghi(f"> {' '.join(cmd)}")
        proc = subprocess.Popen(
            cmd,
            cwd=str(cwd),
            stdout=subprocess.PIPE,
            stderr=subprocess.STDOUT,
            text=True,
            encoding="utf-8",
            errors="replace",
        )
        assert proc.stdout is not None
        for line in proc.stdout:
            self.ghi(line.rstrip())
        return proc.wait()

    def thu_muc_xuong_chinh(self) -> Path:
        return self.repo_dir / "xuong-tu-dong"

    def cai_dat(self) -> None:
        self.ghi("=== BẮT ĐẦU TẢI KHO & CÀI ĐẶT ===")
        if not shutil.which("git"):
            self.ghi("[LỖI] Máy chưa cài Git! Tải tại: https://git-scm.com/download/win")
            return

        if not (self.repo_dir / ".git").exists():
            self.ghi(f"Chưa thấy kho tại {self.repo_dir}, đang tự tải từ GitHub...")
            self.repo_dir.parent.mkdir(parents=True, exist_ok=True)
            rc = self.chay_lenh(["git", "clone", REPO_URL, str(self.repo_dir)], cwd=self.repo_dir.parent)
            if rc != 0:
                self.ghi("[LỖI] Không tải được kho.")
                return

        xuong_dich = self.thu_muc_xuong_chinh()
        if DIR.resolve() != xuong_dich.resolve():
            xuong_dich.mkdir(parents=True, exist_ok=True)
            for item in DIR.iterdir():
                if item.name in ("node_modules", "_tam_anh"):
                    continue
                dest = xuong_dich / item.name
                if item.is_file():
                    shutil.copy2(item, dest)
            self.ghi(f"Đã chép bộ công cụ vào {xuong_dich}")

        npm_bin = shutil.which("npm.cmd") or shutil.which("npm")
        npx_bin = shutil.which("npx.cmd") or shutil.which("npx")
        if npm_bin and npx_bin:
            if not (xuong_dich / "package.json").exists():
                self.chay_lenh([npm_bin, "init", "-y"], cwd=xuong_dich)
            self.chay_lenh([npm_bin, "install", "playwright"], cwd=xuong_dich)
            self.chay_lenh([npx_bin, "playwright", "install", "chromium"], cwd=xuong_dich)
        else:
            self.ghi("[LỖI] Chưa cài Node.js! Tải tại: https://nodejs.org/")
            return

        self.chay_lenh(["git", "config", "user.name", "Nguyễn Hoàng Ngọc Anh"], cwd=self.repo_dir)
        self.chay_lenh(["git", "config", "user.email", "ngocanhbtg88@gmail.com"], cwd=self.repo_dir)

        if os.name == "nt":
            py_exe = sys.executable.replace("python.exe", "pythonw.exe")
            if not Path(py_exe).exists():
                py_exe = sys.executable
            script_path = xuong_dich / "chay_chu_trinh.py"
            self.chay_lenh([
                "schtasks", "/Create", "/TN", "NgocAnh_XuongTuDong_24x7",
                "/TR", f'"{py_exe}" "{script_path}"',
                "/SC", "MINUTE", "/MO", "30", "/F",
            ], cwd=xuong_dich)

        self.ghi("=== CÀI ĐẶT THÀNH CÔNG! ===")

    def dang_nhap_acc(self, so: int) -> None:
        profile = PROFILE_BASE / f"acc{so}"
        profile.mkdir(parents=True, exist_ok=True)
        for lock_name in ("SingletonLock", "SingletonCookie"):
            (profile / lock_name).unlink(missing_ok=True)
        chrome = tim_chrome()
        if not chrome:
            messagebox.showerror("Không thấy Chrome", "Không tìm thấy Chrome trên máy. Vui lòng cài Google Chrome.")
            return
        self.ghi(f"Đang mở Chrome cho tài khoản acc{so}...")
        subprocess.Popen([chrome, f"--user-data-dir={profile}", "--no-first-run", "https://gemini.google.com/app"])

    def chay_ngay(self) -> None:
        xuong_dich = self.thu_muc_xuong_chinh()
        script = xuong_dich / "chay_chu_trinh.py"
        if not script.exists():
            self.ghi("Chưa thấy bộ công cụ trong kho. Anh bấm nút [1. Tải kho & Cài đặt (1 lần)] trước nhé.")
            return
        self.ghi("=== CHẠY VẼ ẢNH & ĐỒNG BỘ GITHUB ===")
        self.chay_lenh([sys.executable, str(script)], cwd=self.repo_dir)
        self.ghi("=== HOÀN TẤT LƯỢT CHẠY ===")

    def tat_lich(self) -> None:
        if os.name == "nt":
            self.chay_lenh(["schtasks", "/Delete", "/TN", "NgocAnh_XuongTuDong_24x7", "/F"], cwd=DIR)
            self.ghi("Đã tắt lịch tự chạy ngầm trên máy này.")

    def toi_uu_tv(self) -> None:
        xuong_dich = self.thu_muc_xuong_chinh()
        script = xuong_dich / "toi_uu_tv.py"
        if not script.exists():
            script = DIR / "toi_uu_tv.py"
        self.ghi("=== TỐI ƯU HIỂN THỊ TV LỚN & ĐẨY LÊN MAIN ===")
        self.chay_lenh([sys.executable, str(script)], cwd=self.repo_dir)
        self.ghi("=== HOÀN TẤT TỐI ƯU TV! Sau ~1 phút trang ngocanhno1.github.io sẽ cập nhật. ===")


if __name__ == "__main__":
    root = tk.Tk()
    App(root)
    root.mainloop()
