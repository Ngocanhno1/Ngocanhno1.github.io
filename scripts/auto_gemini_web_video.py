# -*- coding: utf-8 -*-
"""Auto Gemini Pro Web Video Generator V3 (100% Gemini-Only — Xong clip nào đẩy thẳng lên game clip đó).
- CHỈ DÙNG GEMINI PRO WEB (tuyệt đối không dùng SVD-XT, không dùng FFmpeg zoom giả).
- Tự động xoay vòng qua TẤT CẢ các tài khoản Gemini đã đăng nhập trong C:\GeminiAutoVideo\Profiles\ (acc1..accN).
- Tự chọn công cụ Tạo Video trên Gemini Web (nếu có), đính kèm ảnh gốc (.webp -> .png), gửi prompt Pixar 3D chuẩn tạo hình Lucie/Lucas.
- Xong 1 clip nào -> tải ngay về -> nén chuẩn TV tắt tiếng gốc (640px, 24fps, -an, +faststart) -> đặt thẳng vào
  games/<proj>/video/<stem>.mp4 -> cập nhật veo-done.json -> git push THẲNG LÊN GAME NGAY LẬP TỨC (BATCH_PUSH=1).
- Tự nâng cấp (Self-Update): tự git pull & khởi động lại nếu có bản vá mới trên GitHub.
"""
import hashlib
import json
import os
import re
import shutil
import subprocess
import sys
import time
from datetime import datetime
from pathlib import Path

try:
    sys.stdout.reconfigure(encoding="utf-8", errors="replace")
    sys.stderr.reconfigure(encoding="utf-8", errors="replace")
except Exception:
    pass

from playwright.sync_api import sync_playwright

REPO_DIR = Path(__file__).resolve().parent.parent
BASE_WORK = Path(os.environ.get("GEMINI_WORK_DIR", r"C:\GeminiAutoVideo"))
PROFILES_ROOT = BASE_WORK / "Profiles"
RAW_DIR = BASE_WORK / "Raw"
LOGS_DIR = BASE_WORK / "Logs"
LOCK_FILE = BASE_WORK / "running.lock"

# Mặc định = 1: xong clip nào đẩy thẳng lên game clip đó ngay lập tức!
BATCH_PUSH = int(os.environ.get("GEMINI_BATCH_PUSH", "1"))
VIDEO_TIMEOUT_SEC = int(os.environ.get("GEMINI_VIDEO_TIMEOUT", "260"))
AUTO_PUSH_GIT = os.environ.get("GEMINI_AUTO_PUSH", "1") == "1"

IMAGE_EXTS = {".webp", ".png", ".jpg", ".jpeg"}
SKIP_NAME_RE = re.compile(r"^(lucie|lucas|icon-|xu-ciecas)", re.I)

PROMPT_STORY = (
    "Tạo một video hoạt hình 3D phong cách Pixar pastel ấm áp dựa chính xác theo bức ảnh này. "
    "Giữ nguyên 100% ngoại hình nhân vật, trang phục và bối cảnh trong ảnh "
    "(chị Lucie giữ nguyên kính tròn màu hồng và kẹp tóc vàng, em Lucas không đeo kính). "
    "Thêm chuyển động tự nhiên nhẹ nhàng: chớp mắt, mỉm cười ấm áp, cử động tay và đầu mềm mại, "
    "gió nhẹ lay tóc và cây lá, ánh sáng lung linh dịu mắt, camera chuyển động điện ảnh thật mượt. "
    "Tuyệt đối không chèn chữ, không phụ đề, không watermark."
)

PROMPT_SKILL = (
    "Tạo một video hoạt hình 3D Pixar tươi sáng dựa chính xác theo bức ảnh kỹ năng sống này. "
    "Giữ nguyên 100% khuôn mặt, trang phục và bối cảnh trong ảnh (Lucie đeo kính hồng, Lucas không đeo kính). "
    "Thêm chuyển động biểu cảm tự nhiên, chớp mắt, mỉm cười vui vẻ, camera mượt mà, không chữ, không bong bóng thoại, không watermark."
)

