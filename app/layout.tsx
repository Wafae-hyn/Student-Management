import './globals.css';
import type { Metadata } from 'next';
import { getServerSession } from 'next-auth/next';
import { authOptions } from './api/auth/[...nextauth]/route';
import Navbar from '@/components/Navbar';

export const metadata: Metadata = {
  title: 'Student Management System',
  description: 'Professional Student Management Application',
  viewport: 'width=device-width, initial-scale=1',
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await getServerSession(authOptions);

  return (
    <html lang="en">
      <body>
        {session && <Navbar session={session} />}
        <main className={session ? 'with-navbar' : ''}>{children}</main>
      </body>
    </html>
  );
}
