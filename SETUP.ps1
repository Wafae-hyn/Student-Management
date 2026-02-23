#!/usr/bin/env pwsh

# Student Management System - Installation and Deployment Guide
# This script helps with the complete setup process

Write-Host "╔════════════════════════════════════════════════════════════════════╗" -ForegroundColor Cyan
Write-Host "║                                                                    ║" -ForegroundColor Cyan
Write-Host "║            🎓 STUDENT MANAGEMENT SYSTEM - SETUP GUIDE 🎓           ║" -ForegroundColor Cyan
Write-Host "║                                                                    ║" -ForegroundColor Cyan
Write-Host "║                    Version 1.0.0 | Production Ready                ║" -ForegroundColor Cyan
Write-Host "╚════════════════════════════════════════════════════════════════════╝" -ForegroundColor Cyan
Write-Host ""

# Function to check if command exists
function Test-CommandExists {
    param($command)
    $null = Get-Command $command -ErrorAction SilentlyContinue
    return $?
}

# Function to copy command to clipboard
function Copy-ToClipboard {
    param($text)
    $text | Set-Clipboard
    Write-Host "✓ Copied to clipboard: $text" -ForegroundColor Green
}

Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Yellow
Write-Host "📋 ENVIRONMENTAL CHECKS" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Yellow
Write-Host ""

# Check Node.js
if (Test-CommandExists node) {
    $nodeVersion = node --version
    Write-Host "✅ Node.js: $nodeVersion" -ForegroundColor Green
} else {
    Write-Host "❌ Node.js: NOT INSTALLED" -ForegroundColor Red
    Write-Host "   Download from: https://nodejs.org/" -ForegroundColor Yellow
}

# Check npm
if (Test-CommandExists npm) {
    $npmVersion = npm --version
    Write-Host "✅ npm: $npmVersion" -ForegroundColor Green
} else {
    Write-Host "❌ npm: NOT INSTALLED (comes with Node.js)" -ForegroundColor Red
}

# Check Git
if (Test-CommandExists git) {
    $gitVersion = git --version
    Write-Host "✅ Git: $($gitVersion)" -ForegroundColor Green
} else {
    Write-Host "❌ Git: NOT INSTALLED" -ForegroundColor Red
    Write-Host "   Download from: https://git-scm.com/" -ForegroundColor Yellow
}

Write-Host ""
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Yellow
Write-Host "📚 PROJECT INFORMATION" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Yellow
Write-Host ""
Write-Host "📦 Project: Student Management System" -ForegroundColor White
Write-Host "👤 Author: Wafae El Hayouni" -ForegroundColor White
Write-Host "📧 Email: w.elhayouni@esisa.ac.ma" -ForegroundColor White
Write-Host "🔗 Repository: https://github.com/Wafae-hyn/Student-Management.git" -ForegroundColor White
Write-Host "💻 Framework: Next.js 14 + NextAuth.js + SQLite" -ForegroundColor White
Write-Host "🌐 Deployment: Vercel (Production Ready)" -ForegroundColor White
Write-Host "📅 Created: February 22, 2026" -ForegroundColor White
Write-Host ""

Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Yellow
Write-Host "🚀 QUICK START OPTIONS" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Yellow
Write-Host ""
Write-Host "1️⃣  Install Dependencies" -ForegroundColor Green
Write-Host "   Command: npm install" -ForegroundColor White
Write-Host ""
Write-Host "2️⃣  Initialize Database" -ForegroundColor Green
Write-Host "   Command: npm run migrate" -ForegroundColor White
Write-Host ""
Write-Host "3️⃣  Start Development Server" -ForegroundColor Green
Write-Host "   Command: npm run dev" -ForegroundColor White
Write-Host "   Then navigate to: http://localhost:3000" -ForegroundColor White
Write-Host ""
Write-Host "4️⃣  Login with Demo Credentials" -ForegroundColor Green
Write-Host "   Email: admin@example.com" -ForegroundColor White
Write-Host "   Password: admin123" -ForegroundColor Yellow
Write-Host ""

Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Yellow
Write-Host "📤 GITHUB DEPLOYMENT" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Yellow
Write-Host ""
Write-Host "Method 1: Automated (Windows)" -ForegroundColor Green
Write-Host "   Command: setup-git.bat" -ForegroundColor White
Write-Host ""
Write-Host "Method 2: Manual Steps" -ForegroundColor Green
Write-Host ""
$commands = @(
    "git init",
    'git config user.email "w.elhayouni@esisa.ac.ma"',
    'git config user.name "Wafae El Hayouni"',
    "git add .",
    'git commit -m "Initial commit: Student Management System"',
    "git remote add origin https://github.com/Wafae-hyn/Student-Management.git",
    "git branch -M main",
    "git push -u origin main"
)

