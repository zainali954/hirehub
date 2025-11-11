import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import RoleToggle from '../../components/RoleToggle'
import AuthIllustration from '../../components/AuthIllustration'
import LogoBrand from '../../components/LogoBrand'
import ThemeToggle from '../../components/ThemeToggle'
import api from '../../services/apiClient'

export default function Signup() {
  const navigate = useNavigate()
  const [role, setRole] = useState('seeker')
  const [loading, setLoading] = useState(false)
  const [form, setForm] = useState({ fullName: '', email: '', password: '', confirmPassword: '', company: '' })
  const [errors, setErrors] = useState({})

  const validateForm = () => {
    const newErrors = {}

    if (role === 'seeker') {
      if (!form.fullName.trim()) {
        newErrors.fullName = 'Full name is required'
      }
    } else {
      if (!form.company.trim()) {
        newErrors.company = 'Company name is required'
      }
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
    if (!form.email.trim()) {
      newErrors.email = 'Email is required'
    } else if (!emailRegex.test(form.email)) {
      newErrors.email = 'Please enter a valid email'
    }

    if (!form.password) {
      newErrors.password = 'Password is required'
    } else if (form.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters'
    }

    if (!form.confirmPassword) {
      newErrors.confirmPassword = 'Please confirm your password'
    } else if (form.password !== form.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match'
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
      const response = await api.post('/api/v1/auth/signup', {
        fullName: role === 'seeker' ? form.fullName : form.company,
        email: form.email,
        password: form.password
      })

      if (response.data.ok) {
        toast.success('Account created! Please check your email to verify your account.')
        // Redirect to verify page with user id
        navigate(`/verify?id=${response.data.user.id}`)
      }
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to create account'
      toast.error(errorMessage)
      console.error('Signup error:', error)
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
        <AuthIllustration title="Create your HireHub account" subtitle="Pick your journey: land your next role or hire top talent." />
      </div>
      <div className="flex items-center justify-center p-6">
        <div className="w-full max-w-md">
          <div className="mb-6">
            <RoleToggle value={role} onChange={setRole} />
          </div>
          <div className="rounded-2xl border border-gray-200 dark:border-gray-800 p-6 bg-white dark:bg-gray-900" data-reveal>
            <h1 className="text-xl font-semibold">Sign up</h1>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-1">Welcome to HireHub — let's get started.</p>
            <form className="mt-6 grid gap-4" onSubmit={submit}>
              {role === 'seeker' && (
                <>
                  <div>
                    <label className="block text-sm mb-1">Full name</label>
                    <input 
                      className={`w-full rounded-md border ${
                        errors.fullName ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                      } bg-white dark:bg-gray-800 px-3 py-2`} 
                      placeholder="Jane Doe" 
                      name="fullName"
                      value={form.fullName} 
                      onChange={handleChange} 
                    />
                    {errors.fullName && <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>}
                  </div>
                </>
              )}
              {role === 'company' && (
                <div>
                  <label className="block text-sm mb-1">Company name</label>
                  <input 
                    className={`w-full rounded-md border ${
                      errors.company ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                    } bg-white dark:bg-gray-800 px-3 py-2`} 
                    placeholder="Acme Inc." 
                    name="company"
                    value={form.company} 
                    onChange={handleChange} 
                  />
                  {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company}</p>}
                </div>
              )}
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
                <p className="text-gray-500 text-xs mt-1">Must be at least 8 characters</p>
              </div>
              <div>
                <label className="block text-sm mb-1">Confirm Password</label>
                <input 
                  className={`w-full rounded-md border ${
                    errors.confirmPassword ? 'border-red-500' : 'border-gray-200 dark:border-gray-700'
                  } bg-white dark:bg-gray-800 px-3 py-2`} 
                  type="password" 
                  placeholder="••••••••" 
                  name="confirmPassword"
                  value={form.confirmPassword} 
                  onChange={handleChange} 
                />
                {errors.confirmPassword && <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>}
              </div>
              <button 
                type="submit"
                disabled={loading}
                className="mt-2 inline-flex justify-center px-4 py-2 rounded text-white bg-gradient-to-r from-indigo-600 to-fuchsia-600 disabled:from-gray-400 disabled:to-gray-500"
              >
                {loading ? 'Creating account...' : 'Create account'}
              </button>
            </form>
            <p className="text-sm text-gray-600 mt-4">Already have an account? <Link to="/login" className="text-indigo-600">Sign in</Link></p>
          </div>
        </div>
      </div>
    </div>
  )
}
