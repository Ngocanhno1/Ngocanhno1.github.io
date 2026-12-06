# -*- coding: utf-8 -*-
"""Bot Telegram Lucie & Lucas — trả lời lệnh và tự báo tình hình trang game (Claude, 06/12/2026).

Chạy trên máy cơ quan (luôn bật), chỉ dùng thư viện có sẵn của Python, không cần cài thêm.
- Lấy token và chat_id ở C:\\GeminiAutoVideo\\telegram.json ({"token": "...", "chat_id": "..."})
  hoặc C:\\GeminiBot\\.env. Chưa có chat_id thì anh nhắn /start cho bot một lần, bot tự lưu.
- Lệnh: /trangthai  /clip  /giong  /loi  /giup  (gõ tiếng Việt "trạng thái", "clip"... cũng được)
- Tự báo (10 phút soát 1 lần): workflow GitHub bị lỗi, Gemini đẩy gói DEPLOY mới, cảnh báo giữ bản vá,
  máy làm clip ngừng đẩy quá 2 giờ (6h-23h), tổng kết mỗi tối 21h.
- Nhật ký lỗi: C:\\GeminiAutoVideo\\Logs\\bot-telegram.log
"""
import json
import os
import sys
import time
import hashlib
import datetime as dt
import urllib.parse
import urllib.request
from pathlib import Path

KHO = "Ngocanhno1/Ngocanhno1.github.io"
RAW = f"https://raw.githubusercontent.com/{KHO}/main/"
API = f"https://api.github.com/repos/{KHO}/"
TRANG = "https://ngocanhno1.github.io"
TG = os.environ.get("TG_API", "https://api.telegram.org")          # đổi được khi chạy thử
BASE = Path(os.environ.get("GEMINI_WORK_DIR", r"C:\GeminiAutoVideo"))
ENV_BOT = Path(os.environ.get("GEMINI_BOT_ENV", r"C:\GeminiBot\.env"))
CFG = BASE / "telegram.json"
STATE = BASE / "bot-state.json"
LOGF = BASE / "Logs" / "bot-telegram.log"
SOAT_PHUT = int(os.environ.get("BOT_SOAT_PHUT", "10"))
TZ = dt.timezone(dt.timedelta(hours=7))


def gio():
    return dt.datetime.now(TZ)


def log(msg):
    dong = f"[{gio():%d/%m %H:%M:%S}] {msg}"
    print(dong, flush=True)
    try:
        LOGF.parent.mkdir(parents=True, exist_ok=True)
        with open(LOGF, "a", encoding="utf-8") as f:
            f.write(dong + "\n")
    except Exception:
        pass


# ---------- cấu hình ----------
NGUON_TOKEN = {"v": ""}


def doc_cau_hinh():
    token, chat = "", ""
    try:
        if CFG.exists():
            d = json.loads(CFG.read_text(encoding="utf-8"))
            token = str(d.get("token", "")).strip()
            chat = str(d.get("chat_id", "")).strip()
    except Exception as e:
        log(f"telegram.json lỗi định dạng: {e}")
    if ENV_BOT.exists() and (not token or not chat):
        cap = {}
        for line in ENV_BOT.read_text(encoding="utf-8", errors="ignore").splitlines():
            if "=" in line and not line.strip().startswith("#"):
                k, v = line.split("=", 1)
                cap[k.strip().upper()] = v.strip().strip('"').strip("'")
        if not token:   # ưu tiên khóa có chữ TELEGRAM/BOT, tránh lấy nhầm token GitHub, Gemini
            uu = [k for k in cap if "TOKEN" in k and ("TELEGRAM" in k or "BOT" in k or k == "TOKEN")]
            if uu:
                token = cap[uu[0]]
                NGUON_TOKEN["v"] = "geminibot"
        if not chat:
            for k in cap:
                if any(t in k for t in ("CHAT", "ADMIN", "OWNER", "USER_ID", "ALLOWED")):
                    chat = cap[k].split(",")[0].strip()
                    break
    return token, chat


