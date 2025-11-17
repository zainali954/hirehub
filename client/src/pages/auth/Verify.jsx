import { useState, useEffect } from 'react'
import { useSearchParams, useNavigate, useLocation } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../../services/apiClient'
import AuthIllustration from '../../components/AuthIllustration'
import LogoBrand from '../../components/LogoBrand'
import ThemeToggle from '../../components/ThemeToggle'

export default function Verify() {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const location = useLocation()
  const [loading, setLoading] = useState(false)
  const [resendLoading, setResendLoading] = useState(false)
  const [cooldown, setCooldown] = useState(0)
  const [verified, setVerified] = useState(false)

  const userId = searchParams.get('id')
  const tokenParam = searchParams.get('token')
  const userRole = location.state?.role

  // Auto-verify if token is in URL
  useEffect(() => {
    if (tokenParam && userId && !verified) {
      autoVerify(tokenParam)
    }
  }, [tokenParam, userId, verified])

  // Cooldown timer for resend button
  useEffect(() => {
    if (cooldown > 0) {
      const timer = setTimeout(() => setCooldown(cooldown - 1), 1000)
      return () => clearTimeout(timer)
    }
  }, [cooldown])

  const autoVerify = async (token) => {
    setLoading(true)
    try {
      const response = await api.post('/api/v1/auth/verify', {
        userId,
        token
      })

      if (response.data.ok) {
        // Store the token if provided
        if (response.data.token) {
          localStorage.setItem('token', response.data.token)
        }
        
        toast.success('Email verified successfully! ✅')
        setVerified(true)
        
        // Redirect to role selection
        setTimeout(() => {
          navigate('/role-selection')
        }, 1500)
      }
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Verification failed'
      
      // If already verified, redirect appropriately
      if (errorMessage === 'Email already verified') {
        toast.success('Email already verified! Moving to dashboard...')
        setVerified(true)
        setTimeout(() => {
          navigate('/role-selection')
        }, 1000)
      } else {
        toast.error(errorMessage)
      }
      console.error('Auto-verify error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCheckVerification = async (e) => {
    e.preventDefault()

    if (!userId) {
      toast.error('User ID is missing')
      return
    }

    setLoading(true)
    try {
      const response = await api.get(`/api/v1/auth/check-verification/${userId}`)
      
      if (response.data.isVerified) {
        toast.success('Your email is verified! Moving to next step...')
        setVerified(true)
        setTimeout(() => {
          navigate('/role-selection')
        }, 1500)
      } else {
        toast.error('Email not yet verified. Check your inbox for the verification link.')
      }
    } catch (error) {
      toast.error('Failed to check verification status')
      console.error('Check verification error:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleResendEmail = async (e) => {
    e.preventDefault()

    if (!userId) {
      toast.error('User ID is missing')
      return
    }

    setResendLoading(true)
    try {
      const response = await api.post('/api/v1/auth/resend-verification', {
        userId
      })

      if (response.data.ok) {
        toast.success('Verification email sent! Check your inbox.')
        setCooldown(60)
      }
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to resend email'
      toast.error(errorMessage)
      console.error('Resend error:', error)
    } finally {
      setResendLoading(false)
    }
  }

  const handleLogout = async () => {
    try {
      await api.post('/api/v1/auth/logout')
      toast.success('Logged out successfully')
      navigate('/login')
    } catch (error) {
      toast.error('Logout failed')
      console.error('Logout error:', error)
    }
  }

  if (verified) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        <div className="text-center">
          <div className="text-6xl mb-4">✅</div>
          <h1 className="text-2xl font-bold mb-2">Email Verified!</h1>
          <p className="text-gray-600 dark:text-gray-400 mb-4">
            {userRole === 'company' ? 'Redirecting to onboarding...' : 'Redirecting to dashboard...'}
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen grid md:grid-cols-2 relative bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <div className="absolute top-4 left-4 md:left-6 flex items-center gap-3">
        <LogoBrand />
        <ThemeToggle />
      </div>
      <div className="hidden md:block">
        <AuthIllustration 
          title="Almost there" 
          subtitle="Verify your email to complete your registration." 
        />
      </div>
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-gray-200 dark:border-gray-800 p-6 bg-white dark:bg-gray-900" data-reveal>
            <h1 className="text-xl font-semibold">Verify your email</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">
              {loading ? 'Verifying your email...' : 'Check your inbox for a verification link'}
            </p>

            {loading ? (
              <div className="mt-6 text-center">
                <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-indigo-600 mx-auto mb-4"></div>
                <p className="text-gray-600 dark:text-gray-400">Verifying your email...</p>
              </div>
            ) : (
              <form className="mt-6 grid gap-4" onSubmit={handleCheckVerification}>
                <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded">
                  <p className="text-sm text-blue-900 dark:text-blue-200">
                    ✉️ We've sent a verification link to your email. Click the link to verify your account.
                  </p>
                </div>

                <button 
                  type="submit"
                  disabled={loading}
                  className="w-full px-4 py-2 rounded text-white bg-gradient-to-r from-indigo-600 to-fuchsia-600 disabled:from-gray-400 disabled:to-gray-500 font-medium hover:opacity-95 transition"
                >
                  {loading ? 'Checking...' : 'Already Verified?'}
                </button>

                <button 
                  type="button"
                  onClick={handleResendEmail}
                  disabled={resendLoading || cooldown > 0}
                  className="w-full px-4 py-2 rounded text-indigo-600 dark:text-indigo-400 border border-indigo-600 dark:border-indigo-400 hover:bg-indigo-50 dark:hover:bg-gray-800 disabled:opacity-50 font-medium transition"
                >
                  {cooldown > 0 ? `Resend in ${cooldown}s` : 'Resend Email'}
                </button>

                <button 
                  type="button"
                  onClick={handleLogout}
                  className="w-full px-4 py-2 rounded text-red-600 dark:text-red-400 border border-red-600 dark:border-red-400 hover:bg-red-50 dark:hover:bg-gray-800 font-medium transition"
                >
                  Logout
                </button>
              </form>
            )}

            <div className="mt-6 p-3 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded">
              <p className="text-xs text-amber-900 dark:text-amber-200">
                <strong>💡 Tip:</strong> Check spam/junk folder if you don't see the email. If the link expires, use the resend button above.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
