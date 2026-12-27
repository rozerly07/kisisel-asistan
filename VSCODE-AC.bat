@echo off
chcp 65001 >nul
cd /d "%~dp0"
set "KOD=%LOCALAPPDATA%\Programs\Microsoft VS Code\Code.exe"
if not exist "%KOD%" set "KOD=%ProgramFiles%\Microsoft VS Code\Code.exe"
if exist "%KOD%" (
  start "" "%KOD%" "%cd%"
  exit /b 0
)
where code >nul 2>nul
if not errorlevel 1 (
  call code .
  exit /b 0
)
echo Visual Studio Code bulunamadi.
echo VS Code'u acip File - Open Folder ile bu klasoru secin:
echo %cd%
pause
