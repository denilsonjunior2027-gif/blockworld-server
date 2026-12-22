@echo off
cd /d "%~dp0"
if not exist node_modules\express (call npm install)
if not exist node_modules\express (echo Falha ao instalar dependencias. & pause & exit /b 1)
if not exist dist\index.html (call npm run build)
node launcher.mjs
if errorlevel 1 pause
