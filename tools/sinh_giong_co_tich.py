#!/usr/bin/env python3
"""
Bộ tổng hợp giọng đọc tiếng Việt MP3 tự động 2 lớp cho TOÀN BỘ 32 truyện Cổ tích/Ngụ ngôn,
40 truyện Phiêu lưu Lucie & Lucas và toàn bộ câu đọc giao diện/tương tác/game mới.

- Lớp 1 (Ưu tiên): Microsoft Neural Hoài My (edge-tts: vi-VN-HoaiMyNeural).
- Lớp 2 (Dự phòng tức thì nếu IP máy chủ bị Microsoft giới hạn 403): Google Tiếng Việt (gTTS: lang="vi").
Mục tiêu: 100% câu tiếng Việt có tệp MP3 thật khớp mã băm FNV-1a trong games/anh-chung/giong/danh-sach.json
để phát chuẩn tiếng Việt qua Web Audio API trên TV LG, iPhone/iPad, Android & PC — KHÔNG dùng giọng auto!
"""
import asyncio
import datetime
import glob
import json
import os
import re
import subprocess
import sys
import unicodedata

try:
    import edge_tts
except ImportError:
    edge_tts = None

try:
    from gtts import gTTS
except ImportError:
    gTTS = None

if edge_tts is None and gTTS is None:
    print("Can cai it nhat edge-tts hoac gTTS: pip install edge-tts gTTS", file=sys.stderr)
    sys.exit(1)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GIONG_DIR = os.path.join(ROOT, "games", "anh-chung", "giong")
DANH_SACH_PATH = os.path.join(GIONG_DIR, "danh-sach.json")
TRANG_THAI_PATH = os.path.join(ROOT, "games", "sach-truyen", "giong-trang-thai.json")

VOICE_VI = "vi-VN-HoaiMyNeural"
RATE_VI = "-4%"
CONCURRENCY = 8
MAX_NEW_PER_RUN = int(os.environ.get("MAX_NEW_MP3", "2200"))

VN_OR_ALNUM = re.compile(
    r"[A-Za-z0-9àáâãèéêìíòóôõùúýăđĩũơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]",
    re.I,
)
VN_CHAR = re.compile(
    r"[àáâãèéêìíòóôõùúýăđĩũơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]",
    re.I,
)
CAT_RE = re.compile(r"[.!?…;\n]+\s|\s[—–]\s")
TACH_CAU_RE = re.compile(r"[^.!?…]+[.!?…]*[\"'”’]?")
STRIP_QUOTE_RE = re.compile(r"[\"“”'‘’()\[\]«»*_]")
STRIP_EDGE_RE = re.compile(r"^[\s.,!?…;:\-—–]+|[\s.,!?…;:\-—–]+$")
EMOJI_RE = re.compile(
    r"[\U0001F300-\U0001FAFF\u2600-\u27BF\u2300-\u23FF\uFE0F\u200D]+"
)

edge_fail_streak = 0
edge_disabled = edge_tts is None


def chuan_hoa_van_noi(text: str) -> str:
    if not text:
        return ""
    s = unicodedata.normalize("NFC", str(text))
    s = re.sub(r"(\d+)\s*[→➡]\s*(\d+)", r"từ \1 đến \2", s)
    s = re.sub(r"\s*[→➡]\s*", ", suy ra ", s)
    s = re.sub(r"(\d+)\s*[–—]\s*(\d+)", r"từ \1 đến \2", s)
    s = re.sub(r"(\d+)\s*°\s*C\b", r"\1 độ xê", s, flags=re.I)
    s = re.sub(r"(\d+)\s*%", r"\1 phần trăm", s)
    s = re.sub(r"(\d+)\s*km\b", r"\1 ki lô mét", s, flags=re.I)
    s = re.sub(r"(\d+)\s*dm\b", r"\1 đề xi mét", s, flags=re.I)
    s = re.sub(r"(\d+)\s*cm\b", r"\1 xăng ti mét", s, flags=re.I)
    s = re.sub(r"(\d+)\s*mm\b", r"\1 mi li mét", s, flags=re.I)
    s = re.sub(r"(\d+)\s*kg\b", r"\1 ki lô gam", s, flags=re.I)
    s = re.sub(r"(\d+)\s*ml\b", r"\1 mi li lít", s, flags=re.I)
    s = re.sub(r"(\d+)\s*[×xX\*]\s*(\d+)", r"\1 nhân \2", s)
    s = re.sub(r"(\d+)\s*[÷:]\s*(\d+)", r"\1 chia \2", s)
    s = re.sub(r"(\d+)\s*\+\s*(\d+)", r"\1 cộng \2", s)
    s = re.sub(r"(\d+)\s*[\-−]\s*(\d+)", r"\1 trừ \2", s)
    s = re.sub(r"\s*=\s*\?", " bằng mấy?", s)
    s = re.sub(r"\s*=\s*", " bằng ", s)
    s = re.sub(r"\bLucie\b", "Lu Xi", s, flags=re.I)
    s = re.sub(r"\bLucas\b", "Lu Cát", s, flags=re.I)
    s = re.sub(r"\bCIECAS\b", "Xi Cát", s, flags=re.I)
    s = re.sub(r"\bdo_kho\b", "độ khó", s, flags=re.I)
    s = re.sub(r"\s+", " ", s).strip()
    return s


