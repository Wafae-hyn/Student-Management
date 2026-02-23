# Student Management System

A professional, full-stack Student Management Application built with Next.js, NextAuth, and SQLite.

## Features

- **Authentication**: Secure login with NextAuth.js using JWT
- **Student Management**: Create, Read, Update, Delete (CRUD) operations for students
- **Dashboard**: Real-time statistics and analytics
- **Reports**: Comprehensive student reports with GPA analysis
- **Responsive Design**: Professional, mobile-friendly UI with Tailwind CSS
- **Database**: SQLite for data persistence
- **Vercel Compatible**: Optimized for Vercel serverless deployment

## Tech Stack

- **Framework**: Next.js 14.0+
- **Language**: TypeScript
- **Authentication**: NextAuth.js 4.24+
- **Database**: SQLite with better-sqlite3
- **Styling**: Tailwind CSS
- **HTTP Client**: Axios with SWR for data fetching
- **Security**: bcryptjs for password hashing

## Prerequisites

- Node.js 18+ and npm/yarn
- Git

## Installation

1. Clone the repository:
```bash
git clone https://github.com/Wafae-hyn/Student-Management.git
cd Student-Management
```

2. Install dependencies:
```bash
npm install
```

3. Create a `.env.local` file with your configuration:
```env
NEXTAUTH_SECRET=your-secret-key-generate-a-strong-one
NEXTAUTH_URL=http://localhost:3000
DATABASE_PATH=./data/students.db
```

4. Generate a secure NextAuth secret:
```bash
openssl rand -base64 32
```

## Development

Start the development server:
```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

### Demo Credentials

- **Email**: admin@example.com
- **Password**: admin123

## Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Run production server
- `npm run lint` - Run ESLint

## Project Structure

```
student-management/
├── app/                      # Next.js app directory
│   ├── api/                  # API routes
│   │   ├── auth/            # NextAuth authentication
│   │   └── students/        # Student CRUD endpoints
│   ├── dashboard/           # Dashboard page
│   ├── login/               # Login page
│   ├── students/            # Students management page
│   ├── reports/             # Reports and analytics
│   ├── layout.tsx           # Root layout
│   ├── page.tsx             # Home page
│   └── globals.css          # Global styles
├── components/              # React components
│   └── Navbar.tsx          # Navigation bar
├── lib/                     # Utilities and helpers
│   └── db.ts               # Database functions
├── public/                  # Static files
├── .env.local              # Environment variables
├── .gitignore              # Git ignore rules
├── package.json            # Dependencies
├── tailwind.config.ts      # Tailwind configuration
├── tsconfig.json           # TypeScript configuration
├── next.config.js          # Next.js configuration
└── vercel.json             # Vercel deployment config
```

## API Documentation

### Authentication

- `POST /api/auth/callback/credentials` - Sign in with credentials
- `GET /api/auth/session` - Get current session
- `POST /api/auth/signout` - Sign out

### Students

- `GET /api/students` - List all students
- `POST /api/students` - Create a new student
- `GET /api/students/[id]` - Get a specific student
- `PUT /api/students/[id]` - Update a student
- `DELETE /api/students/[id]` - Delete a student

## Deployment on Vercel

1. Push your code to GitHub
2. Go to [Vercel](https://vercel.com)
3. Click "New Project" and import your GitHub repository
4. Set environment variables:
   - `NEXTAUTH_SECRET`: Generate with `openssl rand -base64 32`
   - `NEXTAUTH_URL`: Your Vercel deployment URL
   - `DATABASE_PATH`: `/tmp/students.db` (for serverless compatibility)
5. Deploy!

## Database

The application uses SQLite with the following tables:

### Users Table
```sql
- id (INTEGER PRIMARY)
- email (TEXT UNIQUE)
- name (TEXT)
- password (TEXT)
- role (TEXT)
- created_at, updated_at (DATETIME)
```

### Students Table
```sql
- id (INTEGER PRIMARY)
- first_name, last_name (TEXT)
- email (TEXT UNIQUE)
- phone, address, city, country (TEXT)
- date_of_birth (DATE)
- enrollment_date (DATE)
- status (TEXT)
- gpa (REAL)
- created_at, updated_at (DATETIME)
```

### Courses Table
```sql
- id (INTEGER PRIMARY)
- code (TEXT UNIQUE)
- name (TEXT)
- credits (INTEGER)
- description, instructor (TEXT)
```

### Enrollments Table
```sql
- id (INTEGER PRIMARY)
- student_id, course_id (FOREIGN KEY)
- grade (REAL)
- enrollment_date (DATETIME)
```

## Security Features

- ✅ Password hashing with bcryptjs
- ✅ JWT-based sessions with NextAuth
- ✅ CSRF protection (built-in with Next.js)
- ✅ SQL injection prevention with parameterized queries
- ✅ Environment variable security
- ✅ Private API routes with authentication checks

## Performance Optimizations

- SWR for efficient data fetching and caching
- Tailwind CSS for optimized styling
- Next.js image optimization
- Minification and code splitting
- Database query optimization with indexes

## Troubleshooting

### Database Issues
- Ensure the `data/` directory exists
- Check file permissions on the database file
- Clear `.next` cache if database issues persist

### Authentication Issues
- Ensure `NEXTAUTH_SECRET` is set (minimum 32 characters)
- `NEXTAUTH_URL` must match your deployment URL
- Clear browser cookies if login fails

### Vercel Deployment
- Use `/tmp/` for temporary database storage
- Database data will be lost between deployments
- Consider using Vercel's PostgreSQL or external database for production

## Development Tips

1. **Add a new page**: Create a folder in `app/` with `page.tsx`
2. **Add an API route**: Create a file in `app/api/` with `route.ts`
3. **Add a component**: Create a `.tsx` file in `components/`
4. **Update database schema**: Modify `lib/db.ts` initialization
5. **Change authentication**: Modify `app/api/auth/[...nextauth]/route.ts`

## Contributing

Contributions are welcome! Please feel free to submit pull requests.

## Author

**Wafae El Hayouni**
- Email: w.elhayouni@esisa.ac.ma
- GitHub: [@Wafae-hyn](https://github.com/Wafae-hyn)

## License

MIT License - feel free to use this project for personal or commercial purposes.

## Support

For issues, questions, or suggestions, please open an issue on GitHub or contact the author.

---

Made with ❤️ for ESISA
