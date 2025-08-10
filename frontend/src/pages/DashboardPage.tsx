import { useEffect, useState } from 'react';
import { useAuth, usePermissions } from '@/hooks';
import {
  MdBook,
  MdFavorite,
  MdTrendingUp,
  MdPeople,
  MdSchool,
  MdBarChart,
  MdPlayArrow,
  MdAccessTime,
} from 'react-icons/md';

interface DashboardStats {
  totalCourses: number;
  enrolledCourses: number;
  completedCourses: number;
  likedCourses: number;
  totalUsers?: number; // Admin only
}

const DashboardPage = () => {
  const { user } = useAuth();
  const { canViewUsers, canViewCourses, isAdmin, isCoursesAdmin } = usePermissions();
  const [stats, setStats] = useState<DashboardStats>({
    totalCourses: 0,
    enrolledCourses: 0,
    completedCourses: 0,
    likedCourses: 0,
  });
  const [loading, setLoading] = useState(true);

  // Get greeting based on time of day
  const getGreeting = () => {
    const hour = new Date().getHours();
    if (hour < 12) return 'Good morning';
    if (hour < 17) return 'Good afternoon';
    return 'Good evening';
  };

  // Mock data loading - replace with real API calls later
  useEffect(() => {
    const loadDashboardData = async () => {
      try {
        setLoading(true);
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        setStats({
          totalCourses: canViewCourses ? 24 : 8,
          enrolledCourses: 3,
          completedCourses: 1,
          likedCourses: 5,
          ...(canViewUsers && { totalUsers: 156 }),
        });
      } catch (error) {
        console.error('Failed to load dashboard data:', error);
      } finally {
        setLoading(false);
      }
    };

    loadDashboardData();
  }, [canViewCourses, canViewUsers]);

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-800 rounded-2xl p-6 text-white">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">
              {getGreeting()}, {user?.full_name?.split(' ')[0]}! 👋
            </h1>
            <p className="text-primary-100 text-lg">
              {isAdmin 
                ? 'Manage your platform and monitor system performance'
                : isCoursesAdmin 
                ? 'Create and manage courses for your students'
                : 'Continue your learning journey with QAcart Courses'
              }
            </p>
          </div>
          <div className="hidden md:block">
            <div className="w-20 h-20 bg-white/10 rounded-full flex items-center justify-center">
              <MdSchool className="w-10 h-10" />
            </div>
          </div>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {/* Total Courses */}
        <div className="card hover:scale-105 transition-transform duration-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm font-medium">
                {canViewCourses ? 'Total Courses' : 'Available Courses'}
              </p>
              <p className="text-2xl font-bold text-white mt-1">
                {loading ? '...' : stats.totalCourses}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {canViewCourses ? 'In system' : 'For you'}
              </p>
            </div>
            <div className="w-12 h-12 bg-primary-500/10 rounded-lg flex items-center justify-center">
              <MdBook className="w-6 h-6 text-primary-400" />
            </div>
          </div>
        </div>

        {/* Enrolled Courses */}
        <div className="card hover:scale-105 transition-transform duration-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm font-medium">
                {canViewCourses ? 'Active Enrollments' : 'Enrolled'}
              </p>
              <p className="text-2xl font-bold text-white mt-1">
                {loading ? '...' : stats.enrolledCourses}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Currently learning
              </p>
            </div>
            <div className="w-12 h-12 bg-blue-500/10 rounded-lg flex items-center justify-center">
              <MdPlayArrow className="w-6 h-6 text-blue-400" />
            </div>
          </div>
        </div>

        {/* Completed Courses */}
        <div className="card hover:scale-105 transition-transform duration-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm font-medium">Completed</p>
              <p className="text-2xl font-bold text-white mt-1">
                {loading ? '...' : stats.completedCourses}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                Certificates earned
              </p>
            </div>
            <div className="w-12 h-12 bg-green-500/10 rounded-lg flex items-center justify-center">
              <MdTrendingUp className="w-6 h-6 text-green-400" />
            </div>
          </div>
        </div>

        {/* Liked Courses or Users (Admin) */}
        <div className="card hover:scale-105 transition-transform duration-200">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm font-medium">
                {canViewUsers ? 'Total Users' : 'Liked Courses'}
              </p>
              <p className="text-2xl font-bold text-white mt-1">
                {loading ? '...' : (canViewUsers ? stats.totalUsers : stats.likedCourses)}
              </p>
              <p className="text-xs text-gray-500 mt-1">
                {canViewUsers ? 'Registered' : 'Favorites'}
              </p>
            </div>
            <div className="w-12 h-12 bg-red-500/10 rounded-lg flex items-center justify-center">
              {canViewUsers ? (
                <MdPeople className="w-6 h-6 text-red-400" />
              ) : (
                <MdFavorite className="w-6 h-6 text-red-400" />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Recent Activity */}
        <div className="card">
          <div className="card-header">
            <h2 className="text-xl font-semibold text-white flex items-center">
              <MdAccessTime className="w-5 h-5 mr-2 text-primary-400" />
              Recent Activity
            </h2>
          </div>
          <div className="space-y-4">
            {loading ? (
              <div className="space-y-3">
                {[1, 2, 3].map((i) => (
                  <div key={i} className="animate-pulse">
                    <div className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg">
                      <div className="w-10 h-10 bg-gray-600 rounded-full"></div>
                      <div className="flex-1">
                        <div className="h-4 bg-gray-600 rounded w-3/4 mb-2"></div>
                        <div className="h-3 bg-gray-600 rounded w-1/2"></div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <>
                <div className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors">
                  <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center">
                    <MdBook className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-white">Started "API Testing Fundamentals"</p>
                    <p className="text-sm text-gray-400">2 hours ago</p>
                  </div>
                  <span className="status-badge status-primary">New</span>
                </div>

                <div className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors">
                  <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                    <MdTrendingUp className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-white">Completed "Introduction to Testing"</p>
                    <p className="text-sm text-gray-400">1 day ago</p>
                  </div>
                  <span className="status-badge status-success">Completed</span>
                </div>

                <div className="flex items-center space-x-3 p-3 bg-gray-700 rounded-lg hover:bg-gray-600 transition-colors">
                  <div className="w-10 h-10 bg-red-500 rounded-full flex items-center justify-center">
                    <MdFavorite className="w-5 h-5 text-white" />
                  </div>
                  <div className="flex-1">
                    <p className="font-medium text-white">Liked "Performance Testing Basics"</p>
                    <p className="text-sm text-gray-400">3 days ago</p>
                  </div>
                  <span className="status-badge status-error">Liked</span>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Quick Actions */}
        <div className="card">
          <div className="card-header">
            <h2 className="text-xl font-semibold text-white flex items-center">
              <MdBarChart className="w-5 h-5 mr-2 text-primary-400" />
              Quick Actions
            </h2>
          </div>
          <div className="space-y-3">
            {canViewCourses ? (
              <>
                <button className="btn-primary w-full justify-start text-left flex items-center">
                  <MdBook className="w-5 h-5 mr-3" />
                  Manage Courses
                </button>
                {canViewUsers && (
                  <button className="btn-secondary w-full justify-start text-left flex items-center">
                    <MdPeople className="w-5 h-5 mr-3" />
                    Manage Users
                  </button>
                )}
                <button className="btn-outline w-full justify-start text-left flex items-center">
                  <MdBarChart className="w-5 h-5 mr-3" />
                  View Analytics
                </button>
              </>
            ) : (
              <>
                <button className="btn-primary w-full justify-start text-left flex items-center">
                  <MdBook className="w-5 h-5 mr-3" />
                  Browse All Courses
                </button>
                <button className="btn-secondary w-full justify-start text-left flex items-center">
                  <MdTrendingUp className="w-5 h-5 mr-3" />
                  View My Progress
                </button>
                <button className="btn-outline w-full justify-start text-left flex items-center">
                  <MdFavorite className="w-5 h-5 mr-3" />
                  Liked Courses
                </button>
              </>
            )}
          </div>

          {/* User Profile Card */}
          <div className="mt-6 p-4 bg-gray-750 rounded-lg border border-gray-600">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-primary-500 rounded-full flex items-center justify-center">
                <span className="text-white font-semibold">
                  {user?.full_name?.charAt(0).toUpperCase()}
                </span>
              </div>
              <div className="flex-1">
                <p className="font-medium text-white">{user?.full_name}</p>
                <p className="text-sm text-gray-400">{user?.email}</p>
                <div className="flex items-center mt-1">
                  <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${
                    isAdmin 
                      ? 'bg-red-500/10 text-red-400 border-red-500/20'
                      : isCoursesAdmin 
                      ? 'bg-primary-500/10 text-primary-400 border-primary-500/20'
                      : 'bg-green-500/10 text-green-400 border-green-500/20'
                  }`}>
                    {isAdmin ? 'Administrator' : isCoursesAdmin ? 'Courses Admin' : 'Student'}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DashboardPage
