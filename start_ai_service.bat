@echo off
echo =========================================================
echo  Starting Smart Narmada Canal AI Service (Port 8000)
echo  (Powered by IBM watsonx.ai & Granite 4-h Small)
echo =========================================================
cd /d "%~dp0ai_services"
"C:\Users\sathi\AppData\Local\Programs\Python\Python312\python.exe" -m uvicorn main:app --host 0.0.0.0 --port 8000 --reload
pause
