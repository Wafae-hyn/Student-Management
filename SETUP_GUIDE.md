# Student Management System - Setup and Deployment Guide

## Quick Start

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Edit `.env.local` and update the following:

```env
NEXTAUTH_SECRET=<generate-with-openssl-rand-base64-32>
NEXTAUTH_URL=http://localhost:3000
DATABASE_PATH=./data/students.db
```

Generate a secure secret:
```bash
openssl rand -base64 32
```

### 3. Run Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

### 4. Test Login

- **Email:** admin@example.com
- **Password:** admin123

---

## Git Setup and GitHub Push

### Option 1: Using Setup Script (Windows)

Double-click `setup-git.bat` in the project folder.

### Option 2: Manual Git Setup

1. **Open Git Bash or Terminal** in the project directory

2. **Initialize Git:**
   ```bash
   git init
   git config user.email "w.elhayouni@esisa.ac.ma"
   git config user.name "Wafae El Hayouni"
   ```

3. **Add Files:**
   ```bash
   git add .
   ```

4. **Create Initial Commit:**
   ```bash
   git commit -m "Initial commit: Student Management System"
   ```

5. **Add Remote Repository:**
   ```bash
   git remote add origin https://github.com/Wafae-hyn/Student-Management.git
   ```

6. **Push to GitHub:**
   ```bash
   git branch -M main
   git push -u origin main
   ```

---

## Deployment on Vercel

### Prerequisites
- GitHub repository with your code
- Vercel account (free at [vercel.com](https://vercel.com))

### Steps

1. **Push Code to GitHub**
   - Follow the Git Setup section above

2. **Go to Vercel Dashboard**
   - Visit [https://vercel.com/dashboard](https://vercel.com/dashboard)

3. **Import Project**
   - Click "New Project"
   - Select "Import Git Repository"
   - Choose `Student-Management` repository

4. **Configure Environment Variables**
   - Click "Environment Variables"
   - Add the following:
     ```
     NEXTAUTH_SECRET = <your-secret-from-OpenSSL>
     NEXTAUTH_URL = https://<your-vercel-url>.vercel.app
     DATABASE_PATH = /tmp/students.db
     ```

5. **Deploy**
   - Click "Deploy"
   - Wait 2-3 minutes for deployment

6. **Verify**
   - Visit your Vercel URL
   - Test login with demo credentials

### Important Notes for Vercel

- **Database Path:** Use `/tmp/students.db` for serverless compatibility
- **Database Persistence:** SQLite on `/tmp` is ephemeral - data resets on redeploy
- **Production Database:** For persistent data, upgrade to:
  - Vercel PostgreSQL
  - External database (MongoDB, Firebase, etc.)
  - SQLite with external storage (AWS S3, etc.)

---

## Production Considerations

### 1. Change Admin Password

Update the default admin password before production deployment:

Edit `lib/db.ts` and change:
```typescript
if (!adminExists) {
    const hashedPassword = bcrypt.hashSync('secure-password-here', 10);
    // ...
}
```

### 2. Use Strong NEXTAUTH_SECRET

Generate with:
```bash
openssl rand -base64 32
# or
node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"
```

### 3. Database Strategy

**For Vercel Deployment:**

Option A: PostgreSQL
```bash
vercel env pull
# Creates .env with Vercel PostgreSQL connection
```

Option B: External Database
- MongoDB Atlas
- Firebase Realtime Database
- Supabase

Option C: Persistent Filesystem
- AWS S3 for database backups
- Daily migration to external storage

### 4. Enable HTTPS

- Vercel provides free HTTPS automatically
- Ensure `NEXTAUTH_URL` uses `https://`

### 5. Monitor Performance

- Use Vercel Analytics
- Monitor API response times
- Track database query performance

---

## Troubleshooting

### Git Issues

**Problem:** "Git not found"
- **Solution:** Install Git from https://git-scm.com/download/win

**Problem:** "Authentication failed"
- **Solution:** 
  1. Generate a Personal Access Token on GitHub
  2. Use token instead of password when prompted

### Build Issues

**Problem:** "npm ERR! gyp ERR!"
- **Solution:** Install build tools
  ```bash
  npm install --build-from-source
  ```

### Database Issues

**Problem:** "SQLITE_CANTOPEN"
- **Solution:** Ensure `data/` directory exists
  ```bash
  mkdir data
  ```

### Vercel Deployment

**Problem:** "Database not found on deployment"
- **Solution:** Use `/tmp/students.db` and set up database seeding

**Problem:** "Static files not loading"
- **Solution:** Check `public/` directory permissions

---

## Useful Commands

```bash
# Development
npm run dev           # Start development server
npm run lint          # Check code quality

# Production
npm run build         # Build for production
npm start             # Start production server

# Database
npm run migrate       # Run database migrations

# Git
git status            # Check git status
git log               # View commit history
git push              # Push changes to GitHub
```

---

## File Structure

```
student-management/
├── app/
│   ├── api/                    # Backend API routes
│   │   ├── auth/              # Authentication endpoints
│   │   └── students/          # Student CRUD endpoints
│   ├── dashboard/             # Dashboard page
│   ├── login/                 # Login page
│   ├── students/              # Students management
│   ├── reports/               # Analytics and reports
│   ├── layout.tsx             # Root layout
│   ├── page.tsx               # Home page
│   └── globals.css            # Global styles
├── components/                # React components
│   └── Navbar.tsx            # Navigation component
├── lib/                       # Utilities
│   └── db.ts                 # Database functions
├── data/                      # Database location
│   └── students.db           # SQLite database
├── public/                    # Static assets
├── .env.local                 # Environment variables
├── .gitignore                 # Git ignore rules
├── package.json               # Dependencies
├── tsconfig.json              # TypeScript config
├── next.config.js             # Next.js config
├── tailwind.config.ts         # Tailwind config
├── postcss.config.js          # PostCSS config
├── vercel.json                # Vercel config
└── README.md                  # Documentation
```

---

## Next Steps

1. ✅ Install Node.js
2. ✅ Clone/Create project
3. ✅ Install dependencies: `npm install`
4. ✅ Configure `.env.local`
5. ✅ Run locally: `npm run dev`
6. ✅ Test features
7. ✅ Push to GitHub: `setup-git.bat`
8. ✅ Deploy to Vercel
9. ✅ Monitor and maintain

---

## Support

For issues or questions:
- Check README.md
- Review error messages
- Check GitHub issues
- Contact: w.elhayouni@esisa.ac.ma

---

**Last Updated:** February 22, 2026
**Version:** 1.0.0
