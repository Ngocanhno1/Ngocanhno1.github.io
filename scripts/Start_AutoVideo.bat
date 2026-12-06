@echo off
chcp 65001 >nul
title Auto Video AI Gemini Pro Web (Tu Dong Nang Cap V2)
cd /d "%~dp0.."

set PATH=%PATH%;%LOCALAPPDATA%\Microsoft\WinGet\Links;C:\ffmpeg\bin

echo ============================================================
echo   AUTO TAO VIDEO AI GEMINI PRO WEB - TU DONG NANG CAP V2
echo ============================================================
echo [1/3] Tu dong tai ban nang cap moi nhat tu GitHub...
git pull --rebase --autostash origin main

echo [2/3] Kiem tra thu vien Playwright...
python -c "import playwright" 2>nul || (pip install -q playwright imageio-ffmpeg && playwright install chromium)

echo [+] Bat bot Telegram (cua so rieng, da chay thi tu bo qua)...
start "Bot Telegram Lucie Lucas" /min python scripts\bot_telegram.py

echo [3/3] Bat dau xoay vong cac tai khoan Gemini Pro Web...
python scripts\auto_gemini_web_video.py

echo.
echo Hoan tat phien chay! Tu dong dong sau 10 giay...
timeout /t 10 >nul
