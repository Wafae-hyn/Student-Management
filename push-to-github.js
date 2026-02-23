#!/usr/bin/env node

/**
 * Simple-Git Push Script
 * This script pushes the project to GitHub using the simple-git npm package
 * 
 * Usage: node push-to-github.js
 */

const { exec } = require('child_process');
const fs = require('fs');
const path = require('path');

// Color output
const colors = {
  reset: '\x1b[0m',
  bright: '\x1b[1m',
  green: '\x1b[32m',
  yellow: '\x1b[33m',
  red: '\x1b[31m',
  cyan: '\x1b[36m'
};

function log(message, color = 'reset') {
  console.log(`${colors[color]}${message}${colors.reset}`);
}

function runCommand(command) {
  return new Promise((resolve, reject) => {
    exec(command, (error, stdout, stderr) => {
      if (error) {
        reject(error);
      } else {
        resolve(stdout);
      }
    });
  });
}

async function main() {
  try {
    log('\n╔════════════════════════════════════════════════════════════════╗', 'cyan');
    log('║                                                                ║', 'cyan');
    log('║         🚀 STUDENT MANAGEMENT SYSTEM - GITHUB PUSHER 🚀        ║', 'cyan');
    log('║                                                                ║', 'cyan');
    log('╚════════════════════════════════════════════════════════════════╝\n', 'cyan');

    // Check if git is installed
    log('Checking for Git installation...', 'yellow');
    try {
      await runCommand('git --version');
      log('✅ Git found!', 'green');
    } catch (error) {
      log('❌ Git is not installed or not in PATH', 'red');
      log('\nPlease install Git first:', 'yellow');
      log('  1. Download from: https://git-scm.com/download/win', 'yellow');
      log('  2. Or use: git-installer.exe in this folder', 'yellow');
      log('  3. Then restart Command Prompt and try again', 'yellow');
      process.exit(1);
    }

    const projectDir = process.cwd();
    log(`\n📁 Project Directory: ${projectDir}`, 'cyan');

    // Check if .git exists
    const gitDir = path.join(projectDir, '.git');
    const isRepo = fs.existsSync(gitDir);

    if (!isRepo) {
      log('\n🔧 Initializing Git repository...', 'yellow');
      await runCommand('git init');
      log('✅ Git repository initialized', 'green');

      log('\n⚙️  Configuring Git...', 'yellow');
      await runCommand('git config user.email "w.elhayouni@esisa.ac.ma"');
      await runCommand('git config user.name "Wafae El Hayouni"');
      log('✅ Git configured', 'green');
    } else {
      log('\n✅ Repository already initialized', 'green');
    }

    // Check for unstaged changes
    log('\n📝 Adding files...', 'yellow');
    await runCommand('git add .');
    log('✅ Files added to staging area', 'green');

    // Check git status
    log('\n🔍 Checking git status...', 'yellow');
    const status = await runCommand('git status --porcelain');
    
    if (status.trim() === '') {
      log('⚠️  No changes to commit', 'yellow');
      log('Repository is up to date', 'cyan');
      process.exit(0);
    }

    // Create commit
    log('\n💾 Creating commit...', 'yellow');
    const commitMessage = 'Initial commit: Professional Student Management System with Next.js, NextAuth, and SQLite. Complete full-stack application with authentication, student management, dashboard, and reports. Production-ready for Vercel deployment.';
    await runCommand(`git commit -m "${commitMessage}"`);
    log('✅ Commit created', 'green');

    // Add remote
    log('\n🔗 Configuring remote repository...', 'yellow');
    try {
      await runCommand('git remote remove origin');
      log('  Removed existing remote', 'cyan');
    } catch (e) {
      // Remote might not exist yet
    }

    await runCommand('git remote add origin https://github.com/Wafae-hyn/Student-Management.git');
    log('✅ Remote origin set', 'green');

    // Rename branch to main
    log('\n🌿 Setting up main branch...', 'yellow');
    await runCommand('git branch -M main');
    log('✅ Branch renamed to main', 'green');

    // Push to GitHub
    log('\n🚀 Pushing to GitHub...', 'yellow');
    log('   (This may prompt for authentication)', 'cyan');
    
    try {
      const pushOutput = await runCommand('git push -u origin main');
      log('✅ Successfully pushed to GitHub!', 'green');
      
      log('\n✨ SUCCESS! Your code is now on GitHub:', 'green');
      log('   https://github.com/Wafae-hyn/Student-Management', 'cyan');
      
    } catch (error) {
      if (error.message.includes('Authentication failed')) {
        log('\n❌ Authentication failed', 'red');
        log('\nSolutions:', 'yellow');
        log('  1. Make sure you have internet connection', 'cyan');
        log('  2. Use Personal Access Token instead of password', 'cyan');
        log('     Generate at: https://github.com/settings/tokens', 'cyan');
        log('  3. Or use GitHub Desktop app', 'cyan');
      } else {
        log(`\n❌ Push failed: ${error.message}`, 'red');
      }
      process.exit(1);
    }

    log('\n' + '═'.repeat(64), 'cyan');
    log('📊 NEXT STEPS:', 'yellow');
    log('', 'reset');
    log('1. Verify on GitHub:', 'cyan');
    log('   https://github.com/Wafae-hyn/Student-Management', 'cyan');
    log('', 'reset');
    log('2. Deploy to Vercel:', 'cyan');
    log('   https://vercel.com/dashboard', 'cyan');
    log('   → Import from GitHub', 'cyan');
    log('   → Set environment variables', 'cyan');
    log('   → Deploy!', 'cyan');
    log('', 'reset');
    log('═'.repeat(64) + '\n', 'cyan');

  } catch (error) {
    log(`\n❌ Error: ${error.message}`, 'red');
    log('\nTroubleshooting:', 'yellow');
    log('1. Make sure Git is installed', 'cyan');
    log('2. Run: git-installer.exe to install Git', 'cyan');
    log('3. Restart Command Prompt after installation', 'cyan');
    log('4. Try again', 'cyan');
    process.exit(1);
  }
}

// Run the script
main();
