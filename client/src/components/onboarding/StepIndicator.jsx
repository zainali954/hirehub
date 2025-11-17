import { Check } from 'lucide-react'

export default function StepIndicator({ currentStep, totalSteps = 4 }) {
  const steps = [
    { step: 1, title: 'Basic Info' },
    { step: 2, title: 'Company Details' },
    { step: 3, title: 'Social Links' },
    { step: 4, title: 'Verification' }
  ]

  return (
    <div className="mb-8">
      <div className="flex items-center justify-between">
        {steps.map((s, index) => (
          <div key={s.step} className="flex items-center">
            {/* Step Circle */}
            <div
              className={`w-12 h-12 rounded-full flex items-center justify-center font-bold text-sm transition-all duration-300 ${
                s.step < currentStep
                  ? 'bg-green-500 text-white'
                  : s.step === currentStep
                  ? 'bg-indigo-600 dark:bg-indigo-500 text-white ring-4 ring-indigo-100 dark:ring-indigo-900/30'
                  : 'bg-gray-200 dark:bg-gray-700 text-gray-700 dark:text-gray-400'
              }`}
            >
              {s.step < currentStep ? <Check className="w-6 h-6" /> : s.step}
            </div>

            {/* Step Title */}
            <div className="ml-3">
              <p className="text-xs uppercase tracking-wider font-semibold text-gray-600 dark:text-gray-500">
                Step {s.step}
              </p>
              <p
                className={`text-sm font-medium ${
                  s.step <= currentStep
                    ? 'text-gray-900 dark:text-white'
                    : 'text-gray-500 dark:text-gray-500'
                }`}
              >
                {s.title}
              </p>
            </div>

            {/* Connector Line */}
            {index < steps.length - 1 && (
              <div
                className={`h-1 flex-1 mx-4 rounded-full transition-all duration-300 ${
                  s.step < currentStep
                    ? 'bg-green-500'
                    : 'bg-gray-200 dark:bg-gray-700'
                }`}
              />
            )}
          </div>
        ))}
      </div>
    </div>
  )
}