def luu_chat_id(chat):
    try:
        d = json.loads(CFG.read_text(encoding="utf-8")) if CFG.exists() else {}
    except Exception:
        d = {}
    d["chat_id"] = str(chat)
    if not d.get("token"):
        d["token"] = doc_cau_hinh()[0]
    CFG.parent.mkdir(parents=True, exist_ok=True)
    CFG.write_text(json.dumps(d, ensure_ascii=False, indent=1), encoding="utf-8")


def doc_state():
    try:
        return json.loads(STATE.read_text(encoding="utf-8"))
    except Exception:
        return {}


def ghi_state(s):
    try:
        STATE.parent.mkdir(parents=True, exist_ok=True)
        STATE.write_text(json.dumps(s, ensure_ascii=False), encoding="utf-8")
    except Exception as e:
        log(f"không ghi được bot-state: {e}")


# ---------- mạng ----------
def lay(url, timeout=20):
    req = urllib.request.Request(url, headers={"User-Agent": "lucie-lucas-bot", "Accept": "application/vnd.github+json"})
    with urllib.request.urlopen(req, timeout=timeout) as r:
        return r.read().decode("utf-8", "ignore")


def lay_json(url, mac_dinh=None):
    try:
        return json.loads(lay(url))
    except Exception as e:
        log(f"không lấy được {url.split('?')[0][-60:]}: {e}")
        return mac_dinh


def tg(token, phuong_thuc, **tham_so):
    data = urllib.parse.urlencode(tham_so).encode("utf-8")
    req = urllib.request.Request(f"{TG}/bot{token}/{phuong_thuc}", data=data)
    with urllib.request.urlopen(req, timeout=int(tham_so.get("timeout", 0)) + 20) as r:
        return json.loads(r.read().decode("utf-8"))


def gui(token, chat, text):
    if not (token and chat):
        return False
    for i in range(3):
        try:
            tg(token, "sendMessage", chat_id=chat, text=text[:4000], disable_web_page_preview="true")
            return True
        except Exception as e:
            log(f"gửi Telegram lỗi (lần {i + 1}): {e}")
            time.sleep(3 * (i + 1))
    return False


# ---------- số liệu ----------
def so_lieu():
    st = lay_json(RAW + "games/sach-truyen/video/veo-done.json?t=%d" % time.time(), []) or []
    kn = lay_json(RAW + "games/ky-nang/video/veo-done.json?t=%d" % time.time(), []) or []
    nk = lay_json(RAW + "trang-thai/nhat-ky.json?t=%d" % time.time(), {}) or {}
    commits = lay_json(API + "commits?per_page=40", []) or []
    runs = (lay_json(API + "actions/runs?per_page=30", {}) or {}).get("workflow_runs", [])
    return st, kn, nk, commits, runs


def gio_vn(iso):
    try:
        return dt.datetime.fromisoformat(iso.replace("Z", "+00:00")).astimezone(TZ)
    except Exception:
        return None


def clip_gan_day(commits, n=5):
    ra = []
    for c in commits:
        m = c.get("commit", {}).get("message", "").split("\n")[0]
        if "Gemini Video AI" in m:
            t = gio_vn(c["commit"]["author"]["date"])
            ra.append((t, m.split(":", 1)[-1].strip()))
    return ra[:n]


def bao_trang_thai():
    st, kn, nk, commits, runs = so_lieu()
    gan = clip_gan_day(commits, 3)
    loi = [r for r in runs if r.get("conclusion") == "failure"][:3]
    dang = [r for r in runs if r.get("status") in ("in_progress", "queued")]
    d = [f"📊 Trang game Lucie & Lucas — {gio():%H:%M %d/%m}",
         f"🎬 Clip đang phát: Sách truyện {len(st)}, Trường Kỹ Năng {len(kn)}"]
    if gan:
        d.append(f"🕒 Clip mới nhất: {gan[0][1]} lúc {gan[0][0]:%H:%M %d/%m}")
    else:
        d.append("🕒 Chưa thấy clip mới trong 40 lần cập nhật gần nhất")
    if nk.get("cap_nhat_luc"):
        dong = [l.split("\n")[0] for l in nk.get("logs", [])[-2:]]
        d.append(f"💻 Máy cơ quan cập nhật {nk['cap_nhat_luc']}: " + " | ".join(x[:80] for x in dong))
    d.append(f"⚙️ Tự động: {len(dang)} việc đang chạy, " + (f"{len(loi)} việc lỗi gần đây" if loi else "không có lỗi"))
    for r in loi:
        t = gio_vn(r["created_at"])
        d.append(f"   ❌ {r['name']} ({t:%H:%M %d/%m})")
    d.append(f"🔗 {TRANG}/trang-thai/")
    return "\n".join(d)


