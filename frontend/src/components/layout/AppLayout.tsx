import { type ReactNode } from 'react'
import { Link, useLocation } from 'react-router-dom'

interface AppLayoutProps {
  children: ReactNode
}

const AppLayout = ({ children }: AppLayoutProps) => {
  const location = useLocation()

  const navigation = [
    { name: 'Dashboard', href: '/', icon: '🏠' },
    { name: 'Courses', href: '/courses', icon: '📚' },
    { name: 'Users', href: '/users', icon: '👥' },
  ]

  return (
    <div className="min-h-screen" style={{ backgroundColor: 'var(--gray-900)' }}>
      {/* Header */}
      <header className="card-header border-b" style={{ backgroundColor: 'var(--gray-800)', borderColor: 'var(--gray-700)' }}>
        <div className="flex items-center justify-between px-6 py-4">
          <div className="flex items-center gap-8">
            <h1 className="text-xl font-bold text-primary">QAcart Courses</h1>
            
            {/* Navigation */}
            <nav className="hidden md:flex items-center gap-6">
              {navigation.map((item) => (
                <Link
                  key={item.name}
                  to={item.href}
                  className={`flex items-center gap-2 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    location.pathname === item.href
                      ? 'bg-primary text-white'
                      : 'text-gray-300 hover:text-white hover:bg-gray-700'
                  }`}
                >
                  <span>{item.icon}</span>
                  {item.name}
                </Link>
              ))}
            </nav>
          </div>

          {/* User Menu */}
          <div className="flex items-center gap-4">
            <div className="text-right">
              <p className="text-sm font-medium text-white">John Doe</p>
              <p className="text-xs text-muted">USER</p>
            </div>
            <button className="btn-secondary">Logout</button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main style={{ backgroundColor: 'var(--gray-900)' }}>
        {children}
      </main>
    </div>
  )
}

export default AppLayout
