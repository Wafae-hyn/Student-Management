#!/bin/bash
# Student Management - Git Setup and Push Script
# Run this script to initialize git and push to GitHub

cd "$(dirname "$0")" || exit

echo "=================================="
echo "Student Management System"
echo "Git Setup and GitHub Push"
echo "=================================="
echo ""

# Check if git is installed
if ! command -v git &> /dev/null; then
    echo "❌ Git is not installed. Please install Git from https://git-scm.com/download/win"
    exit 1
fi

# Initialize git repository
echo "📁 Initializing git repository..."
git init
git config user.email "w.elhayouni@esisa.ac.ma"
git config user.name "Wafae El Hayouni"

# Add all files
echo "📝 Adding files to git..."
git add .

# Create initial commit
echo "💾 Creating initial commit..."
git commit -m "Initial commit: Student Management System

- Next.js full-stack application
- NextAuth authentication
- SQLite database
- Professional UI with Tailwind CSS
- Vercel deployment ready
- Complete student CRUD operations
- Dashboard and reports
"

# Add remote origin
echo "🔗 Adding GitHub remote..."
git remote add origin https://github.com/Wafae-hyn/Student-Management.git

# Push to GitHub
echo "🚀 Pushing to GitHub..."
git branch -M main
git push -u origin main

echo ""
echo "✅ Successfully pushed to GitHub!"
echo "📦 Repository: https://github.com/Wafae-hyn/Student-Management.git"
echo ""