def bao_clip():
    _, _, _, commits, _ = so_lieu()
    gan = clip_gan_day(commits, 8)
    if not gan:
        return "Chưa có clip mới gần đây."
    return "🎬 Clip mới lên trang:\n" + "\n".join(f"• {t:%H:%M %d/%m} {ten}" for t, ten in gan)


def bao_giong():
    runs = (lay_json(API + "actions/runs?per_page=40", {}) or {}).get("workflow_runs", [])
    g = [r for r in runs if "giọng" in r.get("name", "").lower() or "Hoài My" in r.get("name", "")]
    if not g:
        return "🔊 Giọng Hoài My: chưa thấy lượt đọc nào gần đây (máy chủ tự đọc mỗi đêm 3h07)."
    r = g[0]
    t = gio_vn(r["created_at"])
    kq = {"success": "xong ✅", "failure": "LỖI ❌", None: "đang chạy ⏳"}.get(r.get("conclusion"), r.get("conclusion"))
    return f"🔊 Lượt đọc giọng gần nhất: {r['name']} lúc {t:%H:%M %d/%m} — {kq}"


def bao_loi():
    runs = (lay_json(API + "actions/runs?per_page=50", {}) or {}).get("workflow_runs", [])
    loi = [r for r in runs if r.get("conclusion") == "failure"][:8]
    if not loi:
        return "✅ 50 lượt tự động gần nhất trên GitHub đều không lỗi."
    return "❌ Lượt tự động bị lỗi gần đây:\n" + "\n".join(
        f"• {gio_vn(r['created_at']):%H:%M %d/%m} {r['name']}\n  {r['html_url']}" for r in loi)


GIUP = ("🤖 Bot Lucie & Lucas\n"
        "/trangthai — tình hình chung (clip, máy cơ quan, tự động)\n"
        "/clip — các clip mới lên trang\n"
        "/giong — lượt đọc giọng Hoài My\n"
        "/loi — các lượt tự động bị lỗi\n"
        "Bot tự báo khi: có lỗi, Gemini đẩy gói mới, máy ngừng làm clip, và tổng kết 21h mỗi tối.")

LENH = {
    "/trangthai": bao_trang_thai, "trạng thái": bao_trang_thai, "trang thai": bao_trang_thai, "/status": bao_trang_thai,
    "/clip": bao_clip, "clip": bao_clip,
    "/giong": bao_giong, "giọng": bao_giong, "giong": bao_giong,
    "/loi": bao_loi, "lỗi": bao_loi, "loi": bao_loi,
    "/giup": lambda: GIUP, "/help": lambda: GIUP, "giúp": lambda: GIUP,
}


def tra_loi(text):
    t = (text or "").strip().lower().split("@")[0]
    if t.startswith("/start"):
        return GIUP
    for k, f in LENH.items():
        if t == k or t.startswith(k + " "):
            return f()
    return "Em chưa hiểu lệnh này.\n\n" + GIUP


