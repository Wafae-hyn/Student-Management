const Database = require('better-sqlite3');
const bcrypt = require('bcryptjs');
const path = require('path');
const fs = require('fs');

console.log('🔧 Starting database initialization...\n');

const dataDir = path.join(process.cwd(), 'data');

// Ensure data directory exists
if (!fs.existsSync(dataDir)) {
  fs.mkdirSync(dataDir, { recursive: true });
  console.log('✅ Created data directory');
}

const dbPath = path.join(dataDir, 'students.db');
const db = new Database(dbPath);

// Enable foreign keys
db.pragma('foreign_keys = ON');
console.log('✅ Enabled foreign keys');

// Create tables
db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    email TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    password TEXT NOT NULL,
    role TEXT DEFAULT 'admin',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS students (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT UNIQUE NOT NULL,
    phone TEXT,
    date_of_birth DATE,
    address TEXT,
    city TEXT,
    country TEXT,
    enrollment_date DATE DEFAULT CURRENT_DATE,
    status TEXT DEFAULT 'active',
    gpa REAL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    updated_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS courses (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    code TEXT UNIQUE NOT NULL,
    name TEXT NOT NULL,
    credits INTEGER,
    description TEXT,
    instructor TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
  );

  CREATE TABLE IF NOT EXISTS enrollments (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    student_id INTEGER NOT NULL,
    course_id INTEGER NOT NULL,
    grade REAL,
    enrollment_date DATETIME DEFAULT CURRENT_TIMESTAMP,
    FOREIGN KEY (student_id) REFERENCES students(id) ON DELETE CASCADE,
    FOREIGN KEY (course_id) REFERENCES courses(id) ON DELETE CASCADE,
    UNIQUE(student_id, course_id)
  );
`);

console.log('✅ Created database tables');

// Check if admin user exists
const adminExists = db
  .prepare('SELECT id FROM users WHERE email = ?')
  .get('admin@example.com');

if (!adminExists) {
  const hashedPassword = bcrypt.hashSync('admin123', 10);
  db.prepare(
    'INSERT INTO users (email, name, password, role) VALUES (?, ?, ?, ?)'
  ).run('admin@example.com', 'Admin User', hashedPassword, 'admin');
  console.log('✅ Created default admin user');
  console.log('   Email: admin@example.com');
  console.log('   Password: admin123');
} else {
  console.log('⚠️  Admin user already exists');
}

// Add sample students (optional)
const studentCount = db.prepare('SELECT COUNT(*) as count FROM students').get();

if (studentCount.count === 0) {
  console.log('\n📚 Adding sample students...');

  const students = [
    {
      first_name: 'Ahmed',
      last_name: 'Hassan',
      email: 'ahmed.hassan@student.edu',
      phone: '+212612345678',
      date_of_birth: '2000-01-15',
      address: '123 Main Street',
      city: 'Casablanca',
      country: 'Morocco',
      status: 'active',
      gpa: 3.75,
    },
    {
      first_name: 'Fatima',
      last_name: 'Mohamed',
      email: 'fatima.mohamed@student.edu',
      phone: '+212687654321',
      date_of_birth: '2001-05-20',
      address: '456 Second Avenue',
      city: 'Rabat',
      country: 'Morocco',
      status: 'active',
      gpa: 3.85,
    },
    {
      first_name: 'Omar',
      last_name: 'Ibrahim',
      email: 'omar.ibrahim@student.edu',
      phone: '+212612111222',
      date_of_birth: '2000-08-30',
      address: '789 Third Street',
      city: 'Fez',
      country: 'Morocco',
      status: 'active',
      gpa: 3.65,
    },
  ];

  const insertStudent = db.prepare(`
    INSERT INTO students (
      first_name, last_name, email, phone, date_of_birth,
      address, city, country, status, gpa
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
  `);

  students.forEach((student) => {
    insertStudent.run(
      student.first_name,
      student.last_name,
      student.email,
      student.phone,
      student.date_of_birth,
      student.address,
      student.city,
      student.country,
      student.status,
      student.gpa
    );
  });

  console.log(`✅ Added ${students.length} sample students`);
} else {
  console.log(`⚠️  Database already has ${studentCount.count} students`);
}

db.close();

console.log('\n✨ Database initialization completed successfully!');
console.log(`📁 Database location: ${dbPath}`);
console.log('\n🚀 You can now start the development server with: npm run dev');
