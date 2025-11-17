import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Briefcase, Users, ArrowRight } from 'lucide-react'
import api from '../../services/apiClient'
import toast from 'react-hot-toast'

export default function RoleSelection() {
  const navigate = useNavigate()
  const [selectedRole, setSelectedRole] = useState(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  const roles = [
    {
      id: 'jobseeker',
      title: 'Job Seeker',
      description: 'I want to find and apply for jobs',
      icon: Users,
      features: [
        'Browse job listings',
        'Apply to positions',
        'Track applications',
        'Connect with companies'
      ],
      gradient: 'from-blue-500 to-indigo-600'
    },
    {
      id: 'company',
      title: 'Company / Recruiter',
      description: 'I want to post jobs and hire talent',
      icon: Briefcase,
      features: [
        'Post job openings',
        'Review applications',
        'Manage candidates',
        'Build your team'
      ],
      gradient: 'from-indigo-500 to-purple-600'
    }
  ]

  const handleSubmit = async () => {
    if (!selectedRole) {
      toast.error('Please select your role')
      return
    }

    setIsSubmitting(true)
    try {
      // Update user role
      const response = await api.patch('/api/v1/auth/update-role', {
        role: selectedRole
      })

      if (response.data.ok) {
        // Update token in localStorage if provided
        if (response.data.token) {
          localStorage.setItem('token', response.data.token)
        }

        toast.success('Role selected successfully!')
        
        // Redirect based on role
        if (selectedRole === 'jobseeker') {
          navigate('/dashboard', { replace: true })
        } else {
          navigate('/company/onboarding', { replace: true })
        }
      } else {
        toast.error(response.data.error || 'Failed to update role')
      }
    } catch (error) {
      console.error('Role selection error:', error)
      toast.error(error.response?.data?.error || 'An error occurred')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900 flex items-center justify-center p-4">
      <div className="max-w-5xl w-full">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-700 mb-4">
            <span className="text-2xl font-bold text-white">HH</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-3">
            Welcome to HireHub! 👋
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-400">
            How would you like to use HireHub?
          </p>
        </div>

        {/* Role Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {roles.map((role) => (
            <button
              key={role.id}
              onClick={() => setSelectedRole(role.id)}
              className={`
                relative p-8 rounded-2xl border-2 transition-all duration-300 text-left
                ${selectedRole === role.id
                  ? 'border-indigo-600 dark:border-indigo-500 bg-white dark:bg-gray-800 shadow-xl scale-105'
                  : 'border-gray-200 dark:border-gray-700 bg-white dark:bg-gray-800 hover:border-gray-300 dark:hover:border-gray-600 hover:shadow-lg'
                }
              `}
            >
              {/* Selected Indicator */}
              {selectedRole === role.id && (
                <div className="absolute top-4 right-4 w-6 h-6 bg-indigo-600 dark:bg-indigo-500 rounded-full flex items-center justify-center">
                  <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                </div>
              )}

              {/* Icon */}
              <div className={`w-16 h-16 rounded-xl bg-gradient-to-br ${role.gradient} flex items-center justify-center mb-6`}>
                <role.icon className="w-8 h-8 text-white" />
              </div>

              {/* Content */}
              <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                {role.title}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-6">
                {role.description}
              </p>

              {/* Features */}
              <ul className="space-y-3">
                {role.features.map((feature, idx) => (
                  <li key={idx} className="flex items-center gap-3 text-sm text-gray-700 dark:text-gray-300">
                    <div className="w-5 h-5 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center flex-shrink-0">
                      <svg className="w-3 h-3 text-green-600 dark:text-green-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                      </svg>
                    </div>
                    {feature}
                  </li>
                ))}
              </ul>
            </button>
          ))}
        </div>

        {/* Continue Button */}
        <div className="flex justify-center">
          <button
            onClick={handleSubmit}
            disabled={!selectedRole || isSubmitting}
            className={`
              flex items-center gap-3 px-8 py-4 rounded-xl font-semibold text-lg transition-all duration-200
              ${selectedRole && !isSubmitting
                ? 'bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 text-white shadow-lg hover:shadow-xl'
                : 'bg-gray-300 dark:bg-gray-700 text-gray-500 dark:text-gray-400 cursor-not-allowed'
              }
            `}
          >
            {isSubmitting ? (
              <>
                <span className="animate-spin w-5 h-5 border-2 border-white border-t-transparent rounded-full"></span>
                Processing...
              </>
            ) : (
              <>
                Continue
                <ArrowRight className="w-5 h-5" />
              </>
            )}
          </button>
        </div>

        {/* Footer */}
        <p className="text-center text-sm text-gray-500 dark:text-gray-400 mt-8">
          You can always change your role later in settings
        </p>
      </div>
    </div>
  )
}
