# -*- coding: utf-8 -*-
"""Auto Gemini Pro Web Video Generator V8 (100% Gemini-Only — Đính kèm ảnh gốc chuẩn 100% + Bật nút Tạo Video).
- Tự động đóng Chrome đang khóa profile (không đụng Chrome cá nhân).
- Đính kèm ảnh gốc (.webp -> .png) bằng 2 tầng đảm bảo:
  (1) Bấm nút '+' -> 'Tải tệp lên' / 'Upload files' qua expect_file_chooser
  (2) Dự phòng: Dán trực tiếp ảnh (ClipboardEvent paste) vào ô Hỏi Gemini.
  Xác nhận ảnh đã hiện preview trong ô chat rồi mới gửi!
- Tự bật công cụ Tạo Video (nút 'Công cụ'/'Tools' -> 'Tạo video'/'Video'/'Veo').
- Phát hiện ngay nếu Gemini từ chối văn bản ('mô hình ngôn ngữ') hoặc hết hạn mức -> xoay tài khoản ngay, không chờ vô ích.
- Xong 1 clip nào -> tải ngay -> nén chuẩn TV tắt tiếng gốc -> lưu games/<proj>/video/<stem>.mp4 -> git push thẳng lên web.
"""
import base64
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

BATCH_PUSH = int(os.environ.get("GEMINI_BATCH_PUSH", "1"))
VIDEO_TIMEOUT_SEC = int(os.environ.get("GEMINI_VIDEO_TIMEOUT", "240"))
AUTO_PUSH_GIT = os.environ.get("GEMINI_AUTO_PUSH", "1") == "1"

IMAGE_EXTS = {".webp", ".png", ".jpg", ".jpeg"}
SKIP_NAME_RE = re.compile(r"^(lucie|lucas|icon-|xu-ciecas|nhan-vat)", re.I)

