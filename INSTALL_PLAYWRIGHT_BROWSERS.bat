@echo off
setlocal
cd /d "%~dp0"
echo Installing Playwright browsers (optional fallback)...
call npx playwright install chromium firefox
pause
