import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { ROUTES } from '@/constants';
import { 
  MdEmail, 
  MdLock, 
  MdPerson, 
  MdCheck,
  MdSchool
} from 'react-icons/md';

type AuthMode = 'login' | 'register';

interface LoginFormData {
  email: string;
  password: string;
}

interface RegisterFormData {
  fullName: string;
  email: string;
  password: string;
  confirmPassword: string;
}

function AuthPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<AuthMode>('login');

  // Set active tab based on current URL
  useEffect(() => {
    if (location.pathname === '/register') {
      setActiveTab('register');
    } else {
      setActiveTab('login');
    }
  }, [location.pathname]);

  // Handle tab switching
  const handleTabSwitch = (mode: AuthMode) => {
    setActiveTab(mode);
    navigate(mode === 'login' ? ROUTES.LOGIN : ROUTES.REGISTER);
  };
  
  // Login form state
  const [loginData, setLoginData] = useState<LoginFormData>({
    email: '',
    password: ''
  });

  // Register form state
  const [registerData, setRegisterData] = useState<RegisterFormData>({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  });

  const handleLoginChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setLoginData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleRegisterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setRegisterData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLoginSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement login logic
    console.log('Login:', loginData);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement registration logic
    console.log('Register:', registerData);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-900 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8">
        {/* Header */}
        <div className="text-center">
          <div className="w-20 h-20 bg-primary-500 rounded-2xl flex items-center justify-center mb-6 mx-auto">
            <MdSchool className="w-10 h-10 text-white" />
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            {activeTab === 'login' ? 'Welcome Back!' : 'Join QAcart Today!'}
          </h1>
          <p className="text-gray-400">
            {activeTab === 'login' 
              ? 'Sign in to continue your learning journey' 
              : 'Start your professional QA testing career'
            }
          </p>
        </div>

        {/* Tab Navigation */}
        <div className="bg-gray-800 rounded-xl p-1 border border-gray-700">
          <div className="grid grid-cols-2 gap-1">
            <button
              onClick={() => handleTabSwitch('login')}
              className={`
                relative py-3 px-4 text-sm font-medium rounded-lg transition-all duration-200
                ${activeTab === 'login'
                  ? 'bg-primary-500 text-white shadow-lg'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-750'
                }
              `}
            >
              Sign In
            </button>
            <button
              onClick={() => handleTabSwitch('register')}
              className={`
                relative py-3 px-4 text-sm font-medium rounded-lg transition-all duration-200
                ${activeTab === 'register'
                  ? 'bg-primary-500 text-white shadow-lg'
                  : 'text-gray-400 hover:text-gray-200 hover:bg-gray-750'
                }
              `}
            >
              Create Account
            </button>
          </div>
        </div>

        {/* Form Container */}
        <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700 shadow-2xl">
          {/* Login Form */}
          {activeTab === 'login' && (
            <div className="animate-in fade-in duration-300">
              <form onSubmit={handleLoginSubmit} className="space-y-6">
              {/* Email Field */}
              <div>
                <label htmlFor="login-email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    id="login-email"
                    name="email"
                    type="email"
                    value={loginData.email}
                    onChange={handleLoginChange}
                    className="input-field pl-12 pr-4"
                    placeholder="Enter your email"
                    required
                  />
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <MdEmail className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="login-password" className="block text-sm font-medium text-gray-300 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="login-password"
                    name="password"
                    type="password"
                    value={loginData.password}
                    onChange={handleLoginChange}
                    className="input-field pl-12 pr-4"
                    placeholder="Enter your password"
                    required
                  />
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <MdLock className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </div>



              {/* Sign In Button */}
              <button
                type="submit"
                className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:ring-offset-2 focus:ring-offset-gray-800"
              >
                Sign In
              </button>
              </form>
            </div>
          )}

          {/* Register Form */}
          {activeTab === 'register' && (
            <div className="animate-in fade-in duration-300">
              <form onSubmit={handleRegisterSubmit} className="space-y-5">
              {/* Full Name Field */}
              <div>
                <label htmlFor="register-fullName" className="block text-sm font-medium text-gray-300 mb-2">
                  Full Name
                </label>
                <div className="relative">
                  <input
                    id="register-fullName"
                    name="fullName"
                    type="text"
                    value={registerData.fullName}
                    onChange={handleRegisterChange}
                    className="input-field pl-12 pr-4"
                    placeholder="Enter your full name"
                    required
                  />
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <MdPerson className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="register-email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email Address
                </label>
                <div className="relative">
                  <input
                    id="register-email"
                    name="email"
                    type="email"
                    value={registerData.email}
                    onChange={handleRegisterChange}
                    className="input-field pl-12 pr-4"
                    placeholder="Enter your email"
                    required
                  />
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <MdEmail className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="register-password" className="block text-sm font-medium text-gray-300 mb-2">
                  Password
                </label>
                <div className="relative">
                  <input
                    id="register-password"
                    name="password"
                    type="password"
                    value={registerData.password}
                    onChange={handleRegisterChange}
                    className="input-field pl-12 pr-4"
                    placeholder="Create a strong password"
                    required
                  />
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <MdLock className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
                <p className="text-xs text-gray-400 mt-1">Must be at least 8 characters</p>
              </div>

              {/* Confirm Password Field */}
              <div>
                <label htmlFor="register-confirmPassword" className="block text-sm font-medium text-gray-300 mb-2">
                  Confirm Password
                </label>
                <div className="relative">
                  <input
                    id="register-confirmPassword"
                    name="confirmPassword"
                    type="password"
                    value={registerData.confirmPassword}
                    onChange={handleRegisterChange}
                    className="input-field pl-12 pr-4"
                    placeholder="Confirm your password"
                    required
                  />
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <MdCheck className="w-5 h-5 text-gray-400" />
                  </div>
                </div>
              </div>



              {/* Create Account Button */}
              <button
                type="submit"
                className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:ring-offset-2 focus:ring-offset-gray-800"
              >
                Create Account
              </button>
              </form>
            </div>
          )}
        </div>


      </div>
    </div>
  );
}

export default AuthPage;