QUOTA_PATTERNS = [
    "giới hạn của bạn được đặt lại",
    "đạt đến giới hạn",
    "không thể tạo thêm video",
    "video generation limit",
    "can't generate more videos",
    "daily limit",
    "try again later",
]


def log(msg: str):
    ts = datetime.now().strftime("%H:%M:%S")
    line = f"[{ts}] {msg}"
    print(line, flush=True)
    try:
        LOGS_DIR.mkdir(parents=True, exist_ok=True)
        lf = LOGS_DIR / f"run_{datetime.now().strftime('%Y%m%d')}.log"
        with lf.open("a", encoding="utf-8") as f:
            f.write(line + "\n")
    except Exception:
        pass


def find_ffmpeg() -> str:
    ff = shutil.which("ffmpeg")
    if ff:
        return ff
    candidates = [
        Path(os.environ.get("LOCALAPPDATA", "")) / "Microsoft" / "WinGet" / "Links" / "ffmpeg.exe",
        Path(r"C:\ffmpeg\bin\ffmpeg.exe"),
        Path(r"C:\Program Files\ffmpeg\bin\ffmpeg.exe"),
    ]
    for c in candidates:
        if c.is_file():
            return str(c)
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:
        pass
    raise RuntimeError("Không tìm thấy ffmpeg.exe! Cài bằng: winget install Gyan.FFmpeg")


def pid_alive(pid: int) -> bool:
    if pid <= 0:
        return False
    try:
        out = subprocess.check_output(["tasklist", "/FI", f"PID eq {pid}"], text=True, errors="ignore")
        return str(pid) in out
    except Exception:
        return False


def acquire_single_instance_lock() -> bool:
    BASE_WORK.mkdir(parents=True, exist_ok=True)
    if LOCK_FILE.exists():
        try:
            old_pid = int(LOCK_FILE.read_text(encoding="utf-8").strip())
            if old_pid != os.getpid() and pid_alive(old_pid):
                log(f"ℹ️ Đang có phiên Auto Video khác chạy (PID {old_pid}). Thoát êm để không đụng Chrome.")
                return False
        except Exception:
            pass
    LOCK_FILE.write_text(str(os.getpid()), encoding="utf-8")
    return True


def release_lock():
    try:
        if LOCK_FILE.exists() and LOCK_FILE.read_text(encoding="utf-8").strip() == str(os.getpid()):
            LOCK_FILE.unlink()
    except Exception:
        pass


def file_sha256(p: Path) -> str:
    return hashlib.sha256(p.read_bytes()).hexdigest() if p.exists() else ""


def self_update_and_reexec() -> None:
    me = Path(__file__).resolve()
    before = file_sha256(me)
    try:
        subprocess.run(["git", "-C", str(REPO_DIR), "pull", "--rebase", "--autostash", "origin", "main"], check=False)
    except Exception as e:
        log(f"[AutoUpdate] Bỏ qua git pull: {e}")
        return
    after = file_sha256(me)
    if before and after and before != after:
        log("🔄 Phát hiện bản nâng cấp mới trên GitHub -> Tự khởi động lại bằng phiên bản mới nhất!")
        release_lock()
        os.execv(sys.executable, [sys.executable, str(me)] + sys.argv[1:])


def natural_key(text: str):
    return [int(x) if x.isdigit() else x.lower() for x in re.split(r"(\d+)", str(text))]


def discover_accounts() -> list:
    env_acc = os.environ.get("GEMINI_ACCOUNTS", "").strip()
    if env_acc:
        return [x.strip() for x in env_acc.split(",") if x.strip()]
    PROFILES_ROOT.mkdir(parents=True, exist_ok=True)
    found = sorted([p.name for p in PROFILES_ROOT.iterdir() if p.is_dir()], key=natural_key)
    return found if found else ["acc1", "acc2", "acc3", "acc4", "acc5"]


def load_veo_done(vid_dir: Path) -> set:
    f = vid_dir / "veo-done.json"
    if not f.exists():
        return set()
    try:
        arr = json.loads(f.read_text(encoding="utf-8"))
        return {str(x).lower() for x in arr} if isinstance(arr, list) else set()
    except Exception:
        return set()


