'use client';

import { Session } from 'next-auth';
import { signOut } from 'next-auth/react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';

interface NavbarProps {
  session: Session;
}

export default function Navbar({ session }: NavbarProps) {
  const router = useRouter();

  const handleLogout = async () => {
    await signOut({ redirect: false });
    router.push('/login');
  };

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <Link href="/dashboard" className="navbar-logo">
          📚 Student Management
        </Link>

        <ul className="navbar-nav">
          <li>
            <Link href="/dashboard">Dashboard</Link>
          </li>
          <li>
            <Link href="/students">Students</Link>
          </li>
          <li>
            <Link href="/reports">Reports</Link>
          </li>
        </ul>

        <div className="navbar-user">
          <div className="navbar-user-info">
            <div className="navbar-user-name">{session.user?.name}</div>
            <div className="navbar-user-email">{session.user?.email}</div>
          </div>
          <button
            onClick={handleLogout}
            className="btn btn-secondary"
            style={{ padding: '0.5rem 1rem', fontSize: '0.9rem' }}
          >
            Logout
          </button>
        </div>
      </div>
    </nav>
  );
}
