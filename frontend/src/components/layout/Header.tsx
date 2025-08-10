import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { useAuth, usePermissions } from '@/hooks';
import { APP_NAME, ROUTES } from '@/constants';
import {
  MdPerson,
  MdLogout,
  MdExpandMore,
  MdExpandLess,
  MdBook,
  MdPeople,
} from 'react-icons/md';

function Header() {
  const navigate = useNavigate();
  const { user, logout, isLoading } = useAuth();
  const { isAdmin, isCoursesAdmin, canViewUsers } = usePermissions();
  const [isProfileDropdownOpen, setIsProfileDropdownOpen] = useState(false);

  const handleLogout = async () => {
    await logout();
    navigate('/login', { replace: true });
  };

  const handleNavigation = (path: string) => {
    navigate(path);
    setIsProfileDropdownOpen(false); // Close dropdown after navigation
  };

  const getRoleDisplay = () => {
    if (isAdmin) return 'Administrator';
    if (isCoursesAdmin) return 'Courses Admin';
    return 'User';
  };

  const getRoleBadgeColor = () => {
    if (isAdmin) return 'bg-red-500/10 text-red-400 border-red-500/20';
    if (isCoursesAdmin) return 'bg-primary-500/10 text-primary-400 border-primary-500/20';
    return 'bg-green-500/10 text-green-400 border-green-500/20';
  };

  return (
    <header className="bg-gray-800 border-b border-gray-700 px-4 py-3 flex items-center justify-between">
      {/* Left Section - Logo */}
      <div className="flex items-center space-x-3">
        <div className="w-8 h-8 flex items-center justify-center">
          <img 
            src="/qacart-logo.svg" 
            alt="QAcart Logo" 
            className="w-8 h-8"
          />
        </div>
        <div className="hidden sm:block">
          <h1 className="text-xl font-bold text-white">{APP_NAME}</h1>
          <p className="text-xs text-gray-400">Learning Management System</p>
        </div>
      </div>

      {/* Right Section - User Profile */}
      <div className="flex items-center space-x-4">

        {/* User Profile Dropdown */}
        <div className="relative">
          <button
            onClick={() => setIsProfileDropdownOpen(!isProfileDropdownOpen)}
            className="flex items-center space-x-3 p-2 rounded-lg text-gray-300 hover:text-white hover:bg-gray-700 transition-colors"
            disabled={isLoading}
          >
            {/* User Avatar */}
            <div className="w-8 h-8 bg-primary-500 rounded-full flex items-center justify-center">
              <MdPerson className="w-5 h-5 text-white" />
            </div>

            {/* User Info */}
            <div className="hidden sm:block text-left">
              <p className="text-sm font-medium text-white">
                {user?.full_name || 'Loading...'}
              </p>
              <p className="text-xs text-gray-400">{user?.email}</p>
            </div>

            {/* Dropdown Arrow */}
            {isProfileDropdownOpen ? (
              <MdExpandLess className="w-4 h-4 text-gray-400" />
            ) : (
              <MdExpandMore className="w-4 h-4 text-gray-400" />
            )}
          </button>

          {/* Profile Dropdown Menu */}
          {isProfileDropdownOpen && (
            <div className="absolute right-0 mt-2 w-72 bg-gray-800 rounded-xl shadow-lg border border-gray-700 py-2 z-50">
              {/* User Info Header */}
              <div className="px-4 py-3 border-b border-gray-700">
                <p className="text-sm font-semibold text-white">{user?.full_name}</p>
                <p className="text-xs text-gray-400 mb-2">{user?.email}</p>
                <span className={`inline-flex items-center px-2 py-1 rounded-full text-xs font-medium border ${getRoleBadgeColor()}`}>
                  {getRoleDisplay()}
                </span>
              </div>

              {/* Navigation Menu Items */}
              <div className="py-1">
                <button 
                  onClick={() => handleNavigation(ROUTES.COURSES)}
                  className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-700 flex items-center space-x-2"
                >
                  <MdBook className="w-4 h-4" />
                  <span>Courses</span>
                </button>
                {canViewUsers && (
                  <button 
                    onClick={() => handleNavigation(ROUTES.USERS)}
                    className="w-full text-left px-4 py-2 text-sm text-gray-300 hover:text-white hover:bg-gray-700 flex items-center space-x-2"
                  >
                    <MdPeople className="w-4 h-4" />
                    <span>Users</span>
                  </button>
                )}
              </div>

              {/* Logout */}
              <div className="border-t border-gray-700 pt-1">
                <button
                  onClick={handleLogout}
                  disabled={isLoading}
                  className="w-full text-left px-4 py-2 text-sm text-red-400 hover:text-red-300 hover:bg-gray-700 flex items-center space-x-2 disabled:opacity-50"
                >
                  <MdLogout className="w-4 h-4" />
                  <span>{isLoading ? 'Logging out...' : 'Sign Out'}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Header;
