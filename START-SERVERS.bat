@echo off
title AI Meal Planner - Server Startup
color 0A
echo ========================================
echo   AI Meal Planner Optimization
echo   Starting Backend and Frontend Servers
echo ========================================
echo.

REM Check if Python is available
python --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Python is not installed or not in PATH
    echo Please install Python 3.11+ and try again
    pause
    exit /b 1
)

REM Check if Node.js is available
node --version >nul 2>&1
if errorlevel 1 (
    echo ERROR: Node.js is not installed or not in PATH
    echo Please install Node.js 20+ and try again
    pause
    exit /b 1
)

echo [1/4] Checking backend dependencies...
cd backend
if not exist venv (
    echo Creating virtual environment...
    python -m venv venv
)
call venv\Scripts\activate.bat
pip install -q -r requirements.txt
cd ..

echo [2/4] Seeding database...
cd backend
python seed_recipes.py
cd ..

echo [3/4] Starting Backend Server (port 8000)...
start "Backend Server" cmd /k "cd /d %~dp0backend && call venv\Scripts\activate.bat && python -m uvicorn app.main:app --reload --host 0.0.0.0 --port 8000"

echo [4/4] Starting Frontend Server (port 3000)...
timeout /t 2 /nobreak >nul
start "Frontend Server" cmd /k "cd /d %~dp0 && npm run dev"

echo.
echo ========================================
echo   Servers are starting!
echo ========================================
echo.
echo   Backend API:  http://localhost:8000
echo   API Docs:     http://localhost:8000/docs
echo   Frontend:     http://localhost:3000
echo.
echo   Two new windows have opened for the servers.
echo   Keep them open while using the application.
echo.
echo   Press any key to close this window...
pause >nul

