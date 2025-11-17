import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import api from '../../services/apiClient'

/**
 * ProtectedRoute Component
 * Ensures user is authenticated before allowing access to route
 * Redirects to login if not authenticated
 */
export default function ProtectedRoute({ children, requiredRole = null }) {
  const navigate = useNavigate()
  const [isAuthenticated, setIsAuthenticated] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [user, setUser] = useState(null)

  useEffect(() => {
    const checkAuth = async () => {
      try {
        const response = await api.get('/api/v1/auth/me')
        if (response.data.ok) {
          const userData = response.data.user
          
          // Check if user has required role
          if (requiredRole && userData.role !== requiredRole) {
            navigate('/login')
            return
          }

          setUser(userData)
          setIsAuthenticated(true)
        } else {
          navigate('/login')
        }
      } catch (error) {
        console.error('Auth check failed:', error)
        navigate('/login')
      } finally {
        setIsLoading(false)
      }
    }

    checkAuth()
  }, [navigate, requiredRole])

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-neutral-200 dark:border-neutral-800 border-t-indigo-600 mx-auto mb-4"></div>
          <p className="text-neutral-600 dark:text-neutral-500">Verifying access...</p>
        </div>
      </div>
    )
  }

  if (!isAuthenticated) {
    return null
  }

  return children
}
