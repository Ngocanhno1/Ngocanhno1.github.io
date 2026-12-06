@echo off
chcp 65001 >nul
title Bot Telegram Lucie Lucas
cd /d "%~dp0.."
git pull --rebase --autostash origin main
python scripts\bot_telegram.py
pause
