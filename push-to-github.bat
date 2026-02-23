@echo off
REM ============================================================
REM Student Management System - GitHub Push Script
REM ============================================================
REM This script pushes the project to GitHub using Node.js
REM ============================================================

title Student Management - GitHub Push
color 0A

cls
echo.
echo ╔══════════════════════════════════════════════════════════════╗
echo ║                                                              ║
echo ║        🚀 STUDENT MANAGEMENT SYSTEM - GITHUB PUSHER 🚀       ║
echo ║                                                              ║
echo ╚══════════════════════════════════════════════════════════════╝
echo.

REM Check if Node.js is installed
echo Checking for Node.js...
node --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] Node.js is not installed
    echo.
    echo Please install Node.js first:
    echo   - Download from: https://nodejs.org/
    echo   - Or run: git-installer.exe (includes Node.js)
    echo.
    pause
    exit /b 1
)

echo [OK] Node.js found
echo.

REM Check if npm is installed
echo Checking for npm...
npm --version >nul 2>&1
if errorlevel 1 (
    echo [ERROR] npm is not installed
    echo.
    pause
    exit /b 1
)

echo [OK] npm found
echo.

REM Run the Node.js push script
echo Running GitHub push script...
echo.
node push-to-github.js

if errorlevel 1 (
    echo.
    echo [ERROR] Push failed
    echo.
    echo Troubleshooting tips:
    echo   1. Make sure Git is installed
    echo   2. Run git-installer.exe if Git is not installed
    echo   3. Restart Command Prompt after installing Git
    echo   4. Check your internet connection
    echo   5. Use Personal Access Token for authentication
    echo.
    pause
    exit /b 1
)

echo.
echo [SUCCESS] Code pushed to GitHub!
echo.
pause
exit /b 0
