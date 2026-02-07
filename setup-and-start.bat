@echo off
echo ========================================
echo Audit Sense - Setup and Start
echo ========================================
echo.

echo Step 1: Checking if database exists...
if exist server\database.sqlite (
    echo Database found!
    echo.
    choice /C YN /M "Do you want to reset the database (Y/N)"
    if errorlevel 2 goto skip_seed
    if errorlevel 1 goto do_seed
) else (
    echo Database not found. Creating...
    goto do_seed
)

:do_seed
echo.
echo Step 2: Seeding database...
cd server
node scripts\seed.js
if errorlevel 1 (
    echo ERROR: Failed to seed database
    pause
    exit /b 1
)
cd ..
echo Database seeded successfully!
echo.
echo Default Credentials:
echo   Organization: AuditSense
echo   User ID: ADMIN001
echo   Password: kbsdkljjbsd234
echo   Auth Code: 123456 (any 6 digits)
echo.
goto start_app

:skip_seed
echo Skipping database reset...
echo.

:start_app
echo Step 3: Starting application...
echo.
echo Frontend: http://localhost:5173
echo Backend:  http://localhost:5000
echo.
echo Press Ctrl+C to stop the servers
echo.
npm run dev