def save_manifests(vid_dir: Path, done_set: set):
    vid_dir.mkdir(parents=True, exist_ok=True)
    (vid_dir / "veo-done.json").write_text(
        json.dumps(sorted(done_set), ensure_ascii=False, indent=2), encoding="utf-8"
    )
    vids = sorted(p.stem for p in vid_dir.glob("*.mp4") if p.stat().st_size > 15000)
    (vid_dir / "danh-sach-video.json").write_text(
        json.dumps(vids, ensure_ascii=False), encoding="utf-8"
    )


def build_queue():
    targets = [
        ("sach-truyen", REPO_DIR / "games" / "sach-truyen"),
        ("ky-nang", REPO_DIR / "games" / "ky-nang"),
    ]
    queue = []
    done_map = {}
    for proj, base in targets:
        anh_dir = base / "anh"
        vid_dir = base / "video"
        done = load_veo_done(vid_dir)
        done_map[proj] = (vid_dir, done)
        if not anh_dir.is_dir():
            continue
        imgs = sorted(
            (p for p in anh_dir.iterdir() if p.is_file() and p.suffix.lower() in IMAGE_EXTS and not SKIP_NAME_RE.match(p.name)),
            key=lambda p: natural_key(p.stem),
        )
        for img in imgs:
            stem = img.stem.lower()
            if stem not in done:
                queue.append((proj, stem, img))
    return queue, done_map


def compress_for_tv(ffmpeg_bin: str, raw_mp4: Path, dst_mp4: Path) -> int:
    """Chuyển video gốc từ Gemini về đúng chuẩn TV LG webOS & iPhone (tắt tiếng gốc để giọng Hoài My đọc rõ)."""
    dst_mp4.parent.mkdir(parents=True, exist_ok=True)
    tmp = dst_mp4.with_suffix(".tmp.mp4")
    subprocess.run([
        ffmpeg_bin, "-y", "-loglevel", "error",
        "-i", str(raw_mp4),
        "-vf", "scale=640:-2:flags=lanczos,fps=24",
        "-c:v", "libx264", "-profile:v", "main", "-level", "3.1",
        "-pix_fmt", "yuv420p", "-preset", "medium", "-crf", "28",
        "-an", "-movflags", "+faststart",
        str(tmp),
    ], check=True)
    if tmp.exists() and tmp.stat().st_size > 15000:
        tmp.replace(dst_mp4)
        return dst_mp4.stat().st_size // 1024
    if tmp.exists():
        tmp.unlink()
    raise RuntimeError("File MP4 sau nén quá nhỏ hoặc lỗi.")


def git_sync_push(msg: str):
    if not AUTO_PUSH_GIT:
        return
    try:
        subprocess.run(["git", "-C", str(REPO_DIR), "add", "games/sach-truyen/video", "games/ky-nang/video"], check=True)
        diff = subprocess.run(["git", "-C", str(REPO_DIR), "diff", "--cached", "--quiet"])
        if diff.returncode != 0:
            subprocess.run(["git", "-C", str(REPO_DIR), "commit", "-m", msg], check=True)
            subprocess.run(["git", "-C", str(REPO_DIR), "pull", "--rebase", "--autostash", "origin", "main"], check=True)
            subprocess.run(["git", "-C", str(REPO_DIR), "push", "origin", "main"], check=True)
            log(f"🚀 ĐÃ UP THẲNG LÊN GAME: {msg}")
    except Exception as e:
        log(f"⚠️ Lỗi git push (kiểm tra đăng nhập GitHub trên máy): {e}")


def convert_img_to_png(ffmpeg_bin: str, img_path: Path) -> Path:
    RAW_DIR.mkdir(parents=True, exist_ok=True)
    out_png = RAW_DIR / f"_upload_{img_path.stem}.png"
    subprocess.run([ffmpeg_bin, "-y", "-loglevel", "error", "-i", str(img_path), "-frames:v", "1", str(out_png)], check=True)
    return out_png


