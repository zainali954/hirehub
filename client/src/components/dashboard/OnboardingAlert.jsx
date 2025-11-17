import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  AlertCircle,
  CheckCircle2,
  ArrowRight,
  X,
  Zap,
  Lock,
} from 'lucide-react'
import { useToast } from '../../contexts/ToastContext'

export default function OnboardingAlert({ company, onDismiss }) {
  const navigate = useNavigate()
  const { info, success } = useToast()
  const [dismissed, setDismissed] = useState(false)

  // Don't show if onboarding is complete
  if (!company || company.isOnboarded || dismissed) {
    return null
  }

  // Determine onboarding progress
  const onboardingStep = company.onboardingStep || 0
  const progressPercent = (onboardingStep / 4) * 100
  const isCompleted = onboardingStep === 4

  const steps = [
    { number: 1, label: 'Basic Info', completed: onboardingStep >= 1 },
    { number: 2, label: 'Details', completed: onboardingStep >= 2 },
    { number: 3, label: 'Social', completed: onboardingStep >= 3 },
    { number: 4, label: 'Verify', completed: onboardingStep >= 4 },
  ]

  const handleNavigate = () => {
    info(
      '🚀 Redirecting...',
      'Preparing your company onboarding form.',
      {
        duration: 2000,
        position: 'bottom-right',
      }
    )
    navigate('/company/onboarding')
  }

  const handleDismiss = () => {
    info(
      '⏰ Reminder Set',
      'We\'ll remind you to complete your onboarding later.',
      {
        duration: 3000,
        position: 'bottom-right',
      }
    )
    setDismissed(true)
    onDismiss?.()
  }

  // If onboarding is nearly complete, show completion prompt
  if (isCompleted) {
    return (
      <div className="mb-6 bg-gradient-to-r from-emerald-50 to-teal-50 dark:from-emerald-900/20 dark:to-teal-900/20 border border-emerald-200 dark:border-emerald-800 rounded-xl p-6 relative overflow-hidden">
        {/* Animated background element */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute -top-1 -right-1 w-96 h-96 bg-emerald-200 dark:bg-emerald-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
        </div>

        <div className="relative">
          <div className="flex items-start gap-4">
            {/* Icon */}
            <div className="flex-shrink-0 w-12 h-12 bg-emerald-100 dark:bg-emerald-900/40 rounded-xl flex items-center justify-center">
              <CheckCircle2 className="w-6 h-6 text-emerald-600 dark:text-emerald-400" />
            </div>

            {/* Content */}
            <div className="flex-1 min-w-0">
              <h3 className="text-lg font-bold text-emerald-900 dark:text-emerald-200 mb-1">
                Almost there! 🎉
              </h3>
              <p className="text-sm text-emerald-800 dark:text-emerald-300 mb-4">
                Your company profile is almost complete. Submit your verification to unlock job posting and start building your team.
              </p>

              {/* Final submission button */}
              <div className="flex items-center gap-2 flex-wrap">
                <button
                  onClick={handleNavigate}
                  className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 dark:bg-emerald-600 dark:hover:bg-emerald-700 text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105"
                >
                  <span>Complete Verification</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
                <button
                  onClick={handleDismiss}
                  className="inline-flex items-center gap-2 px-3 py-2 text-sm text-emerald-700 dark:text-emerald-300 hover:bg-emerald-100 dark:hover:bg-emerald-900/40 rounded-lg transition-colors"
                >
                  Dismiss
                </button>
              </div>
            </div>

            {/* Close button */}
            <button
              onClick={handleDismiss}
              className="flex-shrink-0 p-2 text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/30 rounded-lg transition-colors"
              aria-label="Dismiss alert"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    )
  }

  // Show progress-based alert
  return (
    <div className="mb-6 bg-gradient-to-r from-indigo-50 to-blue-50 dark:from-indigo-900/20 dark:to-blue-900/20 border border-indigo-200 dark:border-indigo-800 rounded-xl p-6 relative overflow-hidden">
      {/* Animated background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-1 -right-1 w-96 h-96 bg-indigo-200 dark:bg-indigo-600 rounded-full mix-blend-multiply filter blur-3xl opacity-10 animate-blob"></div>
      </div>

      <div className="relative">
        <div className="flex items-start justify-between gap-4">
          {/* Left: Icon and main content */}
          <div className="flex items-start gap-4 flex-1">
            {/* Icon */}
            <div className="flex-shrink-0 w-12 h-12 bg-indigo-100 dark:bg-indigo-900/40 rounded-xl flex items-center justify-center">
              <Zap className="w-6 h-6 text-indigo-600 dark:text-indigo-400" />
            </div>

            {/* Main content */}
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2 mb-1">
                <h3 className="text-lg font-bold text-indigo-900 dark:text-indigo-200">
                  Complete Your Company Profile
                </h3>
                <span className="px-2 py-0.5 bg-indigo-200 dark:bg-indigo-800 text-indigo-900 dark:text-indigo-200 text-xs font-semibold rounded-full">
                  Required
                </span>
              </div>
              <p className="text-sm text-indigo-800 dark:text-indigo-300 mb-4">
                To post jobs and manage applicants, you need to complete your company profile setup. This takes just a few minutes.
              </p>

              {/* Progress Bar */}
              <div className="mb-4">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-indigo-900 dark:text-indigo-200">
                    Progress
                  </span>
                  <span className="text-xs font-semibold text-indigo-700 dark:text-indigo-300">
                    {Math.round(progressPercent)}%
                  </span>
                </div>
                <div className="h-2 bg-indigo-200 dark:bg-indigo-900/40 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-gradient-to-r from-indigo-500 to-blue-500 transition-all duration-500 ease-out"
                    style={{ width: `${progressPercent}%` }}
                  ></div>
                </div>
              </div>

              {/* Step indicators */}
              <div className="flex gap-2 mb-4">
                {steps.map((step) => (
                  <div
                    key={step.number}
                    className="flex-1 relative"
                  >
                    <div
                      className={`w-full h-1.5 rounded-full transition-all duration-300 ${
                        step.completed
                          ? 'bg-emerald-500 dark:bg-emerald-400'
                          : step.number === onboardingStep + 1
                            ? 'bg-indigo-500 dark:bg-indigo-400'
                            : 'bg-neutral-300 dark:bg-neutral-700'
                      }`}
                    ></div>
                    <span
                      className={`absolute -top-6 left-1/2 transform -translate-x-1/2 text-xs font-semibold whitespace-nowrap ${
                        step.completed
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-indigo-600 dark:text-indigo-400'
                      }`}
                    >
                      {step.label}
                    </span>
                  </div>
                ))}
              </div>

              {/* CTA Buttons */}
              <div className="flex items-center gap-3 flex-wrap">
                <button
                  onClick={handleNavigate}
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-600 dark:hover:bg-indigo-700 text-white font-semibold rounded-lg transition-all duration-200 transform hover:scale-105 shadow-sm hover:shadow-md"
                >
                  <span>
                    {onboardingStep === 0 ? 'Start Now' : 'Continue Setup'}
                  </span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <a
                  href="/help"
                  className="inline-flex items-center gap-1 px-3 py-2.5 text-sm text-indigo-700 dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 rounded-lg transition-colors"
                >
                  <Lock className="w-4 h-4" />
                  Learn more
                </a>
              </div>
            </div>
          </div>

          {/* Close button */}
          <button
            onClick={handleDismiss}
            className="flex-shrink-0 p-2 text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/30 rounded-lg transition-colors"
            aria-label="Dismiss alert"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Feature lock indicator */}
        {company && !company.isApproved && (
          <div className="mt-4 pt-4 border-t border-indigo-200 dark:border-indigo-800">
            <div className="flex items-center gap-2 text-xs text-indigo-700 dark:text-indigo-300">
              <Lock className="w-3.5 h-3.5" />
              <span>Job posting will be available after completion and verification</span>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
