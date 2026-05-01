@echo off
echo Starting AI Meal Planner Optimization...
echo.
echo Starting Backend in new window...
start "Backend Server" cmd /k "cd backend && python -m venv venv && call venv\Scripts\activate && pip install -r requirements.txt && python seed_recipes.py && uvicorn app.main:app --reload --host 0.0.0.0 --port 8000"
timeout /t 5 /nobreak >nul
echo.
echo Starting Frontend in new window...
start "Frontend Server" cmd /k "npm install && npm run dev"
echo.
echo Both servers are starting...
echo Backend: http://localhost:8000
echo Frontend: http://localhost:3000
echo.
pause

