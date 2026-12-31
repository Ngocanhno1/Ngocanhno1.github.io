"""Đọc lại TOÀN BỘ giọng game và truyện bằng edge-tts (giọng Hoài My), thay giọng VieNeu bị ngắt quãng.
Dùng lại đúng cách gom câu của tools/doc_giong.py (cùng mã file), chia nhiều máy: MANH=<i> SO_MANH=<n>.
Bỏ qua câu truyện đã đọc bằng Gemini (giong-gemini/da-doc.json). Nhớ tiến độ ở games/anh-chung/giong/edge-xong-<i>.txt."""
import asyncio, glob, json, os, re, sys, types
sys.path.insert(0, os.path.dirname(__file__))
import doc_giong as G

MANH, SO = int(os.environ.get("MANH", "0")), int(os.environ.get("SO_MANH", "1"))
GIONG = "vi-VN-HoaiMyNeural"
try:   # câu tiếng Anh trong hộp hỏi đáp: giọng Mỹ, đọc chậm cho trẻ
    CAU_ANH = set(json.load(open("games/anh-chung/cau-doc-anh.json", encoding="utf-8")))
except Exception:
    CAU_ANH = set()
SO_FILE = f"{G.RA}/edge-xong-{MANH}.txt"
xong = set()
for _f in glob.glob(f"{G.RA}/edge-xong-*.txt"):   # gộp sổ của mọi mảng: câu nào Hoài My đã đọc thì không đọc lại
    xong.update(open(_f).read().split())
# 05/12 (Claude): câu nào file mp3 hiện vẫn đúng y bản VieNeu cũ (so mã git của file) thì coi là CHƯA đọc Hoài My,
# kể cả khi sổ ghi đã đọc — tự chữa trường hợp các máy song song từng đè bản cũ lên nhau.
def _ma_git(path):
    import hashlib
    b = open(path, "rb").read()
    return hashlib.sha1(b"blob %d\0" % len(b) + b).hexdigest()
try:
    _cu = json.load(open(f"{G.RA}/vieneu-cu.json"))
    con = {k for k, h in _cu.items() if os.path.exists(f"{G.RA}/{k}.mp3") and _ma_git(f"{G.RA}/{k}.mp3") == h}
    xong -= con
    print(f"Còn {len(con)} câu đang là giọng VieNeu cũ", flush=True)
except Exception as e:
    print("không đọc được sổ VieNeu cũ", e)
try:
    cau = json.load(open("giong-gemini/cau.json", encoding="utf-8"))
    for m in json.load(open("giong-gemini/da-doc.json")):
        xong.update(k for k, _ in cau.get(m, []))
except Exception as e:
    print("không đọc được sổ Gemini", e)


class EdgeTTS:
    def infer(self, text, voice=None):
        return text

    def save(self, text, path):
        import edge_tts
        for lan in range(4):
            try:
                anh = os.path.basename(path)[:-4] in CAU_ANH
                asyncio.run(edge_tts.Communicate(text, "en-US-JennyNeural" if anh else GIONG, rate="-12%" if anh else "-5%").save("/tmp/c.mp3"))
                os.replace("/tmp/c.mp3", path); return
            except Exception as e:
                print("  thử lại", lan, e, flush=True); import time; time.sleep(3 * (lan + 1))
        raise RuntimeError("edge-tts lỗi")


m = types.ModuleType("vieneu"); m.Vieneu = EdgeTTS; sys.modules["vieneu"] = m
G.GIONG_PHU = []          # chỉ một giọng chính
ffmpeg_goc = G.subprocess.run


MOI = []   # các file mp3 chính máy này vừa đọc (chỉ đẩy đúng các file này)


def run_moi(cmd, *a, **k):   # bước đổi wav->mp3 của doc_giong: ta đã có mp3, chỉ chuẩn hóa lại
    if isinstance(cmd, list) and cmd[:1] == ["ffmpeg"] and "/tmp/c.wav" in cmd:
        out = cmd[-1]
        r = ffmpeg_goc(["ffmpeg", "-loglevel", "error", "-y", "-i", out, "-ac", "1", "-ar", "24000", "-b:a", "48k", "/tmp/d.mp3"], check=True)
        os.replace("/tmp/d.mp3", out)
        k_ = os.path.basename(out)[:-4]; xong.add(k_); MOI.append(out)
        with open(SO_FILE, "a") as f: f.write(k_ + "\n")
        return r
    return ffmpeg_goc(cmd, *a, **k)


G.subprocess.run = run_moi
# coi như "chưa có" mọi câu thuộc mảnh này mà edge chưa đọc; câu mảnh khác coi như đã có
nguon = open(G.__file__, encoding="utf-8").read()
nguon = nguon.replace('co = {f[:-4] for f in os.listdir(thu) if f.endswith(".mp3")}',
                      'co = {k for k in ds if k in XONG or int(k, 16) % SO_MANH != MANH}')
nguon = nguon.replace('tts.save(wav, "/tmp/c.wav")', 'tts.save(wav, f"{thu}/{k}.mp3")')
nguon = re.sub(r'^GIONG_PHU = .*$', 'GIONG_PHU = []', nguon, flags=re.M)   # sửa 05/12: regex cũ nuốt cả dòng RA khi có chú thích
# 05/12 (Claude): khi lưu chỉ thêm đúng file máy này đọc + sổ của mảng mình. Bản cũ "git add cả thư mục" làm
# 6 máy chạy song song đè bản cũ của mình lên file máy khác vừa đọc (giọng Hoài My bị trả về VieNeu).
nguon = nguon.replace('subprocess.run(["git", "add", "--ignore-removal", RA])',
                      'subprocess.run(["git", "add", "--", f"{RA}/danh-sach.json", SO_FILE, *MOI])')
nguon = nguon.replace('Giọng VieNeu', 'Giọng Hoài My').replace('if __name__ == "__main__":\n    main()', '')
assert 'MOI])' in nguon, 'không gắn được lệnh lưu riêng từng mảng'
ns = vars(G); ns.update(XONG=xong, SO_MANH=SO, MANH=MANH, MOI=MOI, SO_FILE=SO_FILE)
exec(compile(nguon, G.__file__, "exec"), ns)
ns["subprocess"].run = run_moi
ns["main"]()
