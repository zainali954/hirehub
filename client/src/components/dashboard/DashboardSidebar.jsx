import { useNavigate, useLocation } from 'react-router-dom'
import {
  LayoutDashboard,
  Briefcase,
  CheckSquare,
  Bookmark,
  User,
  Users,
  BarChart3,
  Settings,
  HelpCircle,
  LogOut,
  ChevronDown,
  Zap,
} from 'lucide-react'
import LogoBrand from '../LogoBrand'
import { useTheme } from '../../theme/ThemeProvider'

export default function DashboardSidebar({ userRole, isOpen, onToggle, company }) {
  const navigate = useNavigate()
  const location = useLocation()
  const { theme } = useTheme()

  const isActive = (path) => location.pathname === path

  const userMenuItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/dashboard' },
    { label: 'Browse Jobs', icon: Briefcase, path: '/jobs' },
    { label: 'Applications', icon: CheckSquare, path: '/applications' },
    { label: 'Saved Jobs', icon: Bookmark, path: '/saved-jobs' },
    { label: 'Profile', icon: User, path: '/profile' },
  ]

  const companyMenuItems = [
    { label: 'Dashboard', icon: LayoutDashboard, path: '/company/dashboard' },
    { label: 'Job Postings', icon: Briefcase, path: '/company/jobs' },
    { label: 'Applicants', icon: Users, path: '/company/applicants' },
    { label: 'Company Profile', icon: Settings, path: '/company/profile' },
    { label: 'Analytics', icon: BarChart3, path: '/company/analytics' },
  ]

  const menuItems = userRole === 'company' ? companyMenuItems : userMenuItems

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 z-40 md:hidden"
          onClick={onToggle}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:static inset-y-0 left-0 w-72 z-50 transition-transform duration-300 ${
          isOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        } bg-neutral-50 dark:bg-neutral-900 text-neutral-900 dark:text-neutral-100 shadow-lg dark:shadow-2xl`}
      >
        <div className="flex flex-col h-full">
          {/* Logo Section */}
          <div className="p-6 border-b border-neutral-200 dark:border-neutral-800">
            <div className="flex items-center gap-3 cursor-pointer hover:opacity-80 transition" onClick={() => navigate('/')}>
              <div className="w-10 h-10 bg-indigo-600 rounded-lg flex items-center justify-center">
                <Zap className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-neutral-900 dark:text-neutral-50">HireHub</h1>
                <p className="text-xs text-neutral-600 dark:text-neutral-500">Professional Hiring</p>
              </div>
            </div>
          </div>

          {/* Company Info (if company user) */}
          {userRole === 'company' && company && (
            <div className="mx-4 mt-4 p-4 rounded-xl bg-neutral-100 dark:bg-neutral-700/30 border border-neutral-300 dark:border-neutral-800">
              <p className="text-xs uppercase tracking-widest font-semibold mb-2 text-neutral-700 dark:text-neutral-400">Company</p>
              <h3 className="text-sm font-bold mb-2 text-neutral-900 dark:text-neutral-100">{company.name}</h3>
              <div className="flex items-center gap-2">
                <div
                  className={`px-3 py-1 text-xs font-semibold rounded-full flex items-center gap-1 ${
                    company.isApproved
                      ? 'bg-emerald-100 dark:bg-emerald-500/20 text-emerald-700 dark:text-emerald-400 border border-emerald-300 dark:border-emerald-500/30'
                      : 'bg-amber-100 dark:bg-amber-500/20 text-amber-700 dark:text-amber-400 border border-amber-300 dark:border-amber-500/30'
                  }`}
                >
                  <span className={`w-2 h-2 rounded-full ${company.isApproved ? 'bg-emerald-600' : 'bg-amber-600'}`}></span>
                  {company.isApproved ? 'Verified' : 'Pending'}
                </div>
              </div>
            </div>
          )}

          {/* Menu Items */}
          <nav className="flex-1 px-4 py-6 space-y-1 overflow-y-auto">
            <p className="text-xs uppercase tracking-widest font-semibold px-4 mb-3 text-neutral-700 dark:text-neutral-600">Menu</p>
            {menuItems.map((item) => {
              const IconComponent = item.icon
              const active = isActive(item.path)
              return (
                <button
                  key={item.path}
                  onClick={() => {
                    navigate(item.path)
                    if (window.innerWidth < 768) {
                      onToggle()
                    }
                  }}
                  className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all duration-200 group ${
                    active
                      ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-600/20'
                      : 'text-neutral-700 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-800/60'
                  }`}
                >
                  <IconComponent className={`w-5 h-5 transition-transform ${active ? 'scale-110' : ''}`} />
                  <span className="font-medium flex-1 text-left">{item.label}</span>
                  {active && <ChevronDown className="w-4 h-4" />}
                </button>
              )
            })}
          </nav>

          {/* Footer Section */}
          <div className="border-t border-neutral-200 dark:border-neutral-800 p-4 space-y-3">
            {/* Help Button */}
            <button
              onClick={() => navigate('/help')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-neutral-700 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700/60 transition-all duration-200"
            >
              <HelpCircle className="w-5 h-5" />
              <span className="font-medium">Help & Support</span>
            </button>

            {/* Settings Button */}
            <button
              onClick={() => navigate('/settings')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-neutral-700 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700/60 transition-all duration-200"
            >
              <Settings className="w-5 h-5" />
              <span className="font-medium">Settings</span>
            </button>

            {/* Logout Button */}
            <button
              onClick={() => navigate('/logout')}
              className="w-full flex items-center gap-3 px-4 py-3 rounded-lg text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-all duration-200"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  )
}