$commands | ForEach-Object { Write-Host "   $_" -ForegroundColor White }
Write-Host ""

Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Yellow
Write-Host "🌐 VERCEL DEPLOYMENT" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Yellow
Write-Host ""
Write-Host "Step 1: Go to https://vercel.com/dashboard" -ForegroundColor Green
Write-Host "Step 2: Click 'New Project'" -ForegroundColor Green
Write-Host "Step 3: Import 'Student-Management' GitHub repository" -ForegroundColor Green
Write-Host "Step 4: Add Environment Variables:" -ForegroundColor Green
Write-Host ""
Write-Host "   NEXTAUTH_SECRET = (generate with: openssl rand -base64 32)" -ForegroundColor White
Write-Host "   NEXTAUTH_URL = https://(your-vercel-url).vercel.app" -ForegroundColor White
Write-Host "   DATABASE_PATH = /tmp/students.db" -ForegroundColor White
Write-Host ""
Write-Host "Step 5: Click 'Deploy'" -ForegroundColor Green
Write-Host "Step 6: Wait 2-3 minutes and visit your deployment URL" -ForegroundColor Green
Write-Host ""

Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Yellow
Write-Host "📚 DOCUMENTATION" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Yellow
Write-Host ""
Write-Host "📄 README.md" -ForegroundColor White
Write-Host "   → Complete project documentation" -ForegroundColor Gray
Write-Host ""
Write-Host "📄 SETUP_GUIDE.md" -ForegroundColor White
Write-Host "   → Detailed installation and deployment instructions" -ForegroundColor Gray
Write-Host ""
Write-Host "📄 API_REFERENCE.md" -ForegroundColor White
Write-Host "   → API endpoints documentation" -ForegroundColor Gray
Write-Host ""
Write-Host "📄 ENV_VARIABLES.md" -ForegroundColor White
Write-Host "   → Environment variables configuration" -ForegroundColor Gray
Write-Host ""
Write-Host "📄 PROJECT_SUMMARY.md" -ForegroundColor White
Write-Host "   → Project overview and statistics" -ForegroundColor Gray
Write-Host ""
Write-Host "📄 DEPLOYMENT_CHECKLIST.md" -ForegroundColor White
Write-Host "   → Pre-deployment checklist" -ForegroundColor Gray
Write-Host ""
Write-Host "🌐 QUICK_START.html" -ForegroundColor White
Write-Host "   → Interactive quick start guide (open in browser)" -ForegroundColor Gray
Write-Host ""

Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Yellow
Write-Host "⚡ IMPORTANT NOTES" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Yellow
Write-Host ""
Write-Host "⚠️  BEFORE PRODUCTION:" -ForegroundColor Yellow
Write-Host "   1. Change admin password (lib/db.ts)" -ForegroundColor White
Write-Host "   2. Generate new NEXTAUTH_SECRET" -ForegroundColor White
Write-Host "   3. Update .env variables for production" -ForegroundColor White
Write-Host "   4. test all features locally" -ForegroundColor White
Write-Host ""
Write-Host "📦 DATABASE:" -ForegroundColor Yellow
Write-Host "   • SQLite database created at: data/students.db" -ForegroundColor White
Write-Host "   • For Vercel: Uses /tmp (temporary, ephemeral)" -ForegroundColor White
Write-Host "   • For Production: Consider external database" -ForegroundColor White
Write-Host ""
Write-Host "🔐 SECURITY:" -ForegroundColor Yellow
Write-Host "   • Never commit .env.local to Git" -ForegroundColor White
Write-Host "   • Never share NEXTAUTH_SECRET" -ForegroundColor White
Write-Host "   • Use strong secrets in production" -ForegroundColor White
Write-Host ""

Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Yellow
Write-Host "📞 SUPPORT" -ForegroundColor Cyan
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Yellow
Write-Host ""
Write-Host "Developer: Wafae El Hayouni" -ForegroundColor White
Write-Host "Email: w.elhayouni@esisa.ac.ma" -ForegroundColor White
Write-Host "GitHub: https://github.com/Wafae-hyn/Student-Management.git" -ForegroundColor White
Write-Host ""

Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Yellow
Write-Host "✨ STATUS: PRODUCTION READY ✨" -ForegroundColor Green
Write-Host "━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━" -ForegroundColor Yellow
Write-Host ""

Write-Host "🎉 Ready to start development!" -ForegroundColor Green
Write-Host ""
Write-Host "Next Steps:" -ForegroundColor Cyan
Write-Host "  1. npm install" -ForegroundColor White
Write-Host "  2. npm run migrate" -ForegroundColor White
Write-Host "  3. npm run dev" -ForegroundColor White
Write-Host ""
Write-Host "Happy coding! 🚀" -ForegroundColor Green
