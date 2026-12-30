@echo off
chcp 65001 >nul
cd /d "%~dp0\.."
echo ====================================================
echo  CAI DAT XUONG TU DONG HOA 0-TOKEN (CHAY 1 LAN)
echo ====================================================
echo.

where git >nul 2>nul || (echo [LOI] Chua cai Git! Tai tai https://git-scm.com/download/win & pause & exit /b 1)
where python >nul 2>nul || (echo [LOI] Chua cai Python! Tai tai https://www.python.org/downloads/ & pause & exit /b 1)
where node >nul 2>nul || (echo [LOI] Chua cai Node.js! Tai tai https://nodejs.org/ & pause & exit /b 1)

echo [1/5] Cai thu vien Pillow cho Python...
python -m pip install --upgrade pillow

echo [2/5] Cai thu vien Playwright cho Node.js...
cd /d "%~dp0"
if not exist package.json npm init -y >nul
npm install playwright

echo [3/5] Cai trinh duyet Chromium du phong (tranh loi Chrome bi treo)...
npx playwright install chromium

echo [4/5] Cau hinh tac gia Git...
cd /d "%~dp0\.."
git config user.name "Nguyễn Hoàng Ngọc Anh"
git config user.email "ngocanhbtg88@gmail.com"

echo [5/5] Tao lich chay tu dong tren Windows Task Scheduler (moi 30 phut)...
schtasks /Create /TN "NgocAnh_XuongTuDong_24x7" /TR "\"%~dp0CHAY_NGAY.bat\"" /SC MINUTE /MO 30 /F

echo.
echo ====================================================
echo  XONG! Buoc tiep theo:
echo  1. Bam dup DANG_NHAP_GEMINI.bat de dang nhap acc1, acc2...
echo  2. Bam dup CHAY_NGAY.bat de chay thu ngay lap tuc.
echo ====================================================
pause
