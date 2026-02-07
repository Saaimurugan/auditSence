@echo off
echo ========================================
echo Audit Sense - Installation Script
echo ========================================
echo.

echo Installing root dependencies...
call npm install
if %errorlevel% neq 0 goto :error

echo.
echo Installing server dependencies...
cd server
call npm install
if %errorlevel% neq 0 goto :error

echo.
echo Installing client dependencies...
cd ..\client
call npm install
if %errorlevel% neq 0 goto :error

echo.
echo Setting up database...
cd ..\server
call npm run seed
if %errorlevel% neq 0 goto :error

cd ..

echo.
echo ========================================
echo Installation Complete!
echo ========================================
echo.
echo Default Admin Credentials:
echo User ID: ADMIN001
echo Password: kbsdkljjbsd234
echo.
echo To start the application:
echo   npm run dev
echo.
echo Frontend: http://localhost:5173
echo Backend:  http://localhost:3000
echo.
pause
exit /b 0

:error
echo.
echo ========================================
echo Installation Failed!
echo ========================================
echo Please check the error messages above.
pause
exit /b 1
