"""Làm clip hoạt hình lặp lại liền mạch (không giật ở chỗ quay về đầu) và nén chuẩn TV LG / iPhone.
Cách làm: hòa mờ 0,8 giây cuối clip vào 0,8 giây đầu, nên khung cuối trùng khung đầu khi phát lặp.
Dùng: python tools/lap_muot_video.py vao.mp4 ra.mp4 [--rong 1280] [--crf 22]"""
import re, subprocess, sys, shutil

def thoi_luong(ff, f):
    err = subprocess.run([ff, "-hide_banner", "-i", f], capture_output=True, text=True).stderr
    m = re.search(r"Duration: (\d+):(\d+):([\d.]+)", err)
    return int(m[1]) * 3600 + int(m[2]) * 60 + float(m[3])

def lap_muot(vao, ra, rong=1280, crf=22, mo=0.8, ff=None):
    ff = ff or shutil.which("ffmpeg") or "ffmpeg"
    d = thoi_luong(ff, vao)
    co_ban = f"scale='min({rong},iw)':-2:flags=lanczos,fps=24,format=yuv420p,setsar=1"
    if d >= 3 * mo + 1:
        loc = (f"[0:v]{co_ban},split[a][b];[a]trim=start={mo},setpts=PTS-STARTPTS[a1];"
               f"[b]trim=end={mo},setpts=PTS-STARTPTS[b1];"
               f"[a1][b1]xfade=transition=fade:duration={mo}:offset={d - 2 * mo:.3f},format=yuv420p[v]")
        vf = ["-filter_complex", loc, "-map", "[v]"]
    else:
        vf = ["-vf", co_ban]
    subprocess.run([ff, "-y", "-loglevel", "error", "-i", vao, *vf, "-c:v", "libx264", "-profile:v", "main",
                    "-level", "3.1", "-preset", "slow", "-crf", str(crf), "-g", "48", "-an",
                    "-movflags", "+faststart", ra], check=True)

if __name__ == "__main__":
    a = sys.argv[1:]
    rong = int(a[a.index("--rong") + 1]) if "--rong" in a else 1280
    crf = int(a[a.index("--crf") + 1]) if "--crf" in a else 22
    lap_muot(a[0], a[1], rong, crf)
