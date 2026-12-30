// Script tự động vẽ ảnh bằng nhiều tài khoản Gemini Pro (0 token điều khiển, 0 phí API)
// Tự chuyển ảnh sang .webp ngay trong trình duyệt (không cần cài Pillow trên Python).

import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(__dirname, "..");
const BASE_PROFILE_DIR = process.env.GEMINI_PROFILE_DIR || "C:\\GeminiAutoProfile";
const MAX_ANH_MOI_LUOT = Number(process.env.MAX_ANH_MOI_LUOT || 20);

function ghiLog(msg) {
  const ts = new Date().toLocaleString("vi-VN");
  console.log(`[${ts}] ${msg}`);
}

async function chuyenSangWebpBangTrinhDuyet(page, rawBuffer, destWebp) {
  fs.mkdirSync(path.dirname(destWebp), { recursive: true });
  const b64In = rawBuffer.toString("base64");
  const webpDataUrl = await page.evaluate(async (b64) => {
    const img = new Image();
    img.src = "data:image/png;base64," + b64;
    await new Promise((res, rej) => {
      img.onload = res;
      img.onerror = rej;
    });
    const maxSide = 1024;
    let w = img.naturalWidth || 800;
    let h = img.naturalHeight || 800;
    if (w > maxSide || h > maxSide) {
      const ratio = Math.min(maxSide / w, maxSide / h);
      w = Math.round(w * ratio);
      h = Math.round(h * ratio);
    }
    const canvas = document.createElement("canvas");
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, w, h);
    return canvas.toDataURL("image/webp", 0.86);
  }, b64In);

  const b64Out = webpDataUrl.split(",")[1];
  fs.writeFileSync(destWebp, Buffer.from(b64Out, "base64"));
}

function layDanhSachTaiKhoan() {
  fs.mkdirSync(BASE_PROFILE_DIR, { recursive: true });
  const dirs = fs
    .readdirSync(BASE_PROFILE_DIR, { withFileTypes: true })
    .filter((d) => d.isDirectory() && /^acc\d+$/i.test(d.name))
    .map((d) => d.name)
    .sort();
  if (dirs.length === 0) {
    const macDinh = path.join(BASE_PROFILE_DIR, "acc1");
    fs.mkdirSync(macDinh, { recursive: true });
    return [macDinh];
  }
  return dirs.map((name) => path.join(BASE_PROFILE_DIR, name));
}

function timViecVeConThieu() {
  const viec = [];
  const nhanVatMau = path.join(ROOT, "games", "sach-truyen", "anh", "nhan-vat.webp");
  const coMauNhanVat = fs.existsSync(nhanVatMau);

  const gamesDir = path.join(ROOT, "games");
  if (fs.existsSync(gamesDir)) {
    for (const tenGame of fs.readdirSync(gamesDir)) {
      const anhNguonPath = path.join(gamesDir, tenGame, "anh-nguon.json");
      if (!fs.existsSync(anhNguonPath)) continue;
      try {
        const data = JSON.parse(fs.readFileSync(anhNguonPath, "utf-8"));
        for (const [ma, info] of Object.entries(data)) {
          if (!info || typeof info !== "object" || !info.ai) continue;
          const dest = path.join(gamesDir, tenGame, "anh", `${ma}.webp`);
          if (fs.existsSync(dest) && fs.statSync(dest).size > 1000) continue;
          viec.push({
            ma: `${tenGame}/${ma}`,
            dest,
            prompt: `Create a bright, cheerful, child-friendly 3D storybook illustration (no text, no watermark): ${info.ai}`,
            refImage: null,
          });
        }
      } catch (e) {
        ghiLog(`Lỗi đọc ${anhNguonPath}: ${e.message}`);
      }
    }
  }

  const truyenDir = path.join(ROOT, "games", "sach-truyen", "truyen");
  const truyenAnhDir = path.join(ROOT, "games", "sach-truyen", "anh");
  if (fs.existsSync(truyenDir)) {
    for (const file of fs.readdirSync(truyenDir)) {
      if (!file.endsWith(".json") || file === "danh-sach.json") continue;
      const maTruyen = file.replace(/\.json$/, "");
      try {
        const tr = JSON.parse(fs.readFileSync(path.join(truyenDir, file), "utf-8"));
        const biaDest = path.join(truyenAnhDir, `${maTruyen}-bia.webp`);
        if (!fs.existsSync(biaDest)) {
          const moTaBia = tr.mo_ta_bia || tr.tieu_de || maTruyen;
          viec.push({
            ma: `${maTruyen}-bia`,
            dest: biaDest,
            prompt:
              `Warm Pixar-style children's book cover illustration (no text on image). Characters based on the attached reference sheet: ONLY older sister Lucie wears pink glasses; younger brother Lucas NEVER wears glasses; never draw Lucas twice. Scene: ${moTaBia}`,
            refImage: coMauNhanVat ? nhanVatMau : null,
          });
        }
        const trangs = Array.isArray(tr.trang) ? tr.trang : Array.isArray(tr.cac_trang) ? tr.cac_trang : [];
        trangs.forEach((p, idx) => {
          const soTrang = idx + 1;
          const pDest = path.join(truyenAnhDir, `${maTruyen}-${soTrang}.webp`);
          if (fs.existsSync(pDest)) return;
          const moTa = p.mo_ta_anh || p.anh_mo_ta || p.noi_dung || tr.tieu_de || "";
          if (!moTa) return;
          viec.push({
            ma: `${maTruyen}-${soTrang}`,
            dest: pDest,
            prompt:
              `Warm Pixar-style children's storybook illustration (no text on image). Keep characters consistent with the attached reference sheet: ONLY Lucie wears pink glasses; Lucas NEVER wears glasses; never duplicate Lucas. Scene: ${moTa}`,
            refImage: coMauNhanVat ? nhanVatMau : null,
          });
        });
      } catch (e) {
        ghiLog(`Lỗi đọc truyện ${file}: ${e.message}`);
      }
    }
  }

  return viec;
}