# ---------- tự soát ----------
def tu_soat(token, chat, s):
    st, kn, nk, commits, runs = so_lieu()
    if not commits and not runs:
        return
    bao = []
    # 1) workflow lỗi mới
    da_bao = set(s.get("run_loi", []))
    for r in runs:
        if r.get("conclusion") == "failure" and str(r["id"]) not in da_bao:
            if s.get("da_khoi_dong"):
                bao.append(f"❌ Tự động bị lỗi: {r['name']} ({gio_vn(r['created_at']):%H:%M})\n{r['html_url']}")
            da_bao.add(str(r["id"]))
    s["run_loi"] = sorted(da_bao)[-200:]
    # 2) gói Gemini mới / cảnh báo giữ bản vá
    cu = s.get("commit_cuoi")
    moi = []
    for c in commits:
        if c["sha"] == cu:
            break
        moi.append(c)
    if cu:
        for c in reversed(moi):
            m = c["commit"]["message"].split("\n")[0]
            if "DEPLOY" in m.upper():
                bao.append(f"📦 Gemini vừa đẩy gói mới: {m[:150]}")
    if commits:
        s["commit_cuoi"] = commits[0]["sha"]
    try:
        txt = lay(RAW + "trang-thai/canh-bao.txt?t=%d" % time.time())
        h = hashlib.md5(txt.encode()).hexdigest()
        if s.get("canh_bao") and s["canh_bao"] != h:
            bao.append("🛡️ Giữ bản vá: " + txt.strip().splitlines()[-1][:300])
        s["canh_bao"] = h
    except Exception:
        pass   # chưa có tệp cảnh báo là bình thường
    # 3) máy cơ quan ngừng đẩy clip
    gan = clip_gan_day(commits, 1)
    bay_gio = gio()
    if gan and 6 <= bay_gio.hour < 23:
        tre = (bay_gio - gan[0][0]).total_seconds() / 3600
        if tre > 2 and s.get("bao_ngung") != gan[0][1]:
            bao.append(f"⚠️ Máy cơ quan đã {tre:.0f} giờ chưa đẩy clip mới (clip cuối: {gan[0][1]}). "
                       "Có thể hết lượt Gemini hoặc cửa sổ Auto Video đã tắt.")
            s["bao_ngung"] = gan[0][1]
    # 4) tổng kết 21h
    hom_nay = bay_gio.strftime("%Y-%m-%d")
    if bay_gio.hour >= 21 and s.get("tong_ket") != hom_nay:
        so_hom_nay = sum(1 for c in commits if "Gemini Video AI" in c["commit"]["message"]
                         and gio_vn(c["commit"]["author"]["date"]).strftime("%Y-%m-%d") == hom_nay)
        bao.append(f"🌙 Tổng kết hôm nay: {so_hom_nay}+ clip mới (tính trong 40 cập nhật gần nhất).\n" + bao_trang_thai())
        s["tong_ket"] = hom_nay
    if not s.get("da_khoi_dong"):
        s["da_khoi_dong"] = True
    for b in bao:
        gui(token, chat, b)


# ---------- chạy ----------
def khoa_mot_ban():
    pidf = BASE / "bot-telegram.pid"
    try:
        if pidf.exists():
            pid = int(pidf.read_text().strip() or 0)
            if pid and pid != os.getpid():
                try:
                    if os.name == "nt":
                        import ctypes
                        h = ctypes.windll.kernel32.OpenProcess(0x1000, False, pid)
                        song = bool(h)
                        if h:
                            code = ctypes.c_ulong()
                            ctypes.windll.kernel32.GetExitCodeProcess(h, ctypes.byref(code))
                            song = code.value == 259
                            ctypes.windll.kernel32.CloseHandle(h)
                    else:
                        os.kill(pid, 0); song = True
                except Exception:
                    song = False
                if song:
                    log("Bot đang chạy ở cửa sổ khác, thoát bản trùng.")
                    sys.exit(0)
        pidf.parent.mkdir(parents=True, exist_ok=True)
        pidf.write_text(str(os.getpid()))
    except SystemExit:
        raise
    except Exception:
        pass


