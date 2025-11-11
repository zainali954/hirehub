import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import AuthIllustration from '../../components/AuthIllustration'
import LogoBrand from '../../components/LogoBrand'
import ThemeToggle from '../../components/ThemeToggle'
import api from '../../services/apiClient'

export default function Login() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ email: '', password: '' })
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!form.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!emailRegex.test(form.email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!form.password) {
      newErrors.password = 'Password is required'
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setForm(prev => ({
      ...prev,
      [name]: value
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  async function submit(e) {
    e.preventDefault()

    if (!validateForm()) {
      return
    }

    setLoading(true)

    try {
      const response = await api.post('/api/v1/auth/login', {
        email: form.email,
        password: form.password
      })

      if (response.data.ok) {
        const user = response.data.user
        toast.success('Logged in successfully!')
        
        // If user not verified, redirect to verify page
        if (!user.isVerified) {
          navigate(`/verify?id=${user._id}`)
        } else {
          // If verified, redirect to dashboard
          navigate('/dashboard')
        }
      }
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to login'
      toast.error(errorMessage)
      console.error('Login error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen grid md:grid-cols-2 relative bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      <div className="absolute top-4 left-4 md:left-6 flex items-center gap-3">
        <LogoBrand />
        <ThemeToggle />
      </div>
      <div className="hidden md:block">
        <AuthIllustration title="Welcome back" subtitle="Pick up where you left off." />
      </div>
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="rounded-2xl border border-gray-200 dark:border-gray-800 p-6 bg-white dark:bg-gray-900" data-reveal>
            <h1 className="text-xl font-semibold">Sign in</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Good to see you again.</p>
            <form className="mt-6 grid gap-4" onSubmit={submit}>
              <div>
                <label className="block text-sm mb-1">Email</label>
                <input 
                  className={`w-full rounded-md border ${
                    errors.email ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                  } bg-white dark:bg-gray-800 px-3 py-2`} 
                  type="email" 
                  placeholder="you@example.com" 
                  name="email"
                  value={form.email} 
                  onChange={handleChange} 
                />
                {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
              </div>
              <div>
                <label className="block text-sm mb-1">Password</label>
                <input 
                  className={`w-full rounded-md border ${
                    errors.password ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                  } bg-white dark:bg-gray-800 px-3 py-2`} 
                  type="password" 
                  placeholder="••••••••" 
                  name="password"
                  value={form.password} 
                  onChange={handleChange} 
                />
                {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
              </div>
              <button 
                type="submit"
                disabled={loading}
                className="mt-2 inline-flex justify-center px-4 py-2 rounded text-white bg-gradient-to-r from-indigo-600 to-fuchsia-600 disabled:from-gray-400 disabled:to-gray-500"
              >
                {loading ? 'Signing in...' : 'Sign in'}
              </button>
            </form>
            <p className="text-sm text-gray-600 mt-4">Don't have an account? <Link to="/signup" className="text-indigo-600">Create one</Link></p>
          </div>
        </div>
      </div>
    </div>
  )
}
