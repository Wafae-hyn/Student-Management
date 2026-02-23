'use client';

import { useEffect, useState } from 'react';
import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function DashboardPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { data: students, isLoading } = useSWR('/api/students', fetcher);

  if (status === 'loading') {
    return (
      <div className="container text-center py-10">
        <div className="loading"></div>
        <p>Loading...</p>
      </div>
    );
  }

  if (status === 'unauthenticated') {
    router.push('/login');
    return null;
  }

  const totalStudents = students?.length || 0;
  const activeStudents =
    students?.filter((s: any) => s.status === 'active').length || 0;
  const inactiveStudents = totalStudents - activeStudents;
  const averageGPA =
    students && students.length > 0
      ? (
          students.reduce((sum: number, s: any) => sum + (s.gpa || 0), 0) /
          students.length
        ).toFixed(2)
      : '0.00';

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h1 className="card-title">Dashboard</h1>
        </div>

        <p className="text-gray-600 mb-8">
          Welcome, <strong>{session?.user?.name}</strong>! Here's an overview of
          your student management system.
        </p>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
            <div className="text-blue-400 text-sm font-semibold uppercase tracking-wide">
              Total Students
            </div>
            <div className="text-3xl font-bold text-blue-600 mt-2">
              {totalStudents}
            </div>
          </div>

          <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
            <div className="text-green-400 text-sm font-semibold uppercase tracking-wide">
              Active Students
            </div>
            <div className="text-3xl font-bold text-green-600 mt-2">
              {activeStudents}
            </div>
          </div>

          <div className="bg-yellow-50 p-6 rounded-lg border-l-4 border-yellow-500">
            <div className="text-yellow-400 text-sm font-semibold uppercase tracking-wide">
              Inactive Students
            </div>
            <div className="text-3xl font-bold text-yellow-600 mt-2">
              {inactiveStudents}
            </div>
          </div>

          <div className="bg-purple-50 p-6 rounded-lg border-l-4 border-purple-500">
            <div className="text-purple-400 text-sm font-semibold uppercase tracking-wide">
              Average GPA
            </div>
            <div className="text-3xl font-bold text-purple-600 mt-2">
              {averageGPA}
            </div>
          </div>
        </div>

        {/* Recent Students */}
        <div className="mt-8">
          <h2 className="text-xl font-bold mb-4">Recent Students</h2>
          {isLoading ? (
            <div className="text-center py-8">
              <div className="loading"></div>
            </div>
          ) : students && students.length > 0 ? (
            <div className="table-container">
              <table className="table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Status</th>
                    <th>GPA</th>
                    <th>Enrollment Date</th>
                  </tr>
                </thead>
                <tbody>
                  {students.slice(0, 5).map((student: any) => (
                    <tr key={student.id}>
                      <td className="font-semibold">
                        {student.first_name} {student.last_name}
                      </td>
                      <td>{student.email}</td>
                      <td>
                        <span
                          className={`px-3 py-1 rounded-full text-sm font-semibold ${
                            student.status === 'active'
                              ? 'bg-green-200 text-green-800'
                              : 'bg-red-200 text-red-800'
                          }`}
                        >
                          {student.status}
                        </span>
                      </td>
                      <td>{student.gpa?.toFixed(2) || 'N/A'}</td>
                      <td>
                        {new Date(student.enrollment_date).toLocaleDateString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              No students found. Start by adding a new student.
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
