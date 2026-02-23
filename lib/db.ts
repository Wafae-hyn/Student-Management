import Database from 'better-sqlite3';
import bcrypt from 'bcryptjs';
import path from 'path';
import fs from 'fs';

let db: Database.Database | null = null;

const initDatabase = () => {
  const dataDir = path.join(process.cwd(), 'data');

  // Ensure data directory exists
  if (!fs.existsSync(dataDir)) {
    fs.mkdirSync(dataDir, { recursive: true });
  }

  const dbPath = path.join(dataDir, 'students.db');
  const connection = new Database(dbPath);

  // Enable foreign keys
  connection.pragma('foreign_keys = ON');

  // Create tables if they don't exist
  connection.exec(`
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

  // Insert default admin user if not exists
  const adminExists = connection
    .prepare('SELECT id FROM users WHERE email = ?')
    .get('admin@example.com');

  if (!adminExists) {
    const hashedPassword = bcrypt.hashSync('admin123', 10);
    connection
      .prepare(
        'INSERT INTO users (email, name, password, role) VALUES (?, ?, ?, ?)'
      )
      .run('admin@example.com', 'Admin User', hashedPassword, 'admin');
  }

  return connection;
};

export const getDatabase = (): Database.Database => {
  if (!db) {
    db = initDatabase();
  }
  return db;
};

export const hashPassword = async (password: string): Promise<string> => {
  return bcrypt.hash(password, 10);
};

export const verifyPassword = async (
  password: string,
  hashedPassword: string
): Promise<boolean> => {
  return bcrypt.compare(password, hashedPassword);
};

export const getUserByEmail = (
  db: Database.Database,
  email: string
): any => {
  return db.prepare('SELECT * FROM users WHERE email = ?').get(email);
};

export const getAllStudents = (db: Database.Database): any[] => {
  return db.prepare('SELECT * FROM students ORDER BY created_at DESC').all();
};

export const getStudentById = (db: Database.Database, id: number): any => {
  return db.prepare('SELECT * FROM students WHERE id = ?').get(id);
};

export const createStudent = (db: Database.Database, student: any): any => {
  const {
    firstName,
    lastName,
    email,
    phone,
    dateOfBirth,
    address,
    city,
    country,
  } = student;

  const result = db
    .prepare(
      `
    INSERT INTO students (
      first_name, last_name, email, phone, date_of_birth,
      address, city, country
    ) VALUES (?, ?, ?, ?, ?, ?, ?, ?)
  `
    )
    .run(firstName, lastName, email, phone, dateOfBirth, address, city, country);

  return getStudentById(db, Number(result.lastInsertRowid));
};

export const updateStudent = (db: Database.Database, id: number, student: any): any => {
  const {
    firstName,
    lastName,
    email,
    phone,
    dateOfBirth,
    address,
    city,
    country,
    status,
    gpa,
  } = student;

  db.prepare(
    `
    UPDATE students SET
      first_name = ?, last_name = ?, email = ?, phone = ?,
      date_of_birth = ?, address = ?, city = ?, country = ?,
      status = ?, gpa = ?, updated_at = CURRENT_TIMESTAMP
    WHERE id = ?
  `
  ).run(
    firstName,
    lastName,
    email,
    phone,
    dateOfBirth,
    address,
    city,
    country,
    status,
    gpa,
    id
  );

  return getStudentById(db, id);
};

export const deleteStudent = (db: Database.Database, id: number): void => {
  db.prepare('DELETE FROM students WHERE id = ?').run(id);
};
