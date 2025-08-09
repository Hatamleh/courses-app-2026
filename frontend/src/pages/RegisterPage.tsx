import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ROUTES } from '@/constants';

const RegisterPage = () => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    confirmPassword: ''
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData(prev => ({
      ...prev,
      [e.target.name]: e.target.value
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // TODO: Implement registration logic
    console.log('Register:', formData)
  }

  return (
    <div className="min-h-screen flex bg-gray-900">
      {/* Left side - Branding */}
      <div className="hidden lg:flex lg:w-1/2 items-center justify-center p-12 bg-gray-900">
        <div className="text-center">
          <div className="w-24 h-24 bg-primary-500 rounded-2xl flex items-center justify-center mb-8 mx-auto">
            <span className="text-4xl">🚀</span>
          </div>
          <h1 className="text-4xl font-bold text-white mb-4">Start Your Journey</h1>
          <p className="text-gray-400 text-lg max-w-md">
            Transform your career with professional QA testing courses. Learn from industry experts and get certified.
          </p>
          <div className="mt-8 grid grid-cols-1 gap-4 text-left max-w-sm mx-auto">
            <div className="flex items-center text-gray-300">
              <span className="text-green-400 mr-3">✓</span>
              <span>Industry-recognized certification</span>
            </div>
            <div className="flex items-center text-gray-300">
              <span className="text-green-400 mr-3">✓</span>
              <span>Hands-on practical projects</span>
            </div>
            <div className="flex items-center text-gray-300">
              <span className="text-green-400 mr-3">✓</span>
              <span>Expert instructor support</span>
            </div>
          </div>
        </div>
      </div>

      {/* Right side - Register Form */}
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="w-full max-w-md">
          {/* Mobile Logo */}
          <div className="text-center mb-8 lg:hidden">
            <div className="w-16 h-16 bg-primary-500 rounded-xl flex items-center justify-center mb-4 mx-auto">
              <span className="text-2xl">🚀</span>
            </div>
            <h1 className="text-2xl font-bold text-white">QAcart Courses</h1>
          </div>

          {/* Form Header */}
          <div className="text-center mb-8">
            <h2 className="text-3xl font-bold text-white mb-2">Create Account</h2>
            <p className="text-gray-400">Join thousands of QA professionals worldwide.</p>
          </div>

          {/* Register Form */}
          <div className="bg-gray-800 rounded-2xl p-8 border border-gray-700 shadow-2xl">
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Full Name Field */}
              <div>
                <label htmlFor="fullName" className="block text-sm font-medium text-gray-300 mb-2">
                  Full Name
                </label>
                <input
                  id="fullName"
                  name="fullName"
                  type="text"
                  value={formData.fullName}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder="Enter your full name"
                  required
                />
              </div>

              {/* Email Field */}
              <div>
                <label htmlFor="email" className="block text-sm font-medium text-gray-300 mb-2">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder="Enter your email"
                  required
                />
              </div>

              {/* Password Field */}
              <div>
                <label htmlFor="password" className="block text-sm font-medium text-gray-300 mb-2">
                  Password
                </label>
                <input
                  id="password"
                  name="password"
                  type="password"
                  value={formData.password}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder="Create a strong password"
                  required
                />
                <p className="text-xs text-gray-400 mt-1">Must be at least 8 characters long</p>
              </div>

              {/* Confirm Password Field */}
              <div>
                <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-300 mb-2">
                  Confirm Password
                </label>
                <input
                  id="confirmPassword"
                  name="confirmPassword"
                  type="password"
                  value={formData.confirmPassword}
                  onChange={handleChange}
                  className="w-full px-4 py-3 bg-gray-700 border border-gray-600 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                  placeholder="Confirm your password"
                  required
                />
              </div>

              {/* Terms Agreement */}
              <div className="flex items-start pt-2">
                <input
                  type="checkbox"
                  required
                  className="w-4 h-4 mt-1 text-primary-500 bg-gray-700 border-gray-600 rounded focus:ring-primary-500"
                />
                <span className="ml-3 text-sm text-gray-300">
                  I agree to the{' '}
                  <button type="button" className="text-primary-500 hover:underline">Terms of Service</button>
                  {' '}and{' '}
                  <button type="button" className="text-primary-500 hover:underline">Privacy Policy</button>
                </span>
              </div>

              {/* Create Account Button */}
              <button 
                type="submit" 
                className="w-full bg-primary-500 hover:bg-primary-600 text-white font-semibold py-3 px-4 rounded-xl transition-all duration-200 transform hover:scale-105 focus:outline-none focus:ring-2 focus:ring-primary-500/30 focus:ring-offset-2 focus:ring-offset-gray-800"
              >
                Create Account
              </button>
            </form>

            {/* Divider */}
            <div className="mt-8 relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-gray-600"></div>
              </div>
              <div className="relative flex justify-center text-sm">
                <span className="px-4 bg-gray-800 text-gray-400">Already have an account?</span>
              </div>
            </div>

            {/* Sign In Link */}
            <div className="mt-6">
              <Link 
                to={ROUTES.LOGIN} 
                className="w-full flex justify-center py-3 px-4 border border-gray-600 rounded-xl text-gray-300 bg-transparent hover:bg-gray-700 hover:border-gray-500 transition-all duration-200 font-medium"
              >
                Sign In Instead
              </Link>
            </div>
          </div>

          {/* Footer */}
          <div className="mt-8 text-center">
            <p className="text-xs text-gray-500">
              Join 50,000+ QA professionals already learning with QAcart
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default RegisterPage