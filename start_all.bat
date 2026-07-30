@echo off
echo ==============================================================================
echo  SMART NARMADA CANAL WATER DISTRIBUTION ^& EQUITY MONITORING SYSTEM
echo ==============================================================================
echo Launching Backend Server, Python AI Agent Service, and React Frontend...
echo.

start "Narmada Backend Server (Port 5000)" cmd /k "%~dp0start_backend.bat"
start "Narmada AI Services (Port 8000)" cmd /k "%~dp0start_ai_service.bat"
start "Narmada React Frontend (Port 3000)" cmd /k "%~dp0start_frontend.bat"

echo All services are starting up in separate terminal windows.
echo Frontend UI available at http://localhost:3000
echo Backend API available at http://localhost:5000
echo Python AI Agent Service available at http://localhost:8000
echo.
