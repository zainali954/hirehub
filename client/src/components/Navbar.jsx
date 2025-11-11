import { Link, NavLink, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import toast from 'react-hot-toast'

import ThemeToggle from './ThemeToggle'
import api from '../services/apiClient'

export default function Navbar() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(false)

  // Check if user is logged in
  useEffect(() => {
    const checkUser = async () => {
      try {
        const response = await api.get('/api/v1/auth/me')
        setUser(response.data.user)
      } catch (error) {
        setUser(null)
      }
    }
    checkUser()
  }, [])

  const handleLogout = async () => {
    setLoading(true)
    try {
      await api.post('/api/v1/auth/logout')
      setUser(null)
      toast.success('Logged out successfully')
      navigate('/login')
    } catch (error) {
      toast.error('Logout failed')
      console.error('Logout error:', error)
    } finally {
      setLoading(false)
    }
  }

  return (
    <header className="sticky top-0 z-30 backdrop-blur supports-[backdrop-filter]:bg-white/70 bg-white/60 dark:bg-gray-900/60 dark:supports-[backdrop-filter]:bg-gray-900/70 border-b border-gray-200 dark:border-gray-800">
      <nav className="container mx-auto px-4 py-4 flex items-center justify-between">
        <Link to="/" className="flex items-center gap-2">
          <div className="h-8 w-8 rounded bg-gradient-to-br from-indigo-500 to-fuchsia-500" />
          <span className="font-semibold text-lg text-gray-900 dark:text-gray-100">HireHub</span>
        </Link>
        <div className="hidden md:flex items-center gap-6 text-sm text-gray-700 dark:text-gray-300">
          <a href="#features" className="hover:text-indigo-600">Features</a>
          <a href="#how" className="hover:text-indigo-600">How it works</a>
          <a href="#seekers" className="hover:text-indigo-600">For seekers</a>
          <a href="#companies" className="hover:text-indigo-600">For companies</a>
          <NavLink to="/about" className="hover:text-indigo-400">About</NavLink>
        </div>
        <div className="flex items-center gap-3">
          <ThemeToggle />
          {user ? (
            <>
              <span className="text-sm text-gray-600 dark:text-gray-400 hidden md:inline">
                Hi, {user.fullName}
              </span>
              <button
                onClick={handleLogout}
                disabled={loading}
                className="inline-flex px-4 py-2 rounded text-white bg-red-600 hover:bg-red-700 disabled:bg-gray-400 text-sm font-medium"
              >
                {loading ? 'Logging out...' : 'Logout'}
              </button>
            </>
          ) : (
            <>
              <NavLink to="/login" className="hidden md:inline-flex px-4 py-2 rounded border border-gray-200 dark:border-gray-700 hover:bg-gray-50 dark:hover:bg-gray-800 text-gray-900 dark:text-gray-100">Sign in</NavLink>
              <NavLink to="/signup" className="inline-flex px-4 py-2 rounded text-white bg-gradient-to-r from-indigo-600 to-fuchsia-600 hover:opacity-95">Get started</NavLink>
            </>
          )}
        </div>
      </nav>
    </header>
  )
}



