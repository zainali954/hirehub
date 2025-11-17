import { useSelector } from 'react-redux'
import { Link } from 'react-router-dom'
import { ArrowRight } from 'lucide-react'

export default function WelcomeBanner() {
  const user = useSelector(state => state.auth.user)

  return (
    <div className="bg-gradient-to-r from-indigo-600 to-indigo-800 dark:from-indigo-500 dark:to-indigo-700 rounded-2xl p-8 text-white shadow-lg">
      <h1 className="text-3xl font-bold mb-2">
        Welcome back, {user?.name || 'User'} 👋
      </h1>
      <p className="text-indigo-100 mb-4">
        Here's what's happening in your career space.
      </p>
      <div className="flex flex-wrap gap-3">
        <Link
          to="/profile"
          className="inline-flex items-center px-5 py-2.5 bg-white text-indigo-600 rounded-xl font-medium hover:bg-indigo-50 transition shadow-lg"
        >
          Update Profile
          <ArrowRight className="ml-2 w-4 h-4" />
        </Link>
        <Link
          to="/jobs"
          className="inline-flex items-center px-5 py-2.5 bg-white/20 backdrop-blur-sm text-white rounded-xl font-medium hover:bg-white/30 transition border border-white/30"
        >
          View Recommended Jobs
        </Link>
      </div>
    </div>
  )
}