async function moChromeChoProfile(chromium, profilePath) {
  for (const lockName of ["SingletonLock", "SingletonCookie"]) {
    fs.rmSync(path.join(profilePath, lockName), { force: true });
  }
  const opts = {
    headless: false,
    acceptDownloads: true,
    viewport: { width: 1280, height: 860 },
  };
  try {
    return await chromium.launchPersistentContext(profilePath, { ...opts, channel: "chrome" });
  } catch {
    ghiLog("Chrome hệ thống gặp lỗi, tự chuyển sang Chromium sạch của Playwright...");
    return await chromium.launchPersistentContext(profilePath, opts);
  }
}

async function kiemTraHetLuot(page) {
  const bodyText = await page.locator("body").innerText().catch(() => "");
  return /(reached your limit|image generation limit|try again later|giới hạn|hết lượt|tối đa)/i.test(bodyText);
}

async function veBangNhieuTaiKhoan() {
  const danhSach = timViecVeConThieu();
  if (danhSach.length === 0) {
    ghiLog("Tất cả ảnh game và truyện đều đã đủ.");
    return;
  }

  let chromium;
  try {
    ({ chromium } = await import("playwright"));
  } catch {
    ghiLog("Chưa cài Playwright. Hãy bấm nút [1. Tải kho & Cài đặt (1 lần)] trước.");
    process.exit(1);
  }

  const taiKhoanList = layDanhSachTaiKhoan();
  const canVe = danhSach.slice(0, MAX_ANH_MOI_LUOT);

  let idxViec = 0;

  for (const profilePath of taiKhoanList) {
    if (idxViec >= canVe.length) break;
    const tenAcc = path.basename(profilePath);
    ghiLog(`=== Đang dùng tài khoản [${tenAcc}] ===`);

    let context;
    try {
      context = await moChromeChoProfile(chromium, profilePath);
      const page = context.pages()[0] || (await context.newPage());

      while (idxViec < canVe.length) {
        const item = canVe[idxViec];
        ghiLog(`[${tenAcc}] Đang vẽ ${item.ma}...`);
        await page.goto("https://gemini.google.com/app", { waitUntil: "domcontentloaded", timeout: 45000 });
        await page.waitForTimeout(2500);

        const daDangNhap = await page.locator('div[contenteditable="true"], textarea').first().isVisible().catch(() => false);
        if (!daDangNhap) {
          ghiLog(`[${tenAcc}] Chưa đăng nhập — chuyển sang tài khoản tiếp theo.`);
          break;
        }

        if (item.refImage && fs.existsSync(item.refImage)) {
          const fileInput = page.locator('input[type="file"]').first();
          if (await fileInput.count()) {
            await fileInput.setInputFiles(item.refImage);
            await page.waitForTimeout(2000);
          }
        }

        const oNhap = page.locator('div[contenteditable="true"], textarea').first();
        await oNhap.click();
        await oNhap.fill(item.prompt);
        await page.waitForTimeout(600);
        await page.keyboard.press("Enter");

        const imgLocator = page.locator('img[src*="googleusercontent"], img[alt*="Generated"]').last();
        try {
          await imgLocator.waitFor({ state: "visible", timeout: 85000 });
        } catch {
          if (await kiemTraHetLuot(page)) {
            ghiLog(`[${tenAcc}] Đã hết lượt vẽ ảnh! Tự động đổi sang tài khoản kế tiếp...`);
            break;
          }
          ghiLog(`[${tenAcc}] Quá thời gian chờ ảnh cho ${item.ma}, chuyển tài khoản thử lại...`);
          break;
        }

        await page.waitForTimeout(2500);
        let rawBuffer = null;
        const downloadBtn = page.locator('button[aria-label*="Download"], button[aria-label*="Tải"]').last();
        if (await downloadBtn.isVisible().catch(() => false)) {
          const [download] = await Promise.all([
            page.waitForEvent("download", { timeout: 25000 }),
            downloadBtn.click(),
          ]);
          const dlPath = await download.path();
          if (dlPath) rawBuffer = fs.readFileSync(dlPath);
        }
        if (!rawBuffer) {
          const src = await imgLocator.getAttribute("src");
          if (!src) throw new Error("Không lấy được ảnh.");
          const res = await page.request.get(src);
          rawBuffer = await res.body();
        }

        await chuyenSangWebpBangTrinhDuyet(page, rawBuffer, item.dest);
        ghiLog(`[${tenAcc}] Xong ảnh: ${path.relative(ROOT, item.dest)}`);
        idxViec += 1;
        await page.waitForTimeout(8000);
      }
    } catch (err) {
      ghiLog(`[${tenAcc}] Lỗi: ${err.message} — chuyển tài khoản tiếp theo.`);
    } finally {
      if (context) await context.close().catch(() => {});
    }
  }
}

veBangNhieuTaiKhoan();