def try_select_video_tool(page):
    """Nếu giao diện Gemini Web có nút chọn công cụ Tạo Video (Tools -> Video), tự bấm kích hoạt."""
    try:
        for sel in [
            "button:has-text('Video')",
            "button:has-text('Tạo video')",
            "button[aria-label*='Video']",
            "button[aria-label*='Tạo video']",
        ]:
            loc = page.locator(sel)
            if loc.count() > 0 and loc.first.is_visible():
                loc.first.click()
                time.sleep(0.8)
                return
    except Exception:
        pass


def generate_one_clip_on_page(page, ffmpeg_bin: str, proj: str, stem: str, img_path: Path, raw_mp4: Path) -> str:
    page.goto("https://gemini.google.com/app", wait_until="domcontentloaded", timeout=60000)
    time.sleep(3.5)

    if "accounts.google.com" in page.url or "signin" in page.url.lower():
        log("  ⚠️ Profile này chưa đăng nhập Google! Chuyển sang profile kế tiếp.")
        return "QUOTA"

    prev_videos = page.locator("video").count()

    # 1. Kích hoạt công cụ Video nếu có trên thanh công cụ
    try_select_video_tool(page)

    # 2. Tải ảnh gốc lên khung chat Gemini
    upload_file = convert_img_to_png(ffmpeg_bin, img_path)
    try:
        file_inputs = page.locator("input[type='file']")
        if file_inputs.count() == 0:
            for sel in [
                "button[aria-label*='Upload']",
                "button[aria-label*='Tải']",
                "button[aria-label*='Thêm']",
                "button[aria-label*='Add']",
                "button.upload-card-button",
            ]:
                loc = page.locator(sel)
                if loc.count() > 0:
                    loc.first.click()
                    time.sleep(1.2)
                    break
        if page.locator("input[type='file']").count() > 0:
            page.locator("input[type='file']").first.set_input_files(str(upload_file))
            time.sleep(3.5)
    except Exception as e:
        log(f"  ℹ️ Không đính kèm được ảnh ({e}), gửi prompt trực tiếp.")
    finally:
        if upload_file.exists() and upload_file.name.startswith("_upload_"):
            try:
                upload_file.unlink()
            except Exception:
                pass

    # 3. Nhập prompt và gửi
    prompt = PROMPT_STORY if proj == "sach-truyen" else PROMPT_SKILL
    editor = page.locator("div.ql-editor[contenteditable='true'], rich-textarea div[contenteditable='true']").first
    editor.wait_for(state="visible", timeout=25000)
    editor.click()
    time.sleep(0.4)
    page.keyboard.insert_text(prompt)
    time.sleep(1.0)

    sent = False
    for sel in ["button[aria-label*='Send']", "button[aria-label*='Gửi']", "button.send-button"]:
        btn = page.locator(sel)
        if btn.count() > 0 and btn.first.is_enabled():
            btn.first.click()
            sent = True
            break
    if not sent:
        editor.press("Enter")

    # 4. Chờ Gemini tạo xong video hoặc báo hết hạn mức
    t0 = time.monotonic()
    while time.monotonic() - t0 < VIDEO_TIMEOUT_SEC:
        time.sleep(5)
        try:
            body_txt = (page.locator("body").inner_text() or "").lower()
        except Exception:
            body_txt = ""

        for pat in QUOTA_PATTERNS:
            if pat in body_txt:
                log(f"  ⏳ Hết lượt tạo video ở tài khoản này ('{pat}') -> Chuyển sang tài khoản kế tiếp!")
                return "QUOTA"

        vids = page.locator("video")
        if vids.count() > prev_videos:
            time.sleep(3)
            vid = vids.last
            src = vid.get_attribute("src")
            if not src:
                src_el = vid.locator("source").first
                if src_el.count() > 0:
                    src = src_el.get_attribute("src")
            if src and (src.startswith("http") or src.startswith("blob:")):
                try:
                    data = page.evaluate("""async (url) => {
                        const r = await fetch(url, { credentials: 'include' });
                        const b = await r.arrayBuffer();
                        return Array.from(new Uint8Array(b));
                    }""", src)
                    if data and len(data) > 50000:
                        raw_mp4.write_bytes(bytes(data))
                        return "OK"
                except Exception as e:
                    log(f"  ℹ️ Thử nút Download thay vì fetch ({e})")

            dl_btn = page.locator("button[aria-label*='Download'], button[aria-label*='Tải xuống']").last
            if dl_btn.count() > 0:
                try:
                    with page.expect_download(timeout=35000) as dl_info:
                        dl_btn.click()
                    dl_info.value.save_as(str(raw_mp4))
                    if raw_mp4.exists() and raw_mp4.stat().st_size > 50000:
                        return "OK"
                except Exception:
                    pass
    return "RETRY"


