@echo off
echo =========================================================
echo  Starting Smart Narmada Canal React Web App (Port 3000)
echo =========================================================
cd /d "%~dp0frontend"
"C:\Users\sathi\AppData\Local\Programs\Python\Python312\python.exe" -m http.server 3000
pause
