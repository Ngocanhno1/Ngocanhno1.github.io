@echo off
chcp 65001 >nul
title Dang Nhap Cac Tai Khoan Gemini Pro Web (Chi Lam 1 Lan)
set PROFILES_DIR=C:\GeminiAutoVideo\Profiles
if not exist "%PROFILES_DIR%" mkdir "%PROFILES_DIR%"

set CHROME_EXE=chrome.exe
if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" set "CHROME_EXE=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if exist "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" set "CHROME_EXE=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
if exist "%LocalAppData%\Google\Chrome\Application\chrome.exe" set "CHROME_EXE=%LocalAppData%\Google\Chrome\Application\chrome.exe"

echo Nhap ten profile muon dang nhap (VD: acc1, acc2, acc3, acc4, acc5, acc6...):
set /p ACC=Ten profile (mac dinh acc1): 
if "%ACC%"=="" set ACC=acc1

echo Dang mo Chrome rieng cho [%ACC%]...
echo Hay dang nhap Gmail Pro vao gemini.google.com/app roi tat cua so Chrome do di.
start "" "%CHROME_EXE%" --user-data-dir="%PROFILES_DIR%\%ACC%" "https://gemini.google.com/app"
