import { useEffect, useState } from 'react'
import { CheckCircle2, FileText, Send, Sparkles } from 'lucide-react'

const steps = [
  { icon: FileText, label: 'Reviewing your profile', duration: 1500 },
  { icon: Sparkles, label: 'Matching your skills', duration: 2000 },
  { icon: Send, label: 'Submitting application', duration: 1500 },
  { icon: CheckCircle2, label: 'Application sent!', duration: 1000 },
]

export default function ApplicationLoader({ onComplete }) {
  const [currentStep, setCurrentStep] = useState(0)
  const [progress, setProgress] = useState(0)

  useEffect(() => {
    if (currentStep >= steps.length) {
      setTimeout(() => onComplete?.(), 800)
      return
    }

    const stepDuration = steps[currentStep].duration
    const interval = 50
    const increment = (interval / stepDuration) * 100

    const timer = setInterval(() => {
      setProgress(prev => {
        if (prev >= 100) {
          setCurrentStep(c => c + 1)
          return 0
        }
        return Math.min(prev + increment, 100)
      })
    }, interval)

    return () => clearInterval(timer)
  }, [currentStep, onComplete])

  const CurrentIcon = currentStep < steps.length ? steps[currentStep].icon : CheckCircle2
  const isComplete = currentStep >= steps.length

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/60 backdrop-blur-sm">
      <div className="bg-white dark:bg-gray-800 rounded-2xl p-8 max-w-md w-full mx-4 shadow-2xl">
        {/* Animated Icon */}
        <div className="flex justify-center mb-6">
          <div className={`relative ${isComplete ? 'animate-bounce' : ''}`}>
            <div className="absolute inset-0 bg-indigo-500/20 rounded-full blur-xl animate-pulse"></div>
            <div className="relative w-20 h-20 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-full flex items-center justify-center">
              <CurrentIcon className={`w-10 h-10 text-white ${!isComplete ? 'animate-pulse' : ''}`} />
            </div>
          </div>
        </div>

        {/* Progress Steps */}
        <div className="space-y-3 mb-6">
          {steps.map((step, index) => {
            const StepIcon = step.icon
            const isActive = index === currentStep
            const isCompleted = index < currentStep
            
            return (
              <div
                key={index}
                className={`flex items-center gap-3 transition-all duration-300 ${
                  isActive ? 'scale-105' : isCompleted ? 'opacity-60' : 'opacity-30'
                }`}
              >
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                  isCompleted 
                    ? 'bg-green-500 dark:bg-green-600' 
                    : isActive 
                    ? 'bg-indigo-500 dark:bg-indigo-600' 
                    : 'bg-gray-200 dark:bg-gray-700'
                }`}>
                  {isCompleted ? (
                    <CheckCircle2 className="w-5 h-5 text-white" />
                  ) : (
                    <StepIcon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-400'}`} />
                  )}
                </div>
                <span className={`text-sm font-medium ${
                  isActive 
                    ? 'text-gray-900 dark:text-white' 
                    : 'text-gray-500 dark:text-gray-400'
                }`}>
                  {step.label}
                </span>
              </div>
            )
          })}
        </div>

        {/* Progress Bar */}
        {!isComplete && (
          <div className="space-y-2">
            <div className="w-full h-2 bg-gray-200 dark:bg-gray-700 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full transition-all duration-300 ease-out"
                style={{ width: `${(currentStep * 100 + progress) / steps.length}%` }}
              ></div>
            </div>
            <p className="text-xs text-center text-gray-500 dark:text-gray-400">
              {currentStep < steps.length ? steps[currentStep].label : 'Complete!'}
            </p>
          </div>
        )}

        {/* Success Message */}
        {isComplete && (
          <div className="text-center animate-fade-in">
            <p className="text-lg font-semibold text-green-600 dark:text-green-400">
              Application Submitted Successfully! 🎉
            </p>
            <p className="text-sm text-gray-600 dark:text-gray-400 mt-2">
              You'll hear back from the recruiter soon
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