def chuan(s: str) -> str:
    s = unicodedata.normalize("NFC", str(s))
    s = s.lower()
    s = STRIP_QUOTE_RE.sub("", s)
    s = re.sub(r"\s+", " ", s)
    s = STRIP_EDGE_RE.sub("", s)
    return s


def fnv1a_32(s: str) -> str:
    b = s.encode("utf-8")
    h = 0x811C9DC5
    for byte in b:
        h ^= byte
        h = (h * 0x01000193) & 0xFFFFFFFF
    return f"{h:08x}"


def load_stories_via_node() -> list:
    js_code = r"""
    const fs = require("fs");
    const path = require("path");
    const vm = require("vm");
    const sandbox = { window: {} };
    sandbox.window = sandbox;
    const files = [
      path.join(process.cwd(), "games/sach-truyen/kho-truyen-co-tich.js"),
      path.join(process.cwd(), "games/sach-truyen/kho-truyen-the-gioi.js")
    ];
    for (const f of files) {
      if (fs.existsSync(f)) vm.runInNewContext(fs.readFileSync(f, "utf8"), sandbox);
    }
    const list = (sandbox.KhoTruyenCoTich && sandbox.KhoTruyenCoTich.TRUYEN) || [];
    process.stdout.write(JSON.stringify(list));
    """
    out = subprocess.check_output(["node", "-e", js_code], cwd=ROOT)
    return json.loads(out.decode("utf-8"))


def collect_extra_game_strings() -> list:
    extras = [
        "Hoan hô! Trả lời chính xác, thưởng năm xu Xi Cát nhé!",
        "Hoan hô! Trả lời chính xác, thưởng năm xu Xi Ca nhé!",
        "Suýt đúng rồi, con thử chọn lại nhé!",
        "Chúc mừng hai chị em đã đạt chuỗi 3 đêm liên tiếp nghe truyện hay! Tặng rương cổ tích đồng nhé!",
        "Tuyệt vời quá! Chúc mừng Lu Xi và Lu Cát hoàn thành chuỗi 7 đêm nghe truyện liên tiếp! Tặng rương kho báu hoàng kim nhé!",
        "Hôm nay hai chị em đã nghe truyện thật ngoan rồi!",
        "Đáp án 1", "Đáp án 2", "Đáp án 3", "Đáp án 4",
        "Đáp án đúng là",
        "Đúng rồi, giỏi quá!", "Chính xác!", "Tuyệt vời!", "Con làm tốt lắm!",
        "Rạp Kể Chuyện Phép Thuật 3D",
        "Tháp Vô Tận 100 Tầng",
        "Đấu Trường Thần Thú Chị Em",
        "Xưởng Rèn Trang Bị & Học Viện Vũ Khí",
    ]
    for fp in sorted(glob.glob(os.path.join(ROOT, "games", "sach-truyen", "truyen", "tuan-*.json"))):
        try:
            with open(fp, "r", encoding="utf-8") as f:
                d = json.load(f)
            for k in ("tieu_de", "doc_tieu_de", "bai_hoc", "doc_bai_hoc"):
                if d.get(k):
                    extras.append(d[k])
            for pg in d.get("trang", []):
                if pg.get("loi"):
                    extras.append(pg["loi"])
                if pg.get("doc"):
                    extras.append(pg["doc"])
            for qk in ("hoi_lucie", "hoi_lucas"):
                for q in d.get(qk, []):
                    for f2 in ("cau", "doc", "dung"):
                        if q.get(f2):
                            extras.append(q[f2])
                    for s2 in q.get("sai", []) + q.get("doc_dap", []):
                        if s2:
                            extras.append(s2)
        except Exception:
            pass

    scan_files = [
        os.path.join(ROOT, "index.html"),
    ] + sorted(glob.glob(os.path.join(ROOT, "games", "anh-chung", "*.js")))

    pat_name = re.compile(r'name:\s*"([^"]{3,90})"')
    pat_speak = re.compile(
        r'(?:HoiDap\.noi|noiSau|docNhanh|SpeechSynthesisUtterance)\s*\(\s*"([^"\\]{3,240})"'
    )
    for fp in scan_files:
        if not os.path.exists(fp):
            continue
        try:
            txt = open(fp, "r", encoding="utf-8", errors="ignore").read()
            for m in pat_name.finditer(txt):
                s = m.group(1).strip()
                if VN_CHAR.search(s):
                    extras.append(s)
            for m in pat_speak.finditer(txt):
                s = m.group(1).strip()
                if VN_CHAR.search(s):
                    extras.append(s)
        except Exception:
            pass

    return extras


