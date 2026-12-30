@echo off
chcp 65001 >nul
echo ====================================================
echo  DANG NHAP NHIEU TAI KHOAN GEMINI PRO (1 DEN 5)
echo ====================================================
echo.
set /p ACC_NUM="Nhap so tai khoan muon dang nhap (1, 2, 3, 4 hoac 5): "
if "%ACC_NUM%"=="" set "ACC_NUM=1"

set "PROFILE=C:\GeminiAutoProfile\acc%ACC_NUM%"
if not exist "%PROFILE%" mkdir "%PROFILE%"

:: Xoa file khoa neu Chrome truoc do bi treo
del /f /q "%PROFILE%\SingletonLock" >nul 2>nul
del /f /q "%PROFILE%\SingletonCookie" >nul 2>nul

set "CHROME="
if exist "%ProgramFiles%\Google\Chrome\Application\chrome.exe" set "CHROME=%ProgramFiles%\Google\Chrome\Application\chrome.exe"
if not defined CHROME if exist "%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe" set "CHROME=%ProgramFiles(x86)%\Google\Chrome\Application\chrome.exe"
if not defined CHROME if exist "%LocalAppData%\Google\Chrome\Application\chrome.exe" set "CHROME=%LocalAppData%\Google\Chrome\Application\chrome.exe"

if defined CHROME (
    echo Dang mo Chrome cho tai khoan acc%ACC_NUM%...
    start "" "%CHROME%" --user-data-dir="%PROFILE%" --no-first-run "https://gemini.google.com/app"
) else (
    echo Khong thay Chrome he thong, dang mo trinh duyet Chromium sach cho acc%ACC_NUM%...
    cd /d "%~dp0"
    start "" npx playwright open --browser=chromium --user-data-dir="%PROFILE%" "https://gemini.google.com/app"
)
echo.
echo Sau khi dang nhap xong Gemini Pro cho acc%ACC_NUM%, anh dong cua so trinh duyet lai.
echo Muon them tai khoan khac (vi du acc2, acc3...), anh chay lai tep nay va nhap so tiep theo.
pause
