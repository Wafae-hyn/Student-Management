'use client';

import { useSession } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import useSWR from 'swr';

const fetcher = (url: string) => fetch(url).then((res) => res.json());

export default function ReportsPage() {
  const { data: session, status } = useSession();
  const router = useRouter();
  const { data: students, isLoading } = useSWR('/api/students', fetcher);

  if (status === 'loading') {
    return (
      <div className="container text-center py-10">
        <div className="loading"></div>
      </div>
    );
  }

  if (status === 'unauthenticated') {
    router.push('/login');
    return null;
  }

  const getReport = () => {
    if (!students || students.length === 0) return null;

    const totalStudents = students.length;
    const activeStudents = students.filter((s: any) => s.status === 'active').length;
    const gpaScores = students.filter((s: any) => s.gpa).map((s: any) => s.gpa);
    const averageGPA = gpaScores.length > 0
      ? (gpaScores.reduce((a: number, b: number) => a + b, 0) / gpaScores.length).toFixed(2)
      : '0.00';
    const highestGPA = gpaScores.length > 0 ? Math.max(...gpaScores).toFixed(2) : '0.00';
    const lowestGPA = gpaScores.length > 0 ? Math.min(...gpaScores).toFixed(2) : '0.00';

    const byStatus = {
      active: students.filter((s: any) => s.status === 'active').length,
      inactive: students.filter((s: any) => s.status === 'inactive').length,
      graduated: students.filter((s: any) => s.status === 'graduated').length,
      suspended: students.filter((s: any) => s.status === 'suspended').length,
    };

    return {
      totalStudents,
      activeStudents,
      averageGPA,
      highestGPA,
      lowestGPA,
      byStatus,
    };
  };

  const report = getReport();

  return (
    <div className="container">
      <div className="card">
        <div className="card-header">
          <h1 className="card-title">Student Reports</h1>
        </div>

        <p className="text-gray-600 mb-8">
          Comprehensive statistics and reports about your student population.
        </p>

        {isLoading ? (
          <div className="text-center py-8">
            <div className="loading"></div>
          </div>
        ) : report ? (
          <>
            {/* Overall Statistics */}
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-4">Overall Statistics</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                <div className="bg-blue-50 p-6 rounded-lg border-l-4 border-blue-500">
                  <div className="text-blue-400 text-sm font-semibold uppercase">
                    Total Students
                  </div>
                  <div className="text-3xl font-bold text-blue-600 mt-2">
                    {report.totalStudents}
                  </div>
                </div>

                <div className="bg-green-50 p-6 rounded-lg border-l-4 border-green-500">
                  <div className="text-green-400 text-sm font-semibold uppercase">
                    Active Students
                  </div>
                  <div className="text-3xl font-bold text-green-600 mt-2">
                    {report.activeStudents}
                  </div>
                  <div className="text-sm text-gray-600 mt-1">
                    {((report.activeStudents / report.totalStudents) * 100).toFixed(1)}%
                  </div>
                </div>

                <div className="bg-purple-50 p-6 rounded-lg border-l-4 border-purple-500">
                  <div className="text-purple-400 text-sm font-semibold uppercase">
                    Average GPA
                  </div>
                  <div className="text-3xl font-bold text-purple-600 mt-2">
                    {report.averageGPA}
                  </div>
                </div>
              </div>
            </div>

            {/* GPA Analysis */}
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-4">GPA Analysis</h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-white border border-gray-200 p-6 rounded-lg">
                  <div className="text-gray-600 text-sm font-semibold uppercase">
                    Highest GPA
                  </div>
                  <div className="text-3xl font-bold text-blue-600 mt-2">
                    {report.highestGPA}
                  </div>
                </div>

                <div className="bg-white border border-gray-200 p-6 rounded-lg">
                  <div className="text-gray-600 text-sm font-semibold uppercase">
                    Average GPA
                  </div>
                  <div className="text-3xl font-bold text-blue-600 mt-2">
                    {report.averageGPA}
                  </div>
                </div>

                <div className="bg-white border border-gray-200 p-6 rounded-lg">
                  <div className="text-gray-600 text-sm font-semibold uppercase">
                    Lowest GPA
                  </div>
                  <div className="text-3xl font-bold text-blue-600 mt-2">
                    {report.lowestGPA}
                  </div>
                </div>
              </div>
            </div>

            {/* Status Distribution */}
            <div className="mb-8">
              <h2 className="text-xl font-bold mb-4">Distribution by Status</h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-white border-l-4 border-green-500 p-6 rounded">
                  <div className="text-gray-600 text-sm uppercase">Active</div>
                  <div className="text-2xl font-bold text-green-600 mt-2">
                    {report.byStatus.active}
                  </div>
                  <div className="text-gray-500 text-sm mt-1">
                    {((report.byStatus.active / report.totalStudents) * 100).toFixed(1)}%
                  </div>
                </div>

                <div className="bg-white border-l-4 border-red-500 p-6 rounded">
                  <div className="text-gray-600 text-sm uppercase">Inactive</div>
                  <div className="text-2xl font-bold text-red-600 mt-2">
                    {report.byStatus.inactive}
                  </div>
                  <div className="text-gray-500 text-sm mt-1">
                    {((report.byStatus.inactive / report.totalStudents) * 100).toFixed(1)}%
                  </div>
                </div>

                <div className="bg-white border-l-4 border-blue-500 p-6 rounded">
                  <div className="text-gray-600 text-sm uppercase">Graduated</div>
                  <div className="text-2xl font-bold text-blue-600 mt-2">
                    {report.byStatus.graduated}
                  </div>
                  <div className="text-gray-500 text-sm mt-1">
                    {((report.byStatus.graduated / report.totalStudents) * 100).toFixed(1)}%
                  </div>
                </div>

                <div className="bg-white border-l-4 border-yellow-500 p-6 rounded">
                  <div className="text-gray-600 text-sm uppercase">Suspended</div>
                  <div className="text-2xl font-bold text-yellow-600 mt-2">
                    {report.byStatus.suspended}
                  </div>
                  <div className="text-gray-500 text-sm mt-1">
                    {((report.byStatus.suspended / report.totalStudents) * 100).toFixed(1)}%
                  </div>
                </div>
              </div>
            </div>
          </>
        ) : (
          <div className="text-center py-8 text-gray-500">
            No data available. Add students to see reports.
          </div>
        )}
      </div>
    </div>
  );
}
