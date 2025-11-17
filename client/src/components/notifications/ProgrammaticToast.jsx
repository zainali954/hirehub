import React from 'react'
import {
  CheckCircle,
  AlertCircle,
  Info,
  AlertTriangle,
  X,
  ArrowRight,
} from 'lucide-react'

/**
 * Programmatic Toast/Notification component
 * Can be used to show status updates about onboarding and other actions
 */
export default function ProgrammaticToast({
  id,
  type = 'info', // 'success', 'error', 'info', 'warning'
  title,
  message,
  action,
  onDismiss,
  autoClose = true,
  duration = 5000,
  position = 'bottom-right', // 'top-right', 'top-left', 'bottom-right', 'bottom-left', 'top-center'
}) {
  const [isVisible, setIsVisible] = React.useState(true)

  React.useEffect(() => {
    if (autoClose) {
      const timer = setTimeout(() => {
        setIsVisible(false)
        onDismiss?.()
      }, duration)

      return () => clearTimeout(timer)
    }
  }, [autoClose, duration, onDismiss])

  if (!isVisible) return null

  // Get icon based on type
  const getIcon = () => {
    switch (type) {
      case 'success':
        return <CheckCircle className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
      case 'error':
        return <AlertCircle className="w-5 h-5 text-red-600 dark:text-red-400" />
      case 'warning':
        return <AlertTriangle className="w-5 h-5 text-amber-600 dark:text-amber-400" />
      case 'info':
      default:
        return <Info className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
    }
  }

  // Get styling based on type
  const getStyleClasses = () => {
    const baseClasses =
      'bg-white dark:bg-neutral-900 border rounded-lg shadow-lg backdrop-blur-sm'

    switch (type) {
      case 'success':
        return `${baseClasses} border-emerald-200 dark:border-emerald-800 bg-emerald-50 dark:bg-emerald-900/20`
      case 'error':
        return `${baseClasses} border-red-200 dark:border-red-800 bg-red-50 dark:bg-red-900/20`
      case 'warning':
        return `${baseClasses} border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-900/20`
      case 'info':
      default:
        return `${baseClasses} border-indigo-200 dark:border-indigo-800 bg-indigo-50 dark:bg-indigo-900/20`
    }
  }

  const getTextClasses = () => {
    switch (type) {
      case 'success':
        return { title: 'text-emerald-900 dark:text-emerald-200', message: 'text-emerald-800 dark:text-emerald-300' }
      case 'error':
        return { title: 'text-red-900 dark:text-red-200', message: 'text-red-800 dark:text-red-300' }
      case 'warning':
        return { title: 'text-amber-900 dark:text-amber-200', message: 'text-amber-800 dark:text-amber-300' }
      case 'info':
      default:
        return { title: 'text-indigo-900 dark:text-indigo-200', message: 'text-indigo-800 dark:text-indigo-300' }
    }
  }

  const textClasses = getTextClasses()

  return (
    <div className={`fixed ${position} z-50 p-4 animate-in fade-in slide-in-from-bottom-5 duration-300`}>
      <div className={`${getStyleClasses()} p-4 min-w-96 max-w-md`}>
        <div className="flex gap-3">
          {/* Icon */}
          <div className="flex-shrink-0 mt-0.5">{getIcon()}</div>

          {/* Content */}
          <div className="flex-1 min-w-0">
            {title && (
              <h3 className={`font-semibold text-sm ${textClasses.title}`}>
                {title}
              </h3>
            )}
            {message && (
              <p className={`text-sm mt-1 ${textClasses.message}`}>
                {message}
              </p>
            )}

            {/* Action button */}
            {action && (
              <button
                onClick={() => {
                  action.onClick()
                  setIsVisible(false)
                  onDismiss?.()
                }}
                className={`mt-2 inline-flex items-center gap-1 text-sm font-semibold px-3 py-1.5 rounded-md transition-colors ${
                  type === 'success'
                    ? 'text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/30'
                    : type === 'error'
                      ? 'text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30'
                      : type === 'warning'
                        ? 'text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900/30'
                        : 'text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/30'
                }`}
              >
                {action.label}
                {action.showArrow !== false && <ArrowRight className="w-3 h-3" />}
              </button>
            )}
          </div>

          {/* Close button */}
          <button
            onClick={() => {
              setIsVisible(false)
              onDismiss?.()
            }}
            className={`flex-shrink-0 p-1 rounded-md transition-colors ${
              type === 'success'
                ? 'text-emerald-600 dark:text-emerald-400 hover:bg-emerald-100 dark:hover:bg-emerald-900/30'
                : type === 'error'
                  ? 'text-red-600 dark:text-red-400 hover:bg-red-100 dark:hover:bg-red-900/30'
                  : type === 'warning'
                    ? 'text-amber-600 dark:text-amber-400 hover:bg-amber-100 dark:hover:bg-amber-900/30'
                    : 'text-indigo-600 dark:text-indigo-400 hover:bg-indigo-100 dark:hover:bg-indigo-900/30'
            }`}
            aria-label="Close"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
      </div>
    </div>
  )
}
