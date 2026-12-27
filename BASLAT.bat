@echo off
chcp 65001 >nul
title Roze Danismanlik
cd /d "%~dp0"
where node >nul 2>nul
if errorlevel 1 (
  echo Node.js bulunamadi. https://nodejs.org adresinden LTS surumunu kurun.
  pause
  exit /b 1
)
node -e "const [a,b]=process.versions.node.split(String.fromCharCode(46)).map(Number);process.exit(a>20||(a===20&&b>=9)?0:1)"
if errorlevel 1 (
  echo Node.js surumunuz eski. https://nodejs.org adresinden LTS surumunu kurun.
  pause
  exit /b 1
)
if not exist node_modules\next (
  echo Ilk acilis: gerekli parcalar indiriliyor, birkac dakika surebilir...
  call npm install --no-fund --no-audit
)
call npm run yerel
pause
