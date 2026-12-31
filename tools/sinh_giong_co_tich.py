#!/usr/bin/env python3
"""
Tự động sinh giọng đọc truyền cảm MP3 Microsoft Neural Hoài My (vi-VN-HoaiMyNeural)
cho toàn bộ 32 truyện Cổ tích Việt Nam, Cổ tích Thế giới & Ngụ ngôn trong games/sach-truyen/.

Khớp 100% thuật toán chuẩn hóa & mã băm FNV-1a 32-bit của games/anh-chung/giong-noi.js
để phát mượt bằng Web Audio API trên Smart TV LG (webOS Chrome 68), iPhone/iPad, Android & PC.
"""
import asyncio
import datetime
import json
import os
import re
import subprocess
import sys
import unicodedata

try:
    import edge_tts
except ImportError:
    print("Thieu thu vien edge-tts. Cai dat: pip install edge-tts", file=sys.stderr)
    sys.exit(1)

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
GIONG_DIR = os.path.join(ROOT, "games", "anh-chung", "giong")
DANH_SACH_PATH = os.path.join(GIONG_DIR, "danh-sach.json")
TRANG_THAI_PATH = os.path.join(ROOT, "games", "sach-truyen", "giong-trang-thai.json")

VOICE_VI = "vi-VN-HoaiMyNeural"
RATE_VI = "-4%"
CONCURRENCY = 6
MAX_NEW_PER_RUN = int(os.environ.get("MAX_NEW_MP3", "900"))

VN_OR_ALNUM = re.compile(
    r"[A-Za-z0-9àáâãèéêìíòóôõùúýăđĩũơưạảấầẩẫậắằẳẵặẹẻẽếềểễệỉịọỏốồổỗộớờởỡợụủứừửữựỳỵỷỹ]",
    re.I,
)
CAT_RE = re.compile(r"[.!?…;\n]+\s|\s[—–]\s")
TACH_CAU_RE = re.compile(r"[^.!?…]+[.!?…]*[\"'”’]?")
STRIP_QUOTE_RE = re.compile(r"[\"“”'‘’()\[\]«»*_]")
STRIP_EDGE_RE = re.compile(r"^[\s.,!?…;:\-—–]+|[\s.,!?…;:\-—–]+$")
EMOJI_RE = re.compile(
    r"[\U0001F300-\U0001FAFF\u2600-\u27BF\u2300-\u23FF\uFE0F\u200D]+"
)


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


def collect_phrases(stories: list) -> dict:
    """Trả về dict {hash8: clean_text_to_speak} khớp 100% với giong-noi.js."""
    raw_texts = [
        "Hoan hô! Trả lời chính xác, thưởng năm xu Xi Ca nhé!",
        "Suýt đúng rồi, con thử chọn lại nhé!",
    ]
    for st in stories:
        for c in st.get("canh", []):
            if c.get("loi"):
                raw_texts.append(c["loi"])
            tt = c.get("tuong_tac")
            if isinstance(tt, dict):
                if tt.get("hoi"):
                    raw_texts.append(tt["hoi"])
                if tt.get("huong_dan"):
                    raw_texts.append(tt["huong_dan"])
                if tt.get("loi_khen"):
                    raw_texts.append(tt["loi_khen"])
                for d in tt.get("dap", []):
                    if d.get("phan_hoi"):
                        raw_texts.append(d["phan_hoi"])
        if st.get("bai_hoc"):
            raw_texts.append("Bài học của câu chuyện là: " + st["bai_hoc"])
        for key in ("hoi_lucie", "hoi_lucas"):
            for q in st.get(key, []):
                if q.get("cau"):
                    raw_texts.append(q["cau"])

    phrases = {}

    def register_piece(piece: str):
        p = str(piece or "").strip()
        if not p or not VN_OR_ALNUM.search(p):
            return
        # giong-noi.js tìm theo k1 = ma(chuan(p)) và k2 = ma(chuan(chuanHoaVanNoi(p)))
        spoken = EMOJI_RE.sub("", chuan_hoa_van_noi(p)).strip()
        if not spoken or not VN_OR_ALNUM.search(spoken):
            return
        c_norm = chuan(chuan_hoa_van_noi(p))
        if not c_norm:
            return
        h = fnv1a_32(c_norm)
        if h not in phrases:
            phrases[h] = spoken

    for txt in raw_texts:
        # Giống index.html: đổi Lucie -> Lu Xi, Lucas -> Lu Cát rồi tách câu Karaoke
        t_read = str(txt).replace("Lucie", "Lu Xi").replace("Lucas", "Lu Cát").strip()
        sentences = [m.group(0).strip() for m in TACH_CAU_RE.finditer(t_read) if m.group(0).strip()]
        if not sentences:
            sentences = [t_read]
        for sent in sentences:
            # Và giống giong-noi.js: cắt tiếp theo CAT_RE
            parts = CAT_RE.split(sent)
            for p in parts:
                register_piece(p)
        # Đăng ký luôn các phần cắt trực tiếp từ cả đoạn (phòng docNhanh đọc nguyên đoạn)
        for p in CAT_RE.split(t_read):
            register_piece(p)

    return phrases


