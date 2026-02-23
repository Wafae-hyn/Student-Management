@echo off
REM Student Management - Git Setup and Push Script for Windows
REM Run this batch file to initialize git and push to GitHub

cls
echo ==================================
echo Student Management System
echo Git Setup and GitHub Push
echo ==================================
echo.

REM Check if git is installed
where git >nul 2>nul
if %errorlevel% neq 0 (
    echo [ERROR] Git is not installed or not in PATH
    echo Please install Git from: https://git-scm.com/download/win
    echo.
    pause
    exit /b 1
)

REM Initialize git repository
echo [1/5] Initializing git repository...
git init
git config user.email "w.elhayouni@esisa.ac.ma"
git config user.name "Wafae El Hayouni"
if %errorlevel% neq 0 goto :error

REM Add all files
echo [2/5] Adding files to git...
git add .
if %errorlevel% neq 0 goto :error

REM Create initial commit
echo [3/5] Creating initial commit...
git commit -m "Initial commit: Student Management System - Next.js, NextAuth, SQLite, Vercel ready"
if %errorlevel% neq 0 goto :error

REM Add remote origin
echo [4/5] Adding GitHub remote...
git remote add origin https://github.com/Wafae-hyn/Student-Management.git
if %errorlevel% neq 0 goto :error

REM Push to GitHub
echo [5/5] Pushing to GitHub...
git branch -M main
git push -u origin main
if %errorlevel% neq 0 goto :error

echo.
echo [SUCCESS] Repository pushed to GitHub!
echo Repository: https://github.com/Wafae-hyn/Student-Management.git
echo.
pause
exit /b 0

:error
echo.
echo [ERROR] An error occurred during git operations
echo Please make sure you have:
echo  - Git installed and in PATH
echo  - Internet connection
echo  - GitHub repository created
echo.
pause
exit /b 1
