import { Routes, Route, useLocation } from 'react-router-dom'
import { useSelector, useDispatch } from 'react-redux'
import Home from './pages/Home'
import About from './pages/About'
import NotFound from './pages/NotFound'
import Navbar from './components/Navbar'
import Footer from './components/Footer'
import { ToastProvider } from './contexts/ToastContext'
import ToastContainer from './components/notifications/ToastContainer'
import CreatePostModal from './components/jobseeker/feed/CreatePostModal'
import { closeModal } from './slices/uiSlice'

// Auth Pages
import Signup from './pages/auth/Signup'
import Login from './pages/auth/Login'
import Verify from './pages/auth/Verify'
import RoleSelection from './pages/onboarding/RoleSelection'
import RoleRequired from './components/auth/RoleRequired'

// Job Seeker Pages
import FeedPage from './pages/jobseeker/FeedPage'
import JobExplorerPage from './pages/jobseeker/JobExplorerPage'
import ApplicationsPage from './pages/jobseeker/ApplicationsPage'
import MessagesPage from './pages/jobseeker/MessagesPage'
import ProfilePage from './pages/jobseeker/ProfilePage'
import SettingsPage from './pages/jobseeker/SettingsPage'

// Company Pages
import CompanyOnboarding from './pages/onboarding/CompanyOnboarding'
import CompanyDashboard from './pages/company/CompanyDashboard'
import CompanyJobsPage from './pages/company/CompanyJobsPage'
import CompanyJobCreatePage from './pages/company/CompanyJobCreatePage'
import CompanyJobEditPage from './pages/company/CompanyJobEditPage'
import CompanyApplicantsPage from './pages/company/CompanyApplicantsPage'
import CompanyAnalyticsPage from './pages/company/CompanyAnalyticsPage'
import CompanySettingsPage from './pages/company/CompanySettingsPage'
import CompanyProtectedRoute from './components/company/CompanyProtectedRoute'

// Admin Pages (placeholder for future)
import UserDashboard from './pages/dashboard/UserDashboard'

export default function App() {
  const location = useLocation()
  const dispatch = useDispatch()
  const modals = useSelector(state => state.ui.modals)
  
  const isAuth = ['/login', '/signup', '/verify'].includes(location.pathname)
  const isOnboarding = location.pathname.includes('/onboarding')
  const isDashboard = location.pathname === '/dashboard'
  const isJobSeeker = ['/feed', '/jobs', '/applications', '/messages', '/profile', '/settings'].some(path => location.pathname.includes(path))
  const isCompany = location.pathname.startsWith('/company')

  const hideNavAndFooter = isAuth || isOnboarding || isDashboard || isJobSeeker || isCompany

  return (
    <ToastProvider>
      <div className="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
        {!hideNavAndFooter && <Navbar />}
        <main className="flex-1">
          <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />

            {/* Auth Routes */}
            <Route path="/signup" element={<Signup />} />
            <Route path="/login" element={<Login />} />
            <Route path="/verify" element={<Verify />} />
            <Route path="/role-selection" element={<RoleSelection />} />

            {/* Job Seeker Routes - Protected */}
            <Route path="/feed" element={<RoleRequired allowedRoles={['jobseeker']}><FeedPage /></RoleRequired>} />
            <Route path="/jobs" element={<RoleRequired allowedRoles={['jobseeker']}><JobExplorerPage /></RoleRequired>} />
            <Route path="/applications" element={<RoleRequired allowedRoles={['jobseeker']}><ApplicationsPage /></RoleRequired>} />
            <Route path="/messages" element={<RoleRequired allowedRoles={['jobseeker']}><MessagesPage /></RoleRequired>} />
            <Route path="/profile" element={<RoleRequired allowedRoles={['jobseeker']}><ProfilePage /></RoleRequired>} />
            <Route path="/settings" element={<RoleRequired allowedRoles={['jobseeker']}><SettingsPage /></RoleRequired>} />

            {/* Company Routes - Protected */}
            <Route path="/company/onboarding" element={<RoleRequired allowedRoles={['company']}><CompanyOnboarding /></RoleRequired>} />
            <Route path="/company/dashboard" element={<RoleRequired allowedRoles={['company']}><CompanyProtectedRoute><CompanyDashboard /></CompanyProtectedRoute></RoleRequired>} />
            <Route path="/company/jobs" element={<RoleRequired allowedRoles={['company']}><CompanyProtectedRoute><CompanyJobsPage /></CompanyProtectedRoute></RoleRequired>} />
            <Route path="/company/jobs/new" element={<RoleRequired allowedRoles={['company']}><CompanyProtectedRoute><CompanyJobCreatePage /></CompanyProtectedRoute></RoleRequired>} />
            <Route path="/company/jobs/:id/edit" element={<RoleRequired allowedRoles={['company']}><CompanyProtectedRoute><CompanyJobEditPage /></CompanyProtectedRoute></RoleRequired>} />
            <Route path="/company/applicants" element={<RoleRequired allowedRoles={['company']}><CompanyProtectedRoute><CompanyApplicantsPage /></CompanyProtectedRoute></RoleRequired>} />
            <Route path="/company/analytics" element={<RoleRequired allowedRoles={['company']}><CompanyProtectedRoute><CompanyAnalyticsPage /></CompanyProtectedRoute></RoleRequired>} />
            <Route path="/company/settings" element={<RoleRequired allowedRoles={['company']}><CompanyProtectedRoute><CompanySettingsPage /></CompanyProtectedRoute></RoleRequired>} />

            {/* Job Seeker Dashboard - Protected */}
            <Route path="/dashboard" element={<RoleRequired allowedRoles={['jobseeker']}><UserDashboard /></RoleRequired>} />
            
            {/* Generic Onboarding Route */}
            <Route path="/onboarding" element={<RoleRequired><CompanyOnboarding /></RoleRequired>} />

            {/* 404 */}
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        {!hideNavAndFooter && <Footer />}
      </div>
      <ToastContainer />
      
      {/* Global Modals */}
      <CreatePostModal 
        isOpen={modals.newPostModal} 
        onClose={() => dispatch(closeModal('newPostModal'))} 
      />
    </ToastProvider>
  )
}
