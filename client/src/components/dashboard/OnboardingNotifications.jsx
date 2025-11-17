import { useEffect, useRef } from 'react'
import { useToast } from '../../contexts/ToastContext'

/**
 * Onboarding Notifications Component
 * Shows programmatic toasts for onboarding reminders and milestones
 * Place this inside CompanyDashboard to enable smart notifications
 */
export default function OnboardingNotifications({ company, userJustLogged = false }) {
  const { success, info, warning } = useToast()
  const notificationShownRef = useRef(false)

  useEffect(() => {
    // Prevent showing multiple times
    if (notificationShownRef.current) return
    
    if (!company) return

    // Don't show if onboarding is complete
    if (company.isOnboarded) {
      return
    }

    // Show appropriate notification based on onboarding step
    const step = company.onboardingStep || 0

    if (userJustLogged && step === 0) {
      // First time - welcome notification
      notificationShownRef.current = true
      info(
        '👋 Welcome to HireHub!',
        'Start by completing your company profile to unlock job posting and recruitment features.',
        {
          duration: 6000,
          position: 'top-center',
        }
      )
    } else if (step > 0 && step < 4) {
      // Progress reminder
      notificationShownRef.current = true
      const stepName = [
        'Basic Information',
        'Company Details',
        'Social Links',
        'Verification',
      ][step]
      
      warning(
        `📋 Complete Step ${step + 1}`,
        `You're making great progress! Next: ${stepName}. Click to continue.`,
        {
          duration: 7000,
          position: 'top-right',
          action: {
            label: 'Continue',
            onClick: () => {
              window.location.href = '/company/onboarding'
            },
          },
        }
      )
    } else if (step === 4 && !company.isApproved) {
      // Almost done - needs approval
      notificationShownRef.current = true
      success(
        '✨ Final Step Complete!',
        'Your company profile is complete. Our admin team is reviewing your details. You\'ll be notified once approved.',
        {
          duration: 8000,
          position: 'top-right',
        }
      )
    }
  }, [company, userJustLogged, success, info, warning])

  return null
}