def chay(mot_vong=False):
    khoa_mot_ban()
    ma_tep = hashlib.sha256(Path(__file__).read_bytes()).hexdigest()
    token, chat = doc_cau_hinh()
    if not token:
        log(f"CHƯA CÓ TOKEN BOT: thêm {{\"token\": \"...\"}} vào {CFG} rồi chạy lại.")
        if not mot_vong:
            time.sleep(600)
        return
    try:
        me = tg(token, "getMe")
        log(f"Đã kết nối bot @{me.get('result', {}).get('username')}")
        tg(token, "deleteWebhook")   # webhook cũ còn treo thì getUpdates không nhận được tin
    except Exception as e:
        log(f"Token sai hoặc không vào được Telegram: {e}")
        if not mot_vong:
            time.sleep(120)
        return
    # 06/12: token mượn của bot Super Power (C:\GeminiBot\.env) thì CHỈ GỬI BÁO, không nhận lệnh,
    # vì hai chương trình cùng nhận tin một bot sẽ tranh nhau (lỗi 409) và cả hai đều không trả lời.
    tok_sp = set()
    try:
        if ENV_BOT.exists():
            for line in ENV_BOT.read_text(encoding="utf-8", errors="ignore").splitlines():
                if "=" in line and "TOKEN" in line.split("=", 1)[0].upper():
                    tok_sp.add(line.split("=", 1)[1].strip().strip('"').strip("'"))
    except Exception:
        pass
    chi_bao = (NGUON_TOKEN["v"] == "geminibot" or token in tok_sp) and not mot_vong
    if chi_bao:
        # 06/12: Super Power (bot tổng năng) đã tự theo dõi và tự báo — tắt bot này để không báo trùng 2 lần
        log("Dùng chung bot với Super Power: Super Power đã lo theo dõi và báo tin, bot này tự tắt.")
        sys.exit(0)
    if not chat:
        log("Chưa có chat_id: anh nhắn /start cho bot, bot sẽ tự lưu.")
    else:
        gui(token, chat, "🤖 Theo dõi trang game đã bật (tự báo lỗi, clip, tổng kết 21h)." if chi_bao
            else "🤖 Bot Lucie & Lucas đã bật. Gõ /giup để xem lệnh.")
    s = doc_state()
    lan_soat = 0
    offset = s.get("offset", 0)
    while True:
        if chi_bao:
            if chat and time.time() - lan_soat > SOAT_PHUT * 60:
                lan_soat = time.time()
                try:
                    tu_soat(token, chat, s)
                except Exception as e:
                    log(f"Lỗi tự soát: {e}")
                ghi_state(s)
            time.sleep(30)
            try:
                if hashlib.sha256(Path(__file__).read_bytes()).hexdigest() != ma_tep:
                    os.execv(sys.executable, [sys.executable] + sys.argv)
            except Exception:
                pass
            continue
        try:
            r = tg(token, "getUpdates", offset=offset, timeout=0 if mot_vong else 50,
                   allowed_updates='["message"]')
            for u in r.get("result", []):
                offset = u["update_id"] + 1
                msg = u.get("message") or {}
                cid = str(msg.get("chat", {}).get("id", ""))
                if not cid:
                    continue
                if not chat:
                    chat = cid
                    luu_chat_id(cid)
                    log(f"Đã lưu chat_id {cid}")
                if cid != str(chat):
                    gui(token, cid, "Bot riêng của gia đình, xin lỗi bạn nhé.")
                    continue
                log(f"Nhận lệnh: {msg.get('text', '')[:50]}")
                gui(token, chat, tra_loi(msg.get("text", "")))
            s["offset"] = offset
        except Exception as e:
            log(f"Lỗi nhận tin: {e}")
            time.sleep(10)
        if chat and time.time() - lan_soat > SOAT_PHUT * 60:
            lan_soat = time.time()
            try:
                tu_soat(token, chat, s)
            except Exception as e:
                log(f"Lỗi tự soát: {e}")
        ghi_state(s)
        if mot_vong:
            return
        # bản mới được kéo về (git pull) thì tự khởi động lại bằng bản mới
        try:
            if hashlib.sha256(Path(__file__).read_bytes()).hexdigest() != ma_tep:
                log("Có bản bot mới, khởi động lại.")
                os.execv(sys.executable, [sys.executable] + sys.argv)
        except Exception:
            pass


if __name__ == "__main__":
    while True:
        try:
            chay()
        except SystemExit:
            raise
        except Exception as e:
            log(f"Bot dừng bất thường, chạy lại sau 30 giây: {e}")
            time.sleep(30)