def collect_phrases(stories: list) -> tuple:
    story_texts = []
    for st in stories:
        if st.get("tieu_de"):
            story_texts.append("Mời Lu Xi và Lu Cát nghe truyện: " + st["tieu_de"])
            story_texts.append(st["tieu_de"])
        for c in st.get("canh", []):
            if c.get("tieu"):
                story_texts.append(c["tieu"])
            if c.get("loi"):
                story_texts.append(c["loi"])
            tt = c.get("tuong_tac")
            if isinstance(tt, dict):
                for k in ("hoi", "huong_dan", "loi_khen"):
                    if tt.get(k):
                        story_texts.append(tt[k])
                for d in tt.get("dap", []):
                    if d.get("chu"):
                        story_texts.append(EMOJI_RE.sub("", d["chu"]).strip())
                    if d.get("phan_hoi"):
                        story_texts.append(d["phan_hoi"])
        if st.get("bai_hoc"):
            story_texts.append("Bài học của câu chuyện là: " + st["bai_hoc"])
            story_texts.append(st["bai_hoc"])
        for key in ("hoi_lucie", "hoi_lucas"):
            for q in st.get(key, []):
                if q.get("cau"):
                    story_texts.append(q["cau"])
                if q.get("dung"):
                    story_texts.append(q["dung"])
                for sai_opt in q.get("sai", []):
                    if sai_opt:
                        story_texts.append(sai_opt)

    extra_texts = collect_extra_game_strings()
    phrases = {}
    story_hashes = set()

    def register_piece(piece: str, is_story: bool):
        p = str(piece or "").strip()
        if not p or not VN_OR_ALNUM.search(p):
            return
        spoken = EMOJI_RE.sub("", chuan_hoa_van_noi(p)).strip()
        if not spoken or not VN_OR_ALNUM.search(spoken):
            return
        c2 = chuan(chuan_hoa_van_noi(p))
        if c2:
            h2 = fnv1a_32(c2)
            if h2 not in phrases:
                phrases[h2] = spoken
            if is_story:
                story_hashes.add(h2)
        c1 = chuan(p)
        if c1 and c1 != c2:
            h1 = fnv1a_32(c1)
            if h1 not in phrases:
                phrases[h1] = spoken
            if is_story:
                story_hashes.add(h1)

    def feed_list(items, is_story: bool):
        for txt in items:
            t_read = str(txt).replace("Lucie", "Lu Xi").replace("Lucas", "Lu Cát").strip()
            if not t_read:
                continue
            sentences = [m.group(0).strip() for m in TACH_CAU_RE.finditer(t_read) if m.group(0).strip()]
            if not sentences:
                sentences = [t_read]
            for sent in sentences:
                for p in CAT_RE.split(sent):
                    register_piece(p, is_story)
            for p in CAT_RE.split(t_read):
                register_piece(p, is_story)

    feed_list(story_texts, True)
    feed_list(extra_texts, False)
    return story_hashes, phrases


def synth_gtts_sync(text: str, tmp: str, dst: str) -> bool:
    if gTTS is None:
        return False
    for attempt in range(2):
        try:
            tts = gTTS(text=text, lang="vi", slow=False)
            tts.save(tmp)
            if os.path.exists(tmp) and os.path.getsize(tmp) > 400:
                os.replace(tmp, dst)
                return True
        except Exception:
            pass
    return False


