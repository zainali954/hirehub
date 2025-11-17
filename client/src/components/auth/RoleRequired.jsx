import { useEffect, useState } from 'react'
import { Navigate, useLocation } from 'react-router-dom'
import api from '../../services/apiClient'

/**
 * RoleRequired - Ensures user has selected a role before accessing protected routes
 * Redirects to /role-selection if user has no role or role is 'user'
 */
export default function RoleRequired({ children, allowedRoles = [] }) {
  const location = useLocation()
  const [loading, setLoading] = useState(true)
  const [user, setUser] = useState(null)
  const [hasRole, setHasRole] = useState(false)

  useEffect(() => {
    const checkRole = async () => {
      try {
        const response = await api.get('/api/v1/auth/me')
        
        if (response.data.ok && response.data.user) {
          const userData = response.data.user
          setUser(userData)

          // If no specific roles required, just check if user has any valid role
          if (allowedRoles.length === 0) {
            const validRole = userData.role && userData.role !== 'user'
            setHasRole(validRole)
          } else {
            // Check if user's role is in the allowed list
            setHasRole(allowedRoles.includes(userData.role))
          }
        }
      } catch (error) {
        console.error('Role check failed:', error)
        // If unauthorized, user will be null and redirect to login
      } finally {
        setLoading(false)
      }
    }

    checkRole()
  }, [allowedRoles])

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

  // User has a role but not the right one for this route
  if (!hasRole && allowedRoles.length > 0) {
    // Redirect to appropriate dashboard based on user's role
    if (user.role === 'jobseeker') {
      return <Navigate to="/dashboard" replace />
    } else if (user.role === 'company') {
      return <Navigate to="/company/dashboard" replace />
    } else if (user.role === 'admin') {
      return <Navigate to="/dashboard" replace />
    }
    // Fallback to role selection if role is unknown
    return <Navigate to="/role-selection" replace />
  }

  // All checks passed - render the protected content
  return children
}
