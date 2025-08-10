import { type ReactNode } from 'react'
import Header from './Header'
import Footer from './Footer'
import { ErrorBoundary } from '../common'

interface AppLayoutProps {
  children: ReactNode
}

const AppLayout = ({ children }: AppLayoutProps) => {
  return (
    <div className="min-h-screen bg-gray-900 flex flex-col">
      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="flex-1 p-6 bg-gray-900 overflow-auto">
        <div className="max-w-7xl mx-auto">
          <ErrorBoundary>
            {children}
          </ErrorBoundary>
        </div>
      </main>

      {/* Footer */}
      <Footer />
    </div>
  )
}

export default AppLayout