async def synth_one(sem: asyncio.Semaphore, h: str, text: str, dst: str) -> str:
    global edge_fail_streak, edge_disabled
    tmp = dst + ".tmp"
    async with sem:
        if not edge_disabled and edge_tts is not None:
            for attempt in range(2):
                try:
                    comm = edge_tts.Communicate(text=text, voice=VOICE_VI, rate=RATE_VI)
                    await asyncio.wait_for(comm.save(tmp), timeout=25)
                    if os.path.exists(tmp) and os.path.getsize(tmp) > 400:
                        os.replace(tmp, dst)
                        edge_fail_streak = 0
                        return "edge"
                except Exception as exc:
                    edge_fail_streak += 1
                    if edge_fail_streak >= 10 and gTTS is not None:
                        edge_disabled = True
                        print(f"[INFO] Microsoft Edge TTS tam gioi han IP ({exc}) -> Tu dong chuyen sang Google Tieng Viet (gTTS)!")
                        break
                    await asyncio.sleep(0.8 * (attempt + 1))

        if gTTS is not None:
            ok_g = await asyncio.to_thread(synth_gtts_sync, text, tmp, dst)
            if ok_g:
                return "gtts"

        if os.path.exists(tmp):
            try:
                os.remove(tmp)
            except OSError:
                pass
        return ""


async def main_async():
    os.makedirs(GIONG_DIR, exist_ok=True)
    stories = load_stories_via_node()
    story_hashes, phrases = collect_phrases(stories)
    print(f"Da nap {len(stories)} truyen co tich & ngu ngon | Tong {len(phrases)} cau toan he thong.")

    missing_story = []
    missing_extra = []
    already = 0
    for h, txt in phrases.items():
        fp = os.path.join(GIONG_DIR, f"{h}.mp3")
        if os.path.exists(fp) and os.path.getsize(fp) > 400:
            already += 1
        elif h in story_hashes:
            missing_story.append((h, txt, fp))
        else:
            missing_extra.append((h, txt, fp))

    missing = missing_story + missing_extra
    print(f"Da co san: {already} | Can sinh moi (32 truyen): {len(missing_story)} | Bo sung game/truyen cu: {len(missing_extra)}")

    batch = missing[:MAX_NEW_PER_RUN]
    sem = asyncio.Semaphore(CONCURRENCY)
    if batch:
        tasks = [synth_one(sem, h, txt, fp) for (h, txt, fp) in batch]
        results = await asyncio.gather(*tasks)
        n_edge = sum(1 for r in results if r == "edge")
        n_gtts = sum(1 for r in results if r == "gtts")
        print(f"Da sinh thanh cong {n_edge + n_gtts}/{len(batch)} tep MP3 Tieng Viet (Hoai My: {n_edge}, Google VN: {n_gtts}).")

    existing = set()
    if os.path.exists(DANH_SACH_PATH):
        try:
            with open(DANH_SACH_PATH, "r", encoding="utf-8") as f:
                data = json.load(f)
                if isinstance(data, list):
                    existing.update(data)
        except Exception:
            pass
    for fn in os.listdir(GIONG_DIR):
        if fn.endswith(".mp3") and len(fn) == 12:
            existing.add(fn[:-4])

    with open(DANH_SACH_PATH, "w", encoding="utf-8") as f:
        json.dump(sorted(existing), f, ensure_ascii=False)

    da_co_story = sum(
        1
        for h in story_hashes
        if os.path.exists(os.path.join(GIONG_DIR, f"{h}.mp3"))
        and os.path.getsize(os.path.join(GIONG_DIR, f"{h}.mp3")) > 400
    )
    da_co_all = sum(
        1
        for h in phrases
        if os.path.exists(os.path.join(GIONG_DIR, f"{h}.mp3"))
        and os.path.getsize(os.path.join(GIONG_DIR, f"{h}.mp3")) > 400
    )
    status = {
        "so_truyen": len(stories),
        "tong": len(story_hashes),
        "da_co": da_co_story,
        "tong_toan_he_thong": len(phrases),
        "da_co_toan_he_thong": da_co_all,
        "giong": "vi-VN-HoaiMyNeural + gTTS-vi",
        "cap_nhat": datetime.datetime.now(datetime.timezone.utc).strftime("%Y-%m-%d %H:%M UTC"),
    }
    with open(TRANG_THAI_PATH, "w", encoding="utf-8") as f:
        json.dump(status, f, ensure_ascii=False, indent=2)
    print(f"Hoan tat! 32 truyen: {da_co_story}/{len(story_hashes)} | Toan he thong: {da_co_all}/{len(phrases)}")


if __name__ == "__main__":
    asyncio.run(main_async())
