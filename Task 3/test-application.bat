@echo off
echo ========================================
echo    Smart Scheduler Application Tester
echo ========================================
echo.

echo Step 1: Starting Backend Server...
start "Backend Server" cmd /k "cd /d %~dp0 && node server.js"

echo.
echo Waiting 5 seconds for backend to start...
timeout /t 5 /nobreak >nul

echo.
echo Step 2: Testing API with PowerShell...
powershell -ExecutionPolicy Bypass -File "test-api.ps1"

echo.
echo Step 3: Starting Frontend Server...
start "Frontend Server" cmd /k "cd /d %~dp0frontend && npm run dev"

echo.
echo ========================================
echo    Testing Complete!
echo ========================================
echo.
echo Backend: http://localhost:3000
echo Frontend: http://localhost:3001
echo.
echo Manual Testing Steps:
echo 1. Open http://localhost:3001 in your browser
echo 2. Verify the UI loads correctly
echo 3. Try adding/removing tasks
echo 4. Click "Schedule Tasks" to test the algorithm
echo 5. Check mobile responsiveness (F12 -> Mobile view)
echo.
echo Press any key to exit...
pause >nul
