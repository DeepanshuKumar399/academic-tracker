@echo off
echo 🚀 Starting Academic Tracker for Mobile Access...
echo.

echo 📱 Step 1: Starting Backend Server...
start "Backend Server" cmd /k "cd /d %~dp0 && node server.js"
timeout /t 3 /nobreak >nul

echo 🌐 Step 2: Starting Frontend Server...
cd frontend
start "Frontend Server" cmd /k "npm start"
timeout /t 5 /nobreak >nul

echo.
echo ✅ Academic Tracker is now running!
echo.
echo 📱 TO INSTALL ON MOBILE:
echo 1. Connect phone to same WiFi as this computer
echo 2. Find your computer's IP address
echo 3. On phone, open browser and go to: http://YOUR_IP:3000
echo 4. Tap menu → "Add to Home Screen"
echo.
echo 🔍 To find your IP address:
ipconfig | findstr "IPv4"
echo.
echo 📖 For detailed instructions, see MOBILE_INSTALL.md
pause