import { useEffect, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import api from '../../services/apiClient'

export default function CompanyProtectedRoute({ children }) {
  const location = useLocation()
  const [loading, setLoading] = useState(true)
  const [company, setCompany] = useState(null)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        // Check if user is authenticated
        const userResponse = await api.get('/api/v1/auth/me')
        if (!userResponse.data.ok || !userResponse.data.user) {
          setLoading(false)
          return
        }

        const userData = userResponse.data.user
        setUser(userData)

        // Check if user is a company
        if (userData.role !== 'company') {
          setLoading(false)
          return
        }

        // Check if company profile exists and is onboarded
        if (userData.companyId) {
          const companyResponse = await api.get(`/api/v1/company/${userData.companyId}`)
          if (companyResponse.data.ok) {
            setCompany(companyResponse.data.company)
          }
        }
      } catch (error) {
        console.error('Auth check failed:', error)
      } finally {
        setLoading(false)
      }
    }

    checkAuth()
  }, [])

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-gray-200 dark:border-gray-800 border-t-indigo-600 rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading...</p>
        </div>
      </div>
    )
  }

  // Not authenticated - redirect to login
  if (!user) {
    return <Navigate to="/login" state={{ from: location }} replace />
  }

  // No role selected - redirect to role selection
  if (!user.role || user.role === 'user') {
    return <Navigate to="/role-selection" replace />
  }

  // Not a company user - redirect to appropriate dashboard
  if (user.role !== 'company') {
    if (user.role === 'jobseeker') {
      return <Navigate to="/feed" replace />
    }
    return <Navigate to="/dashboard" replace />
  }

  // Company not onboarded - redirect to onboarding
  if (!company || !company.isOnboarded) {
    return <Navigate to="/company/onboarding" replace />
  }

  // All checks passed - render the protected content
  return children
}
