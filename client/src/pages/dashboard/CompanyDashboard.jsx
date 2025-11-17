import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Users, TrendingUp, CheckCircle } from 'lucide-react'
import api from '../../services/apiClient'
import DashboardLayout from '../../components/dashboard/DashboardLayout'
import SectionHeader from '../../components/dashboard/SectionHeader'
import EmptyState from '../../components/dashboard/EmptyState'
import OnboardingAlert from '../../components/dashboard/OnboardingAlert'
import OnboardingNotifications from '../../components/dashboard/OnboardingNotifications'

export default function CompanyDashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [company, setCompany] = useState(null)
  const [loading, setLoading] = useState(true)
  const [justLoggedIn, setJustLoggedIn] = useState(true)

  // Fetch user and company data on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        const userResponse = await api.get('/api/v1/auth/me')
        if (userResponse.data.ok) {
          setUser(userResponse.data.user)

          // Verify user is company
          if (userResponse.data.user.role !== 'company') {
            navigate('/dashboard')
            return
          }

          // Fetch company data
          if (userResponse.data.user.companyId) {
            const companyResponse = await api.get(
              `/api/v1/company/${userResponse.data.user.companyId}`
            )
            if (companyResponse.data.ok) {
              setCompany(companyResponse.data.company)
            }
          }
        }
      } catch (error) {
        console.error('Failed to fetch data:', error)
        navigate('/login')
      } finally {
        setLoading(false)
      }
    }

    fetchData()
  }, [navigate])

  // Reset justLoggedIn flag after notifications are shown
  useEffect(() => {
    if (!loading && company && justLoggedIn) {
      const timer = setTimeout(() => setJustLoggedIn(false), 500)
      return () => clearTimeout(timer)
    }
  }, [loading, company, justLoggedIn])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50 dark:bg-neutral-950">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-4 border-neutral-200 dark:border-neutral-800 border-t-indigo-600 mx-auto mb-4"></div>
          <p className="text-neutral-600 dark:text-neutral-500">Loading your dashboard...</p>
        </div>
      </div>
    )
  }

  if (!user) {
    return null
  }

  return (
    <DashboardLayout user={user} userRole="company" company={company}>
      {/* Programmatic notifications for onboarding reminders */}
      <OnboardingNotifications company={company} userJustLogged={justLoggedIn && !loading} />

      <div className="max-w-7xl mx-auto px-6 py-8">
        {/* CRITICAL: Onboarding Alert - Show prominently if not completed */}
        {company && !company.isOnboarded && (
          <div className="mb-8">
            <OnboardingAlert company={company} />
          </div>
        )}

        {/* Welcome Section */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-neutral-900 dark:text-neutral-50 mb-2">
            Welcome to {company?.name || 'Your Company'} 🏢
          </h1>
          <p className="text-neutral-600 dark:text-neutral-500">
            Manage your job postings, track applicants, and grow your team
          </p>
        </div>

        {/* Company Status Alert */}
        {company && !company.isApproved && (
          <div className="mb-6 p-4 bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-lg flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-amber-100 dark:bg-amber-900/40 flex items-center justify-center flex-shrink-0 mt-0.5">
              <span className="text-lg">⚠️</span>
            </div>
            <div>
              <h3 className="font-semibold text-amber-900 dark:text-amber-200">
                Pending Verification
              </h3>
              <p className="text-sm text-amber-800 dark:text-amber-300 mt-1">
                Your company is pending approval. Once approved by our admin team, you'll be able to post jobs and manage applicants.
              </p>
            </div>
          </div>
        )}

        {company && company.isApproved && (
          <div className="mb-6 p-4 bg-emerald-50 dark:bg-emerald-900/20 border border-emerald-200 dark:border-emerald-800 rounded-lg flex items-start gap-3">
            <div className="w-10 h-10 rounded-full bg-emerald-100 dark:bg-emerald-900/40 flex items-center justify-center flex-shrink-0 mt-0.5">
              <CheckCircle className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>
            <div>
              <h3 className="font-semibold text-emerald-900 dark:text-emerald-200">
                Company Verified
              </h3>
              <p className="text-sm text-emerald-800 dark:text-emerald-300 mt-1">
                Your company has been verified. You can now start posting job openings and managing applicants.
              </p>
            </div>
          </div>
        )}

        {/* Quick Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          {/* Active Jobs */}
          <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-600 dark:text-neutral-500">
                  Active Jobs
                </p>
                <p className="text-3xl font-bold text-neutral-900 dark:text-neutral-50 mt-2">
                  0
                </p>
              </div>
              <div className="w-10 h-10 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg flex items-center justify-center">
                <Plus className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
              </div>
            </div>
          </div>

          {/* Total Applications */}
          <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-600 dark:text-neutral-500">
                  Applications
                </p>
                <p className="text-3xl font-bold text-neutral-900 dark:text-neutral-50 mt-2">
                  0
                </p>
              </div>
              <div className="w-10 h-10 bg-emerald-100 dark:bg-emerald-900/30 rounded-lg flex items-center justify-center">
                <Users className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
              </div>
            </div>
          </div>

          {/* Job Views */}
          <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-600 dark:text-neutral-500">
                  Total Views
                </p>
                <p className="text-3xl font-bold text-neutral-900 dark:text-neutral-50 mt-2">
                  0
                </p>
              </div>
              <div className="w-10 h-10 bg-purple-100 dark:bg-purple-900/30 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-purple-600 dark:text-purple-400" />
              </div>
            </div>
          </div>

          {/* Verification Status */}
          <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-6">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-neutral-600 dark:text-neutral-500">
                  Verification
                </p>
                <p className="text-3xl font-bold text-neutral-900 dark:text-neutral-50 mt-2">
                  {company?.isApproved ? '✓' : '⏳'}
                </p>
              </div>
              <div
                className={`w-10 h-10 rounded-lg flex items-center justify-center ${
                  company?.isApproved
                    ? 'bg-emerald-100 dark:bg-emerald-900/30'
                    : 'bg-amber-100 dark:bg-amber-900/30'
                }`}
              >
                <CheckCircle className={`w-6 h-6 ${company?.isApproved ? 'text-emerald-600 dark:text-emerald-400' : 'text-amber-600 dark:text-amber-400'}`} />
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Area */}
        <div className="bg-white dark:bg-neutral-900 rounded-xl border border-neutral-200 dark:border-neutral-800 p-8">
          <SectionHeader
            title="Job Postings"
            description="Create and manage your job openings"
            action={
              company?.isApproved
                ? {
                    label: '+ Post New Job',
                    onClick: () => navigate('/company/jobs/new'),
                  }
                : null
            }
          />
          <EmptyState
            icon={Plus}
            title="No jobs posted yet"
            description={
              company?.isApproved
                ? "Start building your team by posting your first job opening"
                : "Once your company is verified, you'll be able to post job openings"
            }
          />
        </div>
      </div>
    </DashboardLayout>
  )
}
