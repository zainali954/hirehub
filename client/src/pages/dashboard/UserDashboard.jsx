import { useState, useEffect } from 'react'
import { useNavigate, Link } from 'react-router-dom'
import {
  Briefcase,
  TrendingUp,
  MessageCircle,
  FileText,
  ArrowRight,
  Sparkles,
  Target,
  Clock,
  Send,
  Compass,
  Bookmark,
  Users,
  Calendar,
  Award,
  Zap
} from 'lucide-react'
import api from '../../services/apiClient'
import PageLayout from '../../components/jobseeker/shared/PageLayout'
import PageContainer from '../../components/jobseeker/shared/PageContainer'

export default function UserDashboard() {
  const navigate = useNavigate()
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  // Fetch user data on mount
  useEffect(() => {
    const fetchUserData = async () => {
      try {
        const response = await api.get('/api/v1/auth/me')
        if (response.data.ok) {
          setUser(response.data.user)
          // Verify user is not company
          if (response.data.user.role === 'company') {
            navigate('/company/dashboard')
            return
          }
        }
      } catch (error) {
        console.error('Failed to fetch user:', error)
        navigate('/login')
      } finally {
        setLoading(false)
      }
    }

    fetchUserData()
  }, [navigate])

  if (loading) {
    return (
      <PageLayout showFloatingActions={false}>
        <div className="min-h-[60vh] flex items-center justify-center">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-4 border-gray-200 dark:border-gray-800 border-t-indigo-600 mx-auto mb-4"></div>
            <p className="text-gray-600 dark:text-gray-400">Loading your dashboard...</p>
          </div>
        </div>
      </PageLayout>
    )
  }

  if (!user) {
    return null
  }

  const insightCards = [
    {
      label: 'Applications this week',
      value: '3',
      trend: '+2 vs last week',
      icon: Briefcase,
      accent: 'bg-sky-500/10 text-sky-600 dark:text-sky-300'
    },
    {
      label: 'Recruiter conversations',
      value: '4',
      trend: '2 pending replies',
      icon: MessageCircle,
      accent: 'bg-emerald-500/10 text-emerald-600 dark:text-emerald-300'
    },
    {
      label: 'Profile visibility',
      value: '86%',
      trend: 'Up 14% this week',
      icon: TrendingUp,
      accent: 'bg-purple-500/10 text-purple-600 dark:text-purple-300'
    },
    {
      label: 'Skills verified',
      value: user.isVerified ? 'Fully verified' : '50% complete',
      trend: user.isVerified ? 'Ready for fast-track roles' : 'Finish assessments',
      icon: Target,
      accent: 'bg-amber-500/10 text-amber-600 dark:text-amber-300'
    }
  ]

  const quickActions = [
    {
      icon: Compass,
      label: 'Browse curated roles',
      description: 'Matches aligned with your goals',
      href: '/jobs',
      accent: 'from-sky-500/15 via-sky-500/5 to-transparent'
    },
    {
      icon: FileText,
      label: 'Track applications',
      description: 'Stay ahead of recruiter replies',
      href: '/applications',
      accent: 'from-indigo-500/15 via-indigo-500/5 to-transparent'
    },
    {
      icon: MessageCircle,
      label: 'Open messages',
      description: '2 new recruiter pings',
      href: '/messages',
      accent: 'from-emerald-500/15 via-emerald-500/5 to-transparent'
    },
    {
      icon: Target,
      label: 'Refine profile',
      description: 'Boost discoverability score',
      href: '/profile',
      accent: 'from-amber-500/15 via-amber-500/5 to-transparent'
    }
  ]

  const pipeline = [
    {
      title: 'Applications in review',
      value: '3 active roles',
      status: 'Hiring teams reviewing',
      icon: Briefcase
    },
    {
      title: 'Interviews scheduled',
      value: 'UX Lead @ DesignHub',
      status: 'Next: Tuesday, 10:00 AM',
      icon: Calendar
    },
    {
      title: 'Network warmth',
      value: '5 warm intros',
      status: 'Mentors ready to refer you',
      icon: Users
    }
  ]

  const recentActivity = [
    { type: 'application', title: 'Sent portfolio to TechNova', time: '2 hours ago' },
    { type: 'interview', title: 'Scheduled recruiter sync with DesignHub', time: 'Yesterday' },
    { type: 'profile', title: 'Profile viewed by 3 hiring managers', time: '1 day ago' }
  ]

  const recommendedJobs = [
    { id: 1, title: 'Lead Frontend Engineer', company: 'TechNova', location: 'Remote', salary: '$150k', tags: ['React', 'TypeScript'] },
    { id: 2, title: 'Product Design Manager', company: 'DesignHub', location: 'NYC • Hybrid', salary: '$140k', tags: ['Figma', 'Leadership'] },
    { id: 3, title: 'AI Solutions Architect', company: 'CloudShift', location: 'Remote', salary: '$180k', tags: ['AI', 'AWS'] }
  ]

  const communityUpdates = [
    { id: 1, title: 'Portfolio teardown with Amelie Chen', detail: 'Live session • Tomorrow 5:00 PM' },
    { id: 2, title: 'Invite-only founder AMA', detail: 'Get insights from Series B startups' }
  ]

  return (
    <PageLayout showFloatingActions={false}>
      <PageContainer maxWidth="7xl" className="py-10 space-y-8">
        {/* Hero */}
        <section className="bg-gradient-to-br from-indigo-600 to-indigo-800 dark:from-indigo-500 dark:to-indigo-700 text-white rounded-3xl p-8 shadow-xl">
          <div className="flex flex-col lg:flex-row gap-8">
            <div className="flex-1 space-y-4">
              <p className="text-sm uppercase tracking-[0.3em] text-white/60">Career cockpit</p>
              <h1 className="text-3xl sm:text-4xl font-semibold leading-tight">
                Welcome back, {user.fullName || user.name}! 👋
              </h1>
              <p className="text-lg text-white/80">
                Let’s turn your momentum into offers. Keep nurturing conversations and highlight your wins.
              </p>
              <div className="flex flex-wrap gap-3">
                <Link
                  to="/jobs"
                  className="inline-flex items-center gap-2 bg-white text-indigo-600 px-5 py-2.5 rounded-xl font-semibold shadow-lg hover:bg-indigo-50 transition"
                >
                  Continue applications
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  to="/profile"
                  className="inline-flex items-center gap-2 bg-white/10 text-white px-5 py-2.5 rounded-xl font-medium border border-white/20 hover:bg-white/20 transition"
                >
                  Refine profile
                </Link>
              </div>
            </div>
            <div className="flex-1 grid grid-cols-2 gap-4">
              {['Matches today', 'Response rate', 'Profile health', 'Interview ready'].map((label, idx) => (
                <div key={label} className="bg-white/10 backdrop-blur-xl rounded-2xl p-4 border border-white/10">
                  <p className="text-xs uppercase tracking-widest text-white/60">{label}</p>
                  <p className="text-2xl font-semibold mt-2">
                    {idx === 0 && '12'}
                    {idx === 1 && '78%'}
                    {idx === 2 && (user.isVerified ? 'Excellent' : 'In progress')}
                    {idx === 3 && 'Ready'}
                  </p>
                  <p className="text-xs text-white/60 mt-1">
                    {idx === 0 && 'Based on today’s market signals'}
                    {idx === 1 && 'Replies within 24h'}
                    {idx === 2 && 'Keep showcasing measurable impact'}
                    {idx === 3 && 'Toolkit & references prepared'}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Insight cards */}
        <section className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-5">
          {insightCards.map(card => (
            <div key={card.label} className="bg-white dark:bg-slate-900 rounded-2xl p-5 border border-slate-200/70 dark:border-slate-800 shadow-md shadow-slate-200/50 dark:shadow-none">
              <div className="flex items-center justify-between">
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">{card.label}</p>
                <div className={`w-10 h-10 rounded-2xl flex items-center justify-center ${card.accent}`}>
                  <card.icon className="w-5 h-5" />
                </div>
              </div>
              <p className="text-3xl font-semibold text-slate-900 dark:text-white mt-4">{card.value}</p>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-2">{card.trend}</p>
            </div>
          ))}
        </section>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left column */}
          <div className="lg:col-span-2 space-y-6">
            {/* Quick actions */}
            <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6">
              <div className="flex items-center justify-between mb-6">
                <div>
                  <p className="text-sm uppercase tracking-[0.3em] text-slate-400 dark:text-slate-500">Navigation</p>
                  <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Career accelerators</h2>
                </div>
                <Sparkles className="w-6 h-6 text-slate-400" />
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {quickActions.map(action => (
                  <Link
                    key={action.label}
                    to={action.href}
                    className={`rounded-2xl border border-slate-200/80 dark:border-slate-800 p-5 bg-gradient-to-br ${action.accent} hover:-translate-y-0.5 transition-transform shadow-sm`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="w-12 h-12 rounded-2xl bg-white/70 dark:bg-white/5 flex items-center justify-center text-slate-900">
                        <action.icon className="w-5 h-5" />
                      </div>
                      <ArrowRight className="w-4 h-4 text-slate-500" />
                    </div>
                    <h3 className="text-lg font-semibold mt-4 text-slate-900 dark:text-white">{action.label}</h3>
                    <p className="text-sm text-slate-500 dark:text-slate-400 mt-2">{action.description}</p>
                  </Link>
                ))}
              </div>
            </section>

            {/* Pipeline */}
            <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Pipeline health</h2>
                <Link to="/applications" className="text-sm font-medium text-sky-600 dark:text-sky-400 flex items-center gap-1">
                  View board
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              <div className="space-y-4">
                {pipeline.map((stage, idx) => (
                  <div key={stage.title} className="flex items-center gap-4 p-4 rounded-2xl border border-slate-100 dark:border-slate-800 bg-slate-50/60 dark:bg-slate-900/40">
                    <div className="w-12 h-12 rounded-2xl bg-slate-900/5 dark:bg-white/5 flex items-center justify-center text-slate-600 dark:text-white">
                      <stage.icon className="w-5 h-5" />
                    </div>
                    <div className="flex-1">
                      <p className="text-sm text-slate-500 dark:text-slate-400">Stage {idx + 1}</p>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{stage.title}</h3>
                      <p className="text-sm text-slate-600 dark:text-slate-300">{stage.value}</p>
                    </div>
                    <span className="text-xs font-medium text-emerald-600 dark:text-emerald-400 bg-emerald-500/10 px-3 py-1 rounded-full">
                      {stage.status}
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Recent activity */}
            <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-2xl font-semibold text-slate-900 dark:text-white">Recent signals</h2>
                <button className="text-sm text-slate-500 dark:text-slate-400 inline-flex items-center gap-1">
                  Export log
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
              <div className="space-y-4">
                {recentActivity.map(item => (
                  <div key={item.title} className="flex items-start gap-3 p-4 rounded-2xl border border-slate-100 dark:border-slate-800">
                    <div className="w-2 h-2 rounded-full bg-sky-500 mt-2" />
                    <div>
                      <p className="text-sm font-semibold text-slate-900 dark:text-white">{item.title}</p>
                      <p className="text-xs text-slate-500 dark:text-slate-400 flex items-center gap-1 mt-1">
                        <Clock className="w-3 h-3" />
                        {item.time}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </div>

          {/* Right column */}
          <div className="space-y-6">
            <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6">
              <div className="flex items-center justify-between mb-5">
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Recommended roles</h3>
                <Bookmark className="w-5 h-5 text-slate-400" />
              </div>
              <div className="space-y-4">
                {recommendedJobs.map(job => (
                  <div key={job.id} className="p-4 rounded-2xl border border-slate-100 dark:border-slate-800 hover:border-sky-500 transition-colors">
                    <div className="flex items-center justify-between">
                      <div>
                        <h4 className="font-semibold text-slate-900 dark:text-white">{job.title}</h4>
                        <p className="text-sm text-slate-500 dark:text-slate-400">{job.company} • {job.location}</p>
                      </div>
                      <span className="text-sm font-medium text-slate-600 dark:text-slate-300">{job.salary}</span>
                    </div>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {job.tags.map(tag => (
                        <span key={tag} className="text-xs px-3 py-1 rounded-full bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300">
                          {tag}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
              <Link to="/jobs" className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-sky-600 dark:text-sky-400">
                View all opportunities
                <ArrowRight className="w-4 h-4" />
              </Link>
            </section>

            <section className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200/80 dark:border-slate-800 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Zap className="w-5 h-5 text-orange-500" />
                <h3 className="text-xl font-semibold text-slate-900 dark:text-white">Community energy</h3>
              </div>
              <div className="space-y-4">
                {communityUpdates.map(update => (
                  <div key={update.id} className="p-4 rounded-2xl bg-slate-50 dark:bg-slate-900/40 border border-slate-100 dark:border-slate-800">
                    <p className="font-medium text-slate-900 dark:text-white">{update.title}</p>
                    <p className="text-sm text-slate-500 dark:text-slate-400">{update.detail}</p>
                  </div>
                ))}
              </div>
              <Link to="/feed" className="inline-flex items-center gap-2 text-sm font-semibold text-purple-600 dark:text-purple-400 mt-4">
                Join sessions
                <ArrowRight className="w-4 h-4" />
              </Link>
            </section>

            <section className="bg-gradient-to-br from-emerald-500/15 via-emerald-500/5 to-transparent rounded-3xl border border-emerald-500/30 p-6">
              <div className="flex items-center gap-3 mb-4">
                <Award className="w-6 h-6 text-emerald-600" />
                <h3 className="text-xl font-semibold text-emerald-900">Profile health</h3>
              </div>
              <p className="text-sm text-emerald-900/80">
                {user.isVerified
                  ? 'You are verified and prioritized in recruiter searches. Keep sharing tangible wins.'
                  : 'Complete verification to unlock curated recruiter intros and premium hiring pools.'}
              </p>
              <Link to="/profile" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 mt-4">
                {user.isVerified ? 'View public profile' : 'Finish verification'}
                <ArrowRight className="w-4 h-4" />
              </Link>
            </section>
          </div>
        </div>
      </PageContainer>
    </PageLayout>
  )
}