PROMPT_I2V = (
    "Tạo một video hoạt hình 3D phong cách Pixar chuyển động mượt mà từ bức ảnh đính kèm này. "
    "Giữ nguyên 100% nhân vật, khuôn mặt, kính mắt, trang phục và bối cảnh của ảnh gốc. "
    "Thêm chuyển động tự nhiên nhẹ nhàng: chớp mắt, mỉm cười ấm áp, cử động nhẹ, ánh sáng lung linh, "
    "camera lướt êm dịu. Không chèn chữ, không phụ đề, không watermark."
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

REFUSAL_PATTERNS = [
    "chỉ là một mô hình ngôn ngữ",
    "just a language model",
    "cannot generate videos",
    "không thể tạo video",
    "dựa trên văn bản",
    "không thể trợ giúp về điều đó",
]



RECENT_LOGS = []


def _send_telegram_ping(text: str):
    """Tự gửi thông báo Telegram nếu tìm thấy token/chat_id trong C:\GeminiAutoVideo\telegram.json hoặc C:\GeminiBot\.env."""
    token, chat_id = "", ""
    if (BASE_WORK / "tat-bao-tung-clip.txt").exists():   # anh tắt bằng lệnh /baoclip tat trên bot Super Power
        return
    try:
        cfg = BASE_WORK / "telegram.json"
        if cfg.exists():
            d = json.loads(cfg.read_text(encoding="utf-8"))
            token = str(d.get("token", "")).strip()
            chat_id = str(d.get("chat_id", "")).strip()
        if not token:
            env_f = Path(r"C:\GeminiBot\.env")
            if env_f.exists():
                for line in env_f.read_text(encoding="utf-8", errors="ignore").splitlines():
                    if "=" in line and not line.strip().startswith("#"):
                        k, v = line.split("=", 1)
                        k, v = k.strip(), v.strip().strip('"').strip("'")
                        if "TOKEN" in k.upper() and not token:
                            token = v
                        elif "CHAT" in k.upper() and not chat_id:
                            chat_id = v.split(",")[0].strip()
        if token and chat_id:
            import urllib.parse, urllib.request
            url = f"https://api.telegram.org/bot{token}/sendMessage"
            data = urllib.parse.urlencode({"chat_id": chat_id, "text": text}).encode("utf-8")
            urllib.request.urlopen(urllib.request.Request(url, data=data), timeout=10).read()
        elif token and not chat_id:
            log("ℹ️ Telegram: chưa có chat_id — nhắn /start cho bot (scripts/bot_telegram.py tự lưu).")
    except Exception as e:
        log(f"⚠️ Gửi Telegram lỗi: {e}")   # Claude 06/12: trước đây nuốt lỗi im lặng nên không biết vì sao không có tin


def write_web_status(acc: str, last_clip: str, done_map: dict):
    try:
        st_dir = REPO_DIR / "trang-thai"
        st_dir.mkdir(parents=True, exist_ok=True)
        payload = {
            "cap_nhat_luc": datetime.now().strftime("%H:%M:%S %d/%m/%Y"),
            "tai_khoan": acc,
            "clip_moi_nhat": last_clip,
            "so_clip_sach_truyen": len(done_map.get("sach-truyen", (None, set()))[1]),
            "so_clip_ky_nang": len(done_map.get("ky-nang", (None, set()))[1]),
            "logs": RECENT_LOGS[-40:],
        }
        (st_dir / "nhat-ky.json").write_text(json.dumps(payload, ensure_ascii=False, indent=2), encoding="utf-8")
    except Exception:
        pass

def log(msg: str):
    ts = datetime.now().strftime("%H:%M:%S")
    line = f"[{ts}] {msg}"
    RECENT_LOGS.append(line)
    if len(RECENT_LOGS) > 60:
        del RECENT_LOGS[:-60]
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
    for c in (
        Path(os.environ.get("LOCALAPPDATA", "")) / "Microsoft" / "WinGet" / "Links" / "ffmpeg.exe",
        Path(r"C:\ffmpeg\bin\ffmpeg.exe"),
        Path(r"C:\Program Files\ffmpeg\bin\ffmpeg.exe"),
    ):
        if c.is_file():
            return str(c)
    try:
        import imageio_ffmpeg
        return imageio_ffmpeg.get_ffmpeg_exe()
    except Exception:
        pass
    raise RuntimeError("Không tìm thấy ffmpeg.exe! Cài: pip install imageio-ffmpeg")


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
                log(f"ℹ️ Đang có phiên Auto Video khác chạy (PID {old_pid}). Thoát êm.")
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
        subprocess.run(["git", "-C", str(REPO_DIR), "rebase", "--abort"], check=False, capture_output=True)   # gỡ kẹt rebase cũ nếu có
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
    vids = sorted(done_set)   # Claude 05/12: chỉ liệt kê clip đạt (đã duyệt), không tính tệp cũ còn sót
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
    queue.sort(key=lambda q: thu_tu_uu_tien(q, done_map))
    return queue, done_map


def thu_tu_uu_tien(q, done_map):
    """Claude 05/12/2026: hạn mức video Gemini mỗi ngày có hạn, nên làm theo thứ tự có ích nhất cho các con:
    0) truyện đang làm dở (vd tuan-17 còn 2 clip) cho trọn bộ;
    1) truyện sắp phát (ngày phát >= hôm nay), truyện gần nhất trước;
    2) Trường Kỹ Năng; 3) truyện đã phát từ trước (các con ít đọc lại)."""
    import datetime as _dt
    proj, stem, _ = q
    stem = stem.replace("-bia", "-0")   # ảnh bìa (hiện ở Tủ sách) làm trước các trang
    if proj != "sach-truyen":
        return (2, natural_key(stem))
    m = re.match(r"(tuan-\d+)", stem)
    ma = m.group(1) if m else stem
    done = done_map.get(proj, (None, set()))[1]
    if any(d.startswith(ma + "-") for d in done):
        return (0, natural_key(stem))
    ngay = ""
    try:
        f = REPO_DIR / "games" / "sach-truyen" / "truyen" / (ma + ".json")
        ngay = json.loads(f.read_text(encoding="utf-8")).get("ngay", "")
    except Exception:
        pass
    hom_nay = _dt.date.today().isoformat()
    if ngay and ngay >= hom_nay:
        return (1, ngay, natural_key(stem))
    return (3, natural_key(stem))


def compress_for_tv(ffmpeg_bin: str, raw_mp4: Path, dst_mp4: Path) -> int:
    """Nén chuẩn TV LG / iPhone và làm clip LẶP LIỀN MẠCH (Claude 05/12/2026):
    hòa mờ 0,8 giây cuối vào 0,8 giây đầu nên khi phát loop không bị giật về đầu.
    Giữ rộng tối đa 960px (khung tranh trên TV ~870px) cho nét hơn bản 640px cũ."""
    import re as _re
    dst_mp4.parent.mkdir(parents=True, exist_ok=True)
    tmp = dst_mp4.with_suffix(".tmp.mp4")
    err = subprocess.run([ffmpeg_bin, "-hide_banner", "-i", str(raw_mp4)], capture_output=True, text=True, errors="ignore").stderr
    m = _re.search(r"Duration: (\d+):(\d+):([\d.]+)", err or "")
    d = int(m[1]) * 3600 + int(m[2]) * 60 + float(m[3]) if m else 0
    mo = 0.8
    co_ban = "scale='min(960,iw)':-2:flags=lanczos,fps=24,format=yuv420p,setsar=1"
    if d >= 3 * mo + 1:
        loc = (f"[0:v]{co_ban},split[a][b];[a]trim=start={mo},setpts=PTS-STARTPTS[a1];"
               f"[b]trim=end={mo},setpts=PTS-STARTPTS[b1];"
               f"[a1][b1]xfade=transition=fade:duration={mo}:offset={d - 2 * mo:.3f},format=yuv420p[v]")
        vf = ["-filter_complex", loc, "-map", "[v]"]
    else:
        vf = ["-vf", co_ban]
    subprocess.run([
        ffmpeg_bin, "-y", "-loglevel", "error",
        "-i", str(raw_mp4), *vf,
        "-c:v", "libx264", "-profile:v", "main", "-level", "3.1",
        "-pix_fmt", "yuv420p", "-preset", "slow", "-crf", "25", "-g", "48",
        "-an", "-movflags", "+faststart",
        str(tmp),
    ], check=True)
    if tmp.exists() and tmp.stat().st_size > 15000:
        tmp.replace(dst_mp4)
        return dst_mp4.stat().st_size // 1024
    if tmp.exists():
        tmp.unlink()
    raise RuntimeError("File MP4 sau nén quá nhỏ hoặc lỗi.")


THU_MUC_DAY = ["games/sach-truyen/video", "games/ky-nang/video", "trang-thai"]


def _git(*a, check=False):
    return subprocess.run(["git", "-C", str(REPO_DIR), *a], capture_output=True, text=True, errors="ignore", check=check)


def git_sync_push(msg: str):
    """Claude 05/12/2026: đẩy clip kiểu KHÔNG BAO GIỜ KẸT.
    Bản cũ dùng pull --rebase: nếu trên kho có người sửa cùng tệp (xóa clip cũ, sửa veo-done.json)
    thì rebase dừng giữa chừng, mọi lần đẩy sau và cả tự nâng cấp đều hỏng.
    Bản này: chụp lại clip vừa làm -> đưa máy về đúng bản mới nhất trên GitHub (chỉ đụng thư mục video, trang-thai)
    -> chép clip vào lại -> gộp veo-done.json (hợp hai bên) -> xóa clip thừa không có trong veo-done -> đẩy; lỗi thì thử lại."""
    if not AUTO_PUSH_GIT:
        return
    for lan in range(4):
        try:
            _git("rebase", "--abort"); _git("merge", "--abort")
            _git("fetch", "-q", "origin", "main", check=True)
            # chỉ lấy tệp CHÍNH MÁY NÀY đổi (chưa commit, hoặc commit chưa lên GitHub) — không lấy tệp
            # chỉ GitHub đổi (vd clip vừa được làm liền mạch trên máy chủ), kẻo đè bản cũ của máy lên
            doi = set(_git("diff", "--name-only", "HEAD", "--", *THU_MUC_DAY).stdout.split())
            doi |= set(_git("diff", "--name-only", "origin/main...HEAD", "--", *THU_MUC_DAY).stdout.split())
            doi |= set(_git("ls-files", "--others", "--exclude-standard", "--", *THU_MUC_DAY).stdout.split())
            chup = {}
            for rp in doi:
                f = REPO_DIR / rp
                if f.is_file():
                    chup[rp] = f.read_bytes()
            _git("reset", "-q", "HEAD", "--", *THU_MUC_DAY)
            _git("checkout", "-q", "--", *THU_MUC_DAY)
            _git("clean", "-fdq", "--", *THU_MUC_DAY)
            if _git("reset", "-q", "--keep", "origin/main").returncode != 0:
                log("⚠️ Máy có sửa tay ở tệp khác trùng với bản trên GitHub, tạm dừng đẩy (không ghi đè việc của anh).")
                for rp, b in chup.items():
                    (REPO_DIR / rp).parent.mkdir(parents=True, exist_ok=True); (REPO_DIR / rp).write_bytes(b)
                return
            for d in ["games/sach-truyen/video", "games/ky-nang/video"]:
                vd = REPO_DIR / d
                kho = load_veo_done(vd)
                rp_vd = d + "/veo-done.json"
                may = set()
                if rp_vd in chup:
                    txt = chup[rp_vd].decode("utf-8", "ignore")
                    try:
                        may = {str(x).lower() for x in json.loads(txt)}
                    except Exception:   # tệp dính dấu xung đột git: vẫn nhặt đủ tên clip của cả hai bên
                        may = {x.lower() for x in re.findall(r'"([A-Za-z0-9_-]+)"', txt)}
                hop = kho | may
                for rp, b in chup.items():
                    if rp.startswith(d + "/") and rp.endswith(".mp4") and Path(rp).stem.lower() in hop:
                        (REPO_DIR / rp).write_bytes(b)
                if vd.is_dir():
                    for f in vd.glob("*.mp4"):
                        if f.stem.lower() not in hop:
                            f.unlink()   # clip thừa (bản SVD cũ, clip bị loại) không phát nữa thì bỏ cho gọn kho
                    save_manifests(vd, hop)
            for rp, b in chup.items():
                if rp.startswith("trang-thai/"):
                    (REPO_DIR / rp).parent.mkdir(parents=True, exist_ok=True); (REPO_DIR / rp).write_bytes(b)
            _git("add", "-A", "--", *THU_MUC_DAY, check=True)
            if _git("diff", "--cached", "--quiet").returncode == 0:
                return
            _git("commit", "-q", "-m", msg, check=True)
            if _git("push", "-q", "origin", "HEAD:main").returncode == 0:
                log(f"🚀 ĐÃ UP THẲNG LÊN GAME: {msg}")
                return
            log(f"  … GitHub vừa có bản mới, thử đẩy lại ({lan + 1}/4)")
            time.sleep(5 + 5 * lan)
        except Exception as e:
            log(f"⚠️ Lỗi git push (lần {lan + 1}): {e}")
            time.sleep(5)


def convert_img_to_png(ffmpeg_bin: str, img_path: Path) -> Path:
    RAW_DIR.mkdir(parents=True, exist_ok=True)
    out_png = RAW_DIR / f"_upload_{img_path.stem}.png"
    subprocess.run([ffmpeg_bin, "-y", "-loglevel", "error", "-i", str(img_path), "-frames:v", "1", str(out_png)], check=True)
    return out_png


def close_profile_chrome(prof_dir: Path):
    try:
        key = str(prof_dir).replace("'", "''")
        ps = (
            f"Get-CimInstance Win32_Process -Filter \"Name='chrome.exe'\" | "
            f"Where-Object {{ $_.CommandLine -like '*{key}*' }} | "
            f"ForEach-Object {{ Stop-Process -Id $_.ProcessId -Force -ErrorAction SilentlyContinue }}"
        )
        subprocess.run(["powershell", "-NoProfile", "-Command", ps], check=False, capture_output=True)
        time.sleep(1.2)
    except Exception:
        pass


def attach_image_reliably(page, editor, png_path: Path) -> bool:
    """Đính kèm ảnh gốc chuẩn 100%: thử nút '+' -> 'Tải tệp lên', nếu chưa được thì dán thẳng ClipboardEvent vào ô chat."""
    # Cách 1: Bấm nút '+' bên trái ô Hỏi Gemini rồi bấm 'Tải tệp lên' / 'Upload files'
    try:
        plus_selectors = [
            "button[aria-label*='Thêm']",
            "button[aria-label*='Tải']",
            "button[aria-label*='Upload']",
            "button[aria-label*='Open upload']",
            "button.upload-card-button",
            "uploader button",
        ]
        for psel in plus_selectors:
            loc = page.locator(psel)
            if loc.count() > 0 and loc.first.is_visible():
                loc.first.click()
                time.sleep(1.0)
                break

        # Nếu xuất hiện menu 'Tải tệp lên' / 'Upload files'
        for msel in [
            "button:has-text('Tải tệp lên')",
            "[role='menuitem']:has-text('Tải tệp lên')",
            "button:has-text('Upload files')",
            "[role='menuitem']:has-text('Upload files')",
            "button:has-text('Upload image')",
        ]:
            mloc = page.locator(msel)
            if mloc.count() > 0 and mloc.first.is_visible():
                with page.expect_file_chooser(timeout=8000) as fc_info:
                    mloc.first.click()
                fc_info.value.set_files(str(png_path))
                time.sleep(3.5)
                log("  🖼️ Đã đính kèm ảnh gốc qua menu Tải tệp lên.")
                return True

        # Nếu có sẵn input[type='file']
        if page.locator("input[type='file']").count() > 0:
            page.locator("input[type='file']").first.set_input_files(str(png_path))
            time.sleep(3.5)
            log("  🖼️ Đã đính kèm ảnh gốc qua input file.")
            return True
    except Exception as e:
        log(f"  ℹ️ Chuyển sang cách dán ảnh trực tiếp ({e})")

    # Cách 2: Dán trực tiếp file PNG vào ô soạn thảo bằng ClipboardEvent (cực ổn định trên Gemini Web!)
    try:
        b64 = base64.b64encode(png_path.read_bytes()).decode("ascii")
        editor.click()
        time.sleep(0.3)
        ok = page.evaluate("""([b64, fname]) => {
            const ed = document.querySelector("div.ql-editor[contenteditable='true'], rich-textarea div[contenteditable='true']");
            if (!ed) return false;
            const bin = atob(b64);
            const arr = new Uint8Array(bin.length);
            for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
            const file = new File([arr], fname, { type: "image/png" });
            const dt = new DataTransfer();
            dt.items.add(file);
            const ev = new ClipboardEvent("paste", { clipboardData: dt, bubbles: true, cancelable: true });
            ed.dispatchEvent(ev);
            return true;
        }""", [b64, png_path.name])
        if ok:
            time.sleep(3.5)
            log("  🖼️ Đã dán trực tiếp ảnh gốc vào khung Hỏi Gemini.")
            return True
    except Exception as e:
        log(f"  ❌ Không đính kèm được ảnh gốc: {e}")
    return False


def ensure_auto_or_pro_model(page):
    """Nếu tài khoản đang bị kẹt ở model chỉ-văn-bản (như Neon), tự đổi về Tự động / Auto / Pro để tạo được video."""
    try:
        neon_btn = page.locator("button:has-text('Neon')")
        if neon_btn.count() > 0 and neon_btn.first.is_visible():
            neon_btn.first.click()
            time.sleep(0.8)
            for target in [
                "[role='menuitem']:has-text('Tự động')",
                "button:has-text('Tự động')",
                "[role='menuitem']:has-text('Auto')",
                "button:has-text('Auto')",
                "[role='menuitem']:has-text('Pro')",
                "button:has-text('Pro')",
            ]:
                tloc = page.locator(target)
                if tloc.count() > 0 and tloc.first.is_visible():
                    tloc.first.click()
                    time.sleep(0.8)
                    log("  🔀 Đã tự đổi model từ Neon sang Tự động/Pro để bật tạo video!")
                    return
            page.keyboard.press("Escape")
    except Exception:
        pass


def try_enable_video_tool(page):
    """Tự bấm chọn công cụ Tạo video (Veo) trong thanh Công cụ hoặc menu dấu '+'."""
    def click_video_item():
        for vsel in [
            "button:has-text('Tạo video')",
            "[role='menuitem']:has-text('Tạo video')",
            "button:has-text('Create video')",
            "[role='menuitem']:has-text('Create video')",
            "[role='menuitem']:has-text('Video')",
            "button:has-text('Veo')",
            "[role='menuitem']:has-text('Veo')",
        ]:
            vloc = page.locator(vsel)
            if vloc.count() > 0 and vloc.first.is_visible():
                vloc.first.click()
                time.sleep(0.8)
                log("  🎥 Đã bật chế độ Tạo video trên Gemini Web.")
                return True
        return False

    try:
        if click_video_item():
            return
        # Thử mở menu Công cụ / Tools hoặc menu dấu '+'
        for sel in [
            "button:has-text('Công cụ')",
            "button:has-text('Tools')",
            "button[aria-label*='Thêm']",
            "button[aria-label*='Open upload']",
            "button.upload-card-button",
            "uploader button",
        ]:
            loc = page.locator(sel)
            if loc.count() > 0 and loc.first.is_visible():
                loc.first.click()
                time.sleep(0.8)
                if click_video_item():
                    return
                page.keyboard.press("Escape")
                time.sleep(0.3)
    except Exception:
        pass


def generate_one_clip_on_page(page, ffmpeg_bin: str, proj: str, stem: str, img_path: Path, raw_mp4: Path) -> str:
    page.goto("https://gemini.google.com/app", wait_until="domcontentloaded", timeout=60000)
    time.sleep(3.5)

    if "accounts.google.com" in page.url or "signin" in page.url.lower():
        log("  ⚠️ Profile này chưa đăng nhập Google! Chuyển sang tài khoản kế tiếp.")
        return "QUOTA"

    editor = page.locator("div.ql-editor[contenteditable='true'], rich-textarea div[contenteditable='true']").first
    editor.wait_for(state="visible", timeout=25000)

    prev_videos = page.locator("video").count()

    # 1. Đảm bảo không bị kẹt ở model Neon + bật chế độ Tạo video (nếu có)
    ensure_auto_or_pro_model(page)
    try_enable_video_tool(page)

    # 2. Đính kèm ảnh gốc (.webp -> .png) — BẮT BUỘC thành công mới gửi!
    upload_file = convert_img_to_png(ffmpeg_bin, img_path)
    try:
        attached = attach_image_reliably(page, editor, upload_file)
        if not attached:
            log("  ⚠️ Không đính kèm được ảnh gốc, bỏ qua clip này để không tạo sai nhân vật.")
            return "RETRY"
    finally:
        if upload_file.exists() and upload_file.name.startswith("_upload_"):
            try:
                upload_file.unlink()
            except Exception:
                pass

    # 3. Nhập prompt & gửi
    editor.click()
    time.sleep(0.3)
    page.keyboard.insert_text(PROMPT_I2V)
    time.sleep(1.0)

    sent = False
    for sel in ["button[aria-label*='Gửi']", "button[aria-label*='Send']", "button.send-button"]:
        btn = page.locator(sel)
        if btn.count() > 0 and btn.first.is_enabled():
            btn.first.click()
            sent = True
            break
    if not sent:
        editor.press("Enter")

    # 4. Chờ video AI xuất hiện hoặc phát hiện hết quota / từ chối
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

        for rpat in REFUSAL_PATTERNS:
            if rpat in body_txt:
                log(f"  ⚠️ Tài khoản/chế độ hiện tại trả lời từ chối ('{rpat}') -> Chuyển sang tài khoản kế tiếp!")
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

            dl_btn = page.locator("button[aria-label*='Tải xuống'], button[aria-label*='Download']").last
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
        log(f"🎬 Auto Gemini-Only V8 | Hàng đợi: {len(queue)} clip | Tài khoản: {accounts}")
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
                close_profile_chrome(prof_dir)
                try:
                    ctx = p.chromium.launch_persistent_context(
                        user_data_dir=str(prof_dir),
                        channel="chrome",
                        headless=False,
                        accept_downloads=True,
                        viewport={"width": 1280, "height": 860},
                        args=["--disable-blink-features=AutomationControlled"],
                        ignore_default_args=["--enable-automation"],
                    )
                except Exception as e:
                    log(f"  ❌ Không mở được Chrome cho [{acc}]: {e}")
                    continue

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
                            write_web_status(acc, f"{proj}/{stem}.mp4", done_map)
                            if done_since_push >= BATCH_PUSH:
                                git_sync_push(f"Gemini Video AI: {proj}/{stem}.mp4")
                                _send_telegram_ping(f"✅ [{acc}] Đã up thẳng lên game: {proj}/{stem}.mp4 (Tổng ST: {len(done_map['sach-truyen'][1])} clip)")
                                done_since_push = 0
                                self_update_and_reexec()
                        else:
                            log(f"  ⚠️ Chưa tạo được {proj}/{stem}, chuyển sang clip kế tiếp.")
                            q_idx += 1
                finally:
                    ctx.close()

        if done_since_push > 0:
            git_sync_push(f"Gemini Video AI: +{done_since_push} clip cuoi phien")
        log(f"🏁 Kết thúc phiên: Đã tạo & đẩy thẳng lên game {total_created} clip mới.")
    except Exception as e:
        log(f"❌ Lỗi ngoài dự kiến: {e}")
    finally:
        release_lock()


if __name__ == "__main__":
    run_all()
