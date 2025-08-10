import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom'
import { AuthProvider } from '@/hooks'
import { UserRole } from '@/types/api'
import AppLayout from './AppLayout'
import ProtectedRoute from './ProtectedRoute'
import AuthGuard from './AuthGuard'
import AuthPage from '../../pages/AuthPage'
import CoursesPage from '../../pages/CoursesPage'
import UsersPage from '../../pages/UsersPage'

const AppRouter = () => {
  return (
    <BrowserRouter>
      <AuthProvider>
        <Routes>
        {/* Public Routes - redirect authenticated users */}
        <Route path="/login" element={
          <AuthGuard requireAuth={false} redirectTo="/courses">
            <AuthPage />
          </AuthGuard>
        } />
        <Route path="/register" element={
          <AuthGuard requireAuth={false} redirectTo="/courses">
            <AuthPage />
          </AuthGuard>
        } />

        {/* Protected Routes */}
        <Route path="/" element={<Navigate to="/courses" replace />} />

        <Route path="/courses" element={
          <ProtectedRoute>
            <AppLayout>
              <CoursesPage />
            </AppLayout>
          </ProtectedRoute>
        } />

        <Route path="/users" element={
          <ProtectedRoute requireRoles={[UserRole.ADMIN]}>
            <AppLayout>
              <UsersPage />
            </AppLayout>
          </ProtectedRoute>
        } />

        {/* Redirect any unknown routes to courses */}
        <Route path="*" element={<Navigate to="/courses" replace />} />
        </Routes>
      </AuthProvider>
    </BrowserRouter>
  )
}

export default AppRouter
