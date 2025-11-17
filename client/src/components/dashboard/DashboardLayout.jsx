import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import {
  Menu,
  ChevronDown,
  Settings,
  HelpCircle,
  LogOut,
  User,
  Moon,
  Sun,
} from 'lucide-react'
import api from '../../services/apiClient'
import DashboardSidebar from './DashboardSidebar'

export default function DashboardLayout({ children, user, userRole, company }) {
  const navigate = useNavigate()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const [showProfileMenu, setShowProfileMenu] = useState(false)
  const [theme, setTheme] = useState('light')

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

  const toggleTheme = () => {
    setTheme(theme === 'light' ? 'dark' : 'light')
    document.documentElement.classList.toggle('dark')
  }

  return (
    <div className="flex h-screen bg-neutral-50 dark:bg-neutral-950">
      {/* Sidebar */}
      <DashboardSidebar
        userRole={userRole}
        isOpen={sidebarOpen}
        onToggle={() => setSidebarOpen(!sidebarOpen)}
        company={company}
      />

      {/* Main Content */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Navigation Bar */}
        <div className="bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 px-6 py-4 shadow-sm">
          <div className="flex items-center justify-between">
            {/* Left Side - Menu */}
            <div className="flex items-center gap-4">
              <button
                onClick={() => setSidebarOpen(!sidebarOpen)}
                className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg md:hidden transition-colors"
              >
                <Menu className="w-6 h-6 text-neutral-600 dark:text-neutral-400" />
              </button>
              <div>
                <h1 className="text-lg font-bold text-neutral-900 dark:text-neutral-50">
                  {userRole === 'company' ? 'Company Dashboard' : 'Dashboard'}
                </h1>
                <p className="text-xs text-neutral-600 dark:text-neutral-500">
                  {userRole === 'company' ? 'Manage your company and jobs' : 'Find your next opportunity'}
                </p>
              </div>
            </div>

            {/* Right Side - Actions */}
            <div className="flex items-center gap-3">
              {/* Theme Toggle */}
              <button
                onClick={toggleTheme}
                className="p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors text-neutral-600 dark:text-neutral-400"
                title="Toggle theme"
              >
                {theme === 'light' ? (
                  <Moon className="w-5 h-5" />
                ) : (
                  <Sun className="w-5 h-5" />
                )}
              </button>

              {/* Profile Menu */}
              <div className="relative">
                <button
                  onClick={() => setShowProfileMenu(!showProfileMenu)}
                  className="flex items-center gap-2 p-2 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                >
                  <div className="w-9 h-9 bg-gradient-to-br from-indigo-600 to-indigo-700 rounded-lg flex items-center justify-center text-white font-semibold text-sm">
                    {user?.fullName?.charAt(0).toUpperCase()}
                  </div>
                  <div className="hidden sm:block text-left">
                    <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-50 leading-none">
                      {user?.fullName?.split(' ')[0]}
                    </p>
                    <p className="text-xs text-neutral-600 dark:text-neutral-500">
                      {userRole === 'company' ? 'Recruiter' : 'Job Seeker'}
                    </p>
                  </div>
                  <ChevronDown
                    className={`w-4 h-4 text-neutral-600 dark:text-neutral-400 transition-transform ${
                      showProfileMenu ? 'rotate-180' : ''
                    }`}
                  />
                </button>

                {/* Dropdown Menu */}
                {showProfileMenu && (
                  <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-neutral-900 rounded-xl shadow-lg border border-neutral-200 dark:border-neutral-800 z-50">
                    {/* User Info */}
                    <div className="p-4 border-b border-neutral-200 dark:border-neutral-800">
                      <p className="text-sm font-semibold text-neutral-900 dark:text-neutral-50">
                        {user?.fullName}
                      </p>
                      <p className="text-xs text-neutral-600 dark:text-neutral-500 mt-1">
                        {user?.email}
                      </p>
                    </div>

                    {/* Menu Items */}
                    <div className="p-2 space-y-1">
                      <button
                        onClick={() => {
                          navigate(
                            userRole === 'company'
                              ? '/company/profile'
                              : '/profile'
                          )
                          setShowProfileMenu(false)
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 text-sm text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                      >
                        <User className="w-4 h-4" />
                        <span>My Profile</span>
                      </button>
                      <button
                        onClick={() => {
                          navigate('/settings')
                          setShowProfileMenu(false)
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 text-sm text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                      >
                        <Settings className="w-4 h-4" />
                        <span>Settings</span>
                      </button>
                      <button
                        onClick={() => {
                          navigate('/help')
                          setShowProfileMenu(false)
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 text-sm text-neutral-700 dark:text-neutral-300 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-lg transition-colors"
                      >
                        <HelpCircle className="w-4 h-4" />
                        <span>Help & Support</span>
                      </button>

                      {/* Divider */}
                      <div className="my-1 h-px bg-neutral-200 dark:bg-neutral-800" />

                      {/* Logout */}
                      <button
                        onClick={() => {
                          handleLogout()
                          setShowProfileMenu(false)
                        }}
                        className="w-full flex items-center gap-3 px-3 py-2 text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 rounded-lg transition-colors"
                      >
                        <LogOut className="w-4 h-4" />
                        <span>Logout</span>
                      </button>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <main className="flex-1 overflow-auto bg-neutral-50 dark:bg-neutral-950">
          {children}
        </main>
      </div>
    </div>
  )
}