async def synth_one(sem: asyncio.Semaphore, h: str, text: str, dst: str) -> bool:
    tmp = dst + ".tmp"
    async with sem:
        for attempt in range(3):
            try:
                comm = edge_tts.Communicate(text=text, voice=VOICE_VI, rate=RATE_VI)
                await comm.save(tmp)
                if os.path.exists(tmp) and os.path.getsize(tmp) > 400:
                    os.replace(tmp, dst)
                    return True
            except Exception as exc:
                if attempt == 2:
                    print(f"[WARN] Loi sinh {h}: {exc}")
                await asyncio.sleep(1.2 * (attempt + 1))
        if os.path.exists(tmp):
            try:
                os.remove(tmp)
            except OSError:
                pass
        return False


async def main_async():
    os.makedirs(GIONG_DIR, exist_ok=True)
    stories = load_stories_via_node()
    print(f"Da nap {len(stories)} truyen co tich & ngu ngon.")
    phrases = collect_phrases(stories)
    print(f"Tong so cau/ve can giong Hoai My MP3: {len(phrases)}")

    missing = []
    already = 0
    for h, txt in phrases.items():
        fp = os.path.join(GIONG_DIR, f"{h}.mp3")
        if os.path.exists(fp) and os.path.getsize(fp) > 400:
            already += 1
        else:
            missing.append((h, txt, fp))

    print(f"Da co san: {already} | Can sinh moi: {len(missing)}")
    batch = missing[:MAX_NEW_PER_RUN]
    sem = asyncio.Semaphore(CONCURRENCY)
    done_ok = 0

    if batch:
        tasks = [synth_one(sem, h, txt, fp) for (h, txt, fp) in batch]
        results = await asyncio.gather(*tasks)
        done_ok = sum(1 for r in results if r)
        print(f"Da sinh thanh cong {done_ok}/{len(batch)} tep MP3 Hoai My moi.")

    # Cap nhat danh-sach.json (hop nhat toan bo ma .mp3 hien co trong thu muc giong/)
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

    sorted_list = sorted(existing)
    with open(DANH_SACH_PATH, "w", encoding="utf-8") as f:
        json.dump(sorted_list, f, ensure_ascii=False)

    # Cap nhat trang thai giong MP3 de Rap Ke Chuyen hien thi
    da_co_sau = sum(
        1
        for h in phrases
        if os.path.exists(os.path.join(GIONG_DIR, f"{h}.mp3"))
        and os.path.getsize(os.path.join(GIONG_DIR, f"{h}.mp3")) > 400
    )
    status = {
        "so_truyen": len(stories),
        "tong": len(phrases),
        "da_co": da_co_sau,
        "giong": VOICE_VI,
        "cap_nhat": datetime.datetime.utcnow().strftime("%Y-%m-%d %H:%M UTC"),
    }
    with open(TRANG_THAI_PATH, "w", encoding="utf-8") as f:
        json.dump(status, f, ensure_ascii=False, indent=2)
    print(f"Hoan tat! Hoai My MP3 dat {da_co_sau}/{len(phrases)} cau cho {len(stories)} truyen.")


if __name__ == "__main__":
    asyncio.run(main_async())
