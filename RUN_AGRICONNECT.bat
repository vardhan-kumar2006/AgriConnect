@echo off
title AgriConnect - 3D Smart Agriculture Marketplace
color 0A

echo ========================================================
echo        🌾 AgriConnect - Smart Marketplace Platform 🌾
echo ========================================================
echo.
echo Starting Backend API Server and Frontend Application...
echo.

set "PATH=%PATH%;C:\Program Files\nodejs"

cd /d "%~dp0\server"
start "AgriConnect Backend" cmd /k "node server.js"

timeout /t 2 /nobreak >nul

cd /d "%~dp0\client"
start "AgriConnect Frontend" cmd /k "npm run dev"

timeout /t 3 /nobreak >nul

echo.
echo Opening AgriConnect in your default web browser...
start http://localhost:5173

echo.
echo ========================================================
echo   ✅ AgriConnect is RUNNING!
echo   Frontend: http://localhost:5173
echo   Backend:  http://localhost:5000
echo ========================================================
echo.
pause
