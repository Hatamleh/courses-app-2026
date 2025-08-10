import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks';
import { ROUTES } from '@/constants';
import { ErrorDisplay } from '@/components/common';
import Footer from '@/components/layout/Footer';
import {
  MdEmail,
  MdLock,
  MdPerson,
  MdCheck,
  MdSchool,
  MdVisibility,
  MdVisibilityOff,
  MdError,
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

interface FormErrors {
  email?: string;
  password?: string;
  fullName?: string;
  confirmPassword?: string;
  submit?: string;
}

function AuthPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { login, register, isLoading, error: authError, clearError } = useAuth();
  const [activeTab, setActiveTab] = useState<AuthMode>('login');

  // Form validation and UI state
  const [errors, setErrors] = useState<FormErrors>({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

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
    // Clear errors and reset forms when switching tabs
    setErrors({});
    clearError();
    setIsSubmitting(false);
    setShowPassword(false);
    setShowConfirmPassword(false);
  };

  // Clear errors when auth error changes or user starts typing
  useEffect(() => {
    if (authError) {
      setErrors(prev => ({ ...prev, submit: authError }));
    }
  }, [authError]);

  // Form validation functions
  const validateEmail = (email: string): string | undefined => {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email) return 'Email is required';
    if (!emailRegex.test(email)) return 'Please enter a valid email address';
    return undefined;
  };

  const validatePassword = (password: string): string | undefined => {
    if (!password) return 'Password is required';
    if (password.length < 8) return 'Password must be at least 8 characters';
    return undefined;
  };

  const validateFullName = (fullName: string): string | undefined => {
    if (!fullName) return 'Full name is required';
    if (fullName.trim().length < 2) return 'Full name must be at least 2 characters';
    return undefined;
  };

  const validateConfirmPassword = (password: string, confirmPassword: string): string | undefined => {
    if (!confirmPassword) return 'Please confirm your password';
    if (password !== confirmPassword) return 'Passwords do not match';
    return undefined;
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

    // Clear field-specific errors when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined,
        submit: undefined
      }));
    }
    clearError();
  };

  const handleRegisterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setRegisterData(prev => ({
      ...prev,
      [name]: value
    }));

    // Clear field-specific errors when user starts typing
    if (errors[name as keyof FormErrors]) {
      setErrors(prev => ({
        ...prev,
        [name]: undefined,
        submit: undefined
      }));
    }
    clearError();
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});
    clearError();

    // Validate form
    const newErrors: FormErrors = {};
    const emailError = validateEmail(loginData.email);
    const passwordError = validatePassword(loginData.password);

    if (emailError) newErrors.email = emailError;
    if (passwordError) newErrors.password = passwordError;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsSubmitting(false);
      return;
    }

    // Attempt login
    try {
      const success = await login({
        email: loginData.email,
        password: loginData.password,
      });

      if (success) {
        // Login successful - clear any error messages and redirect immediately
        setErrors({});
        clearError();
        navigate(ROUTES.COURSES, { replace: true });
        return; // Exit immediately to prevent any further state updates
      } else {
        // Login failed - error is handled by auth context
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error('Login error:', error);
      setIsSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setErrors({});
    clearError();

    // Validate form
    const newErrors: FormErrors = {};
    const fullNameError = validateFullName(registerData.fullName);
    const emailError = validateEmail(registerData.email);
    const passwordError = validatePassword(registerData.password);
    const confirmPasswordError = validateConfirmPassword(registerData.password, registerData.confirmPassword);

    if (fullNameError) newErrors.fullName = fullNameError;
    if (emailError) newErrors.email = emailError;
    if (passwordError) newErrors.password = passwordError;
    if (confirmPasswordError) newErrors.confirmPassword = confirmPasswordError;

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      setIsSubmitting(false);
      return;
    }

    // Attempt registration
    try {
      const success = await register({
        full_name: registerData.fullName,
        email: registerData.email,
        password: registerData.password,
      });

      if (success) {
        // Registration successful - clear any error messages and redirect immediately
        setErrors({});
        clearError();
        navigate(ROUTES.COURSES, { replace: true });
        return; // Exit immediately to prevent any further state updates
      } else {
        // Registration failed - error is handled by auth context
        setIsSubmitting(false);
      }
    } catch (error) {
      console.error('Registration error:', error);
      setIsSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-gray-900">
      <div className="flex-1 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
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
          {/* Error Message */}
          {(errors.submit || authError) && (
            <div className="mb-6">
              <ErrorDisplay
                type="error"
                message={errors.submit || authError || undefined}
                size="small"
                onDismiss={clearError}
              />
            </div>
          )}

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
                    className={`input-field pl-12 pr-4 ${errors.email ? 'border-red-500 focus:border-red-500' : ''}`}
                    placeholder="Enter your email"
                    required
                  />
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <MdEmail className={`w-5 h-5 ${errors.email ? 'text-red-400' : 'text-gray-400'}`} />
                  </div>
                </div>
                {errors.email && (
                  <p className="mt-1 text-xs text-red-400 flex items-center space-x-1">
                    <MdError className="w-3 h-3" />
                    <span>{errors.email}</span>
                  </p>
                )}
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
                    type={showPassword ? 'text' : 'password'}
                    value={loginData.password}
                    onChange={handleLoginChange}
                    className={`input-field pl-12 pr-12 ${errors.password ? 'border-red-500 focus:border-red-500' : ''}`}
                    placeholder="Enter your password"
                    required
                  />
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <MdLock className={`w-5 h-5 ${errors.password ? 'text-red-400' : 'text-gray-400'}`} />
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-300 transition-colors"
                  >
                    {showPassword ? <MdVisibilityOff className="w-5 h-5" /> : <MdVisibility className="w-5 h-5" />}
                  </button>
                </div>
                {errors.password && (
                  <p className="mt-1 text-xs text-red-400 flex items-center space-x-1">
                    <MdError className="w-3 h-3" />
                    <span>{errors.password}</span>
                  </p>
                )}
              </div>



              {/* Sign In Button */}
              <button
                type="submit"
                disabled={isSubmitting || isLoading}
                className="w-full bg-primary-500 hover:bg-primary-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-105 disabled:hover:scale-100 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:ring-offset-2 focus:ring-offset-gray-800 flex items-center justify-center space-x-2"
              >
                {(isSubmitting || isLoading) ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Signing In...</span>
                  </>
                ) : (
                  <span>Sign In</span>
                )}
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
                    className={`input-field pl-12 pr-4 ${errors.fullName ? 'border-red-500 focus:border-red-500' : ''}`}
                    placeholder="Enter your full name"
                    required
                  />
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <MdPerson className={`w-5 h-5 ${errors.fullName ? 'text-red-400' : 'text-gray-400'}`} />
                  </div>
                </div>
                {errors.fullName && (
                  <p className="mt-1 text-xs text-red-400 flex items-center space-x-1">
                    <MdError className="w-3 h-3" />
                    <span>{errors.fullName}</span>
                  </p>
                )}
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
                    className={`input-field pl-12 pr-4 ${errors.email ? 'border-red-500 focus:border-red-500' : ''}`}
                    placeholder="Enter your email"
                    required
                  />
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <MdEmail className={`w-5 h-5 ${errors.email ? 'text-red-400' : 'text-gray-400'}`} />
                  </div>
                </div>
                {errors.email && (
                  <p className="mt-1 text-xs text-red-400 flex items-center space-x-1">
                    <MdError className="w-3 h-3" />
                    <span>{errors.email}</span>
                  </p>
                )}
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
                    type={showPassword ? 'text' : 'password'}
                    value={registerData.password}
                    onChange={handleRegisterChange}
                    className={`input-field pl-12 pr-12 ${errors.password ? 'border-red-500 focus:border-red-500' : ''}`}
                    placeholder="Create a strong password"
                    required
                  />
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <MdLock className={`w-5 h-5 ${errors.password ? 'text-red-400' : 'text-gray-400'}`} />
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-300 transition-colors"
                  >
                    {showPassword ? <MdVisibilityOff className="w-5 h-5" /> : <MdVisibility className="w-5 h-5" />}
                  </button>
                </div>
                {errors.password ? (
                  <p className="mt-1 text-xs text-red-400 flex items-center space-x-1">
                    <MdError className="w-3 h-3" />
                    <span>{errors.password}</span>
                  </p>
                ) : (
                  <p className="text-xs text-gray-400 mt-1">Must be at least 8 characters</p>
                )}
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
                    type={showConfirmPassword ? 'text' : 'password'}
                    value={registerData.confirmPassword}
                    onChange={handleRegisterChange}
                    className={`input-field pl-12 pr-12 ${errors.confirmPassword ? 'border-red-500 focus:border-red-500' : ''}`}
                    placeholder="Confirm your password"
                    required
                  />
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <MdCheck className={`w-5 h-5 ${errors.confirmPassword ? 'text-red-400' : 'text-gray-400'}`} />
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-gray-400 hover:text-gray-300 transition-colors"
                  >
                    {showConfirmPassword ? <MdVisibilityOff className="w-5 h-5" /> : <MdVisibility className="w-5 h-5" />}
                  </button>
                </div>
                {errors.confirmPassword && (
                  <p className="mt-1 text-xs text-red-400 flex items-center space-x-1">
                    <MdError className="w-3 h-3" />
                    <span>{errors.confirmPassword}</span>
                  </p>
                )}
              </div>



              {/* Create Account Button */}
              <button
                type="submit"
                disabled={isSubmitting || isLoading}
                className="w-full bg-primary-500 hover:bg-primary-600 disabled:bg-gray-600 disabled:cursor-not-allowed text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-105 disabled:hover:scale-100 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:ring-offset-2 focus:ring-offset-gray-800 flex items-center justify-center space-x-2"
              >
                {(isSubmitting || isLoading) ? (
                  <>
                    <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                    <span>Creating Account...</span>
                  </>
                ) : (
                  <span>Create Account</span>
                )}
              </button>
              </form>
            </div>
          )}
        </div>

      </div>
      </div>
      
      {/* Footer */}
      <Footer />
    </div>
  );
}

export default AuthPage;
