# 🚀 PUSH TO GITHUB - QUICK GUIDE

## OPTION 1: Using Git Bash (Recommended)

### Step 1: Install Git for Windows
1. Open this file location in Windows Explorer:
   ```
   C:\Users\wafae\Desktop\APP\student-management
   ```

2. Double-click: **git-installer.exe**

3. Follow the installation wizard:
   - Click "Next >" for each screen
   - Use default settings
   - Click "Install"
   - Click "Finish"

4. **IMPORTANT**: Close and reopen Command Prompt or PowerShell after installation

### Step 2: Configure Git
Open Command Prompt and paste these commands:

```bash
cd C:\Users\wafae\Desktop\APP\student-management

git config --global user.email "w.elhayouni@esisa.ac.ma"
git config --global user.name "Wafae El Hayouni"
```

### Step 3: Initialize Repository
```bash
git init
```

### Step 4: Add Files
```bash
git add .
```

### Step 5: Create Commit
```bash
git commit -m "Initial commit: Professional Student Management System with Next.js, NextAuth, and SQLite"
```

### Step 6: Add Remote
```bash
git remote add origin https://github.com/Wafae-hyn/Student-Management.git
```

### Step 7: Push to GitHub
```bash
git branch -M main
git push -u origin main
```

When prompted for credentials:
- Use your GitHub username
- Use a Personal Access Token as password (not your actual password)
  - Generate one at: https://github.com/settings/tokens

---

## OPTION 2: Using the setup-git.bat Script

After installing Git:

1. Close current Command Prompt/PowerShell

2. Open Command Prompt (cmd.exe)

3. Navigate to project folder:
   ```
   cd C:\Users\wafae\Desktop\APP\student-management
   ```

4. RUN:
   ```
   setup-git.bat
   ```

The script will handle all git commands automatically.

---

## OPTION 3: Using Git GUI (Visual Method)

After installing Git:

1. Right-click in the project folder
2. Select: **Git Bash Here**
3. Copy and paste the commands from Step 2-7 above

---

## ✅ How to Know It's Working

After pushing, you should:
- See messages like "Counting objects", "Compressing", etc.
- See "main -> main" in the output
- Receive a success message

Then verify on GitHub:
1. Go to: https://github.com/Wafae-hyn/Student-Management
2. You should see all your files there

---

## ⚠️ Common Issues

### "Git is not recognized"
**Solution**: Install Git or restart Command Prompt after installation

### "Permission denied"
**Solution**: Make sure you're not in a restricted folder

### "Authentication failed"
**Solution**: Use Personal Access Token instead of password
- Generate at: https://github.com/settings/tokens

### "Remote already exists"
**Solution**: Run first:
```bash
git remote remove origin
```
Then add again

---

## 🔑 Personal Access Token (If Needed)

1. Go to: https://github.com/settings/tokens
2. Click "Generate new token" → "Generate new token (classic)"
3. Give it a name: "Git CLI"
4. Select these scopes:
   - ✓ repo (full)
   - ✓ workflow
5. Click "Generate token"
6. Copy the token (you won't see it again!)
7. Use this token as your password when pushing

---

## 📝 Summary

**After a fresh Git installation:**

```
git init
git config user.email "w.elhayouni@esisa.ac.ma"
git config user.name "Wafae El Hayouni"
git add .
git commit -m "Initial commit"
git remote add origin https://github.com/Wafae-hyn/Student-Management.git
git branch -M main
git push -u origin main
```

That's it! Your code will be on GitHub! ✨

---

**Created**: February 22, 2026
**For**: Student Management System v1.0.0