def run_all():
    if not acquire_single_instance_lock():
        return
    try:
        self_update_and_reexec()
        ffmpeg_bin = find_ffmpeg()
        accounts = discover_accounts()
        RAW_DIR.mkdir(parents=True, exist_ok=True)

        queue, done_map = build_queue()
        log(f"🎬 Auto Gemini-Only V3 (Xong 1 clip đẩy thẳng lên game ngay!) | Hàng đợi: {len(queue)} clip | Tài khoản: {accounts}")
        if not queue:
            log("🎉 100% kho truyện & kỹ năng đều đã là Video AI từ Gemini!")
            return

        q_idx = 0
        total_created = 0
        done_since_push = 0

        with sync_playwright() as p:
            for acc in accounts:
                if q_idx >= len(queue):
                    break
                prof_dir = PROFILES_ROOT / acc
                prof_dir.mkdir(parents=True, exist_ok=True)
                log(f"\n=== 👤 Đang chạy tài khoản Gemini [{acc}] ===")
                ctx = p.chromium.launch_persistent_context(
                    user_data_dir=str(prof_dir),
                    channel="chrome",
                    headless=False,
                    accept_downloads=True,
                    viewport={"width": 1280, "height": 860},
                )
                page = ctx.pages[0] if ctx.pages else ctx.new_page()
                try:
                    while q_idx < len(queue):
                        proj, stem, img_path = queue[q_idx]
                        raw_mp4 = RAW_DIR / f"{proj}_{stem}_raw.mp4"
                        log(f"  ▶ [{acc}] Gemini đang tạo clip {q_idx + 1}/{len(queue)}: {proj}/{stem} ...")
                        status = generate_one_clip_on_page(page, ffmpeg_bin, proj, stem, img_path, raw_mp4)
                        if status == "QUOTA":
                            break
                        elif status == "OK":
                            vid_dir, done_set = done_map[proj]
                            dst_mp4 = vid_dir / f"{stem}.mp4"
                            kb = compress_for_tv(ffmpeg_bin, raw_mp4, dst_mp4)
                            done_set.add(stem)
                            save_manifests(vid_dir, done_set)
                            if raw_mp4.exists():
                                raw_mp4.unlink()
                            log(f"  ✅ Đã lưu thẳng vào game: games/{proj}/video/{stem}.mp4 ({kb} KB)")
                            q_idx += 1
                            total_created += 1
                            done_since_push += 1
                            if done_since_push >= BATCH_PUSH:
                                git_sync_push(f"Gemini Video AI: {proj}/{stem}.mp4")
                                done_since_push = 0
                                self_update_and_reexec()
                        else:
                            log(f"  ⚠️ Quá thời gian chờ cho {proj}/{stem}, chuyển sang clip kế tiếp.")
                            q_idx += 1
                finally:
                    ctx.close()

        if done_since_push > 0:
            git_sync_push(f"Gemini Video AI: +{done_since_push} clip cuoi phien")
        log(f"🏁 Kết thúc phiên: Đã tạo bằng Gemini & đẩy thẳng lên game {total_created} clip mới (còn lại {max(0, len(queue) - q_idx)} clip cho ca sau).")
    finally:
        release_lock()


if __name__ == "__main__":
    run_all()
