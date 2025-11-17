import { CheckCircle, AlertCircle, Clock } from 'lucide-react'

export default function VerificationStep({ company, isSubmitting }) {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Verify & Complete
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Review your company information and submit for verification.
        </p>
      </div>

      {/* Company Summary */}
      <div className="bg-gray-50 dark:bg-gray-800 rounded-xl border border-gray-200 dark:border-gray-700 p-6 space-y-4">
        <h3 className="text-lg font-bold text-gray-900 dark:text-white">Your Company Profile</h3>

        <div className="space-y-3">
          {/* Basic Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-gray-600 dark:text-gray-500 mb-1">
                Company Name
              </p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {company?.name || 'N/A'}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-gray-600 dark:text-gray-500 mb-1">
                Email
              </p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {company?.email || 'N/A'}
              </p>
            </div>
          </div>

          {/* Details */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-2 border-t border-gray-200 dark:border-gray-700">
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-gray-600 dark:text-gray-500 mb-1">
                Industry Niche
              </p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {company?.niche || 'Not specified'}
              </p>
            </div>
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-gray-600 dark:text-gray-500 mb-1">
                Company Size
              </p>
              <p className="text-sm font-medium text-gray-900 dark:text-white">
                {company?.size ? `${company.size} employees` : 'Not specified'}
              </p>
            </div>
          </div>

          {/* Location */}
          <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
            <p className="text-xs uppercase tracking-wider font-semibold text-gray-600 dark:text-gray-500 mb-1">
              Location
            </p>
            <p className="text-sm font-medium text-gray-900 dark:text-white">
              {company?.location ? 
                `${company.location.city}, ${company.location.state}, ${company.location.country}`.replace(/^, |, $/, '') || 'Not specified'
                : 'Not specified'
              }
            </p>
          </div>

          {/* Social Links */}
          {(company?.linkedin || company?.twitter || company?.github) && (
            <div className="pt-2 border-t border-gray-200 dark:border-gray-700">
              <p className="text-xs uppercase tracking-wider font-semibold text-gray-600 dark:text-gray-500 mb-2">
                Social Links
              </p>
              <div className="flex gap-2">
                {company?.linkedin && (
                  <a
                    href={company.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-100 dark:bg-blue-500/20 text-blue-700 dark:text-blue-400 text-xs font-medium hover:bg-blue-200 dark:hover:bg-blue-500/30 transition"
                  >
                    LinkedIn →
                  </a>
                )}
                {company?.twitter && (
                  <a
                    href={company.twitter}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-sky-100 dark:bg-sky-500/20 text-sky-700 dark:text-sky-400 text-xs font-medium hover:bg-sky-200 dark:hover:bg-sky-500/30 transition"
                  >
                    Twitter →
                  </a>
                )}
                {company?.github && (
                  <a
                    href={company.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-3 py-2 rounded-lg bg-gray-100 dark:bg-gray-500/20 text-gray-700 dark:text-gray-400 text-xs font-medium hover:bg-gray-200 dark:hover:bg-gray-500/30 transition"
                  >
                    GitHub →
                  </a>
                )}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Status Messages */}
      <div className="space-y-3">
        <div className="flex items-start gap-3 p-4 rounded-xl bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800">
          <Clock className="w-5 h-5 text-amber-600 dark:text-amber-400 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-semibold text-amber-900 dark:text-amber-300">Pending Verification</h4>
            <p className="text-sm text-amber-800 dark:text-amber-400 mt-1">
              Our team will review your company details and contact you within 24 hours.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-4 rounded-xl bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800">
          <AlertCircle className="w-5 h-5 text-blue-600 dark:text-blue-400 flex-shrink-0 mt-0.5" />
          <div>
            <h4 className="text-sm font-semibold text-blue-900 dark:text-blue-300">What happens next?</h4>
            <ul className="text-sm text-blue-800 dark:text-blue-400 mt-2 space-y-1 ml-4 list-disc">
              <li>Your company profile will be reviewed</li>
              <li>We'll verify your company information</li>
              <li>You'll receive a verification email</li>
              <li>Once approved, you can start posting jobs!</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-xl p-4 flex items-start gap-3">
        <CheckCircle className="w-5 h-5 text-green-600 dark:text-green-400 flex-shrink-0 mt-0.5" />
        <div>
          <h4 className="text-sm font-semibold text-green-900 dark:text-green-300">Almost there!</h4>
          <p className="text-sm text-green-800 dark:text-green-400 mt-1">
            Click "Complete Onboarding" below to submit your company profile for verification.
          </p>
        </div>
      </div>

      {isSubmitting && (
        <div className="flex items-center justify-center py-4">
          <div className="animate-spin w-5 h-5 border-2 border-indigo-600 border-t-transparent rounded-full"></div>
          <p className="ml-2 text-sm text-gray-600 dark:text-gray-400">Submitting your profile...</p>
        </div>
      )}
    </div>
  )
}
