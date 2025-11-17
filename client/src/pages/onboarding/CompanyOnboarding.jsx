import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import api from '../../services/apiClient'
import StepIndicator from '../../components/onboarding/StepIndicator'
import CompanyBasicInfo from '../../components/onboarding/CompanyBasicInfo'
import CompanyDetails from '../../components/onboarding/CompanyDetails'
import SocialLinks from '../../components/onboarding/SocialLinks'
import VerificationStep from '../../components/onboarding/VerificationStep'

export default function CompanyOnboarding() {
  const navigate = useNavigate()
  const [currentStep, setCurrentStep] = useState(1)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isLoading, setIsLoading] = useState(true)
  const [company, setCompany] = useState(null)

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    website: '',
    description: '',
    niche: '',
    size: '',
    location: {
      city: '',
      state: '',
      country: ''
    },
    linkedin: '',
    twitter: '',
    github: ''
  })

  const [errors, setErrors] = useState({})

  // Load company data on mount
  useEffect(() => {
    const loadCompanyData = async () => {
      try {
        const response = await api.get('/api/v1/company/me')
        if (response.data.ok && response.data.company) {
          const comp = response.data.company
          setCompany(comp)
          
          // Pre-fill form with existing data
          setFormData({
            name: comp.name || '',
            email: comp.email || '',
            phone: comp.phone || '',
            website: comp.website || '',
            description: comp.description || '',
            niche: comp.niche || '',
            size: comp.size || '',
            location: comp.location || { city: '', state: '', country: '' },
            linkedin: comp.linkedin || '',
            twitter: comp.twitter || '',
            github: comp.github || ''
          })

          // Set current step based on onboarding progress
          setCurrentStep(comp.onboardingStep + 1 || 1)
        }
      } catch (error) {
        // Company doesn't exist yet - this is normal for first-time onboarding
        console.log('No existing company found, starting fresh onboarding')
      } finally {
        setIsLoading(false)
      }
    }

    loadCompanyData()
  }, [])

  const validateStep = () => {
    const newErrors = {}

    switch (currentStep) {
      case 1:
        // Basic Info validation
        if (!formData.name?.trim()) newErrors.name = 'Company name is required'
        if (!formData.email?.trim()) newErrors.email = 'Company email is required'
        if (formData.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
          newErrors.email = 'Please enter a valid email'
        }
        if (formData.website && !/^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/.test(formData.website)) {
          newErrors.website = 'Please enter a valid website URL'
        }
        break

      case 2:
        // Company Details validation
        if (!formData.niche) newErrors.niche = 'Please select an industry niche'
        if (!formData.size) newErrors.size = 'Please select company size'
        break

      case 3:
        // Social Links validation (all optional)
        if (formData.linkedin && !/^https?:\/\/.+/.test(formData.linkedin)) {
          newErrors.linkedin = 'Please enter a valid URL'
        }
        if (formData.twitter && !/^https?:\/\/.+/.test(formData.twitter)) {
          newErrors.twitter = 'Please enter a valid URL'
        }
        if (formData.github && !/^https?:\/\/.+/.test(formData.github)) {
          newErrors.github = 'Please enter a valid URL'
        }
        break

      default:
        break
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleNext = () => {
    if (validateStep()) {
      setCurrentStep(currentStep + 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handlePrevious = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1)
      window.scrollTo({ top: 0, behavior: 'smooth' })
    }
  }

  const handleSubmit = async (e) => {
    e?.preventDefault()

    if (!validateStep()) {
      return
    }

    // Validate required fields before submission
    if (!formData.name || !formData.email) {
      toast.error('Please complete all required fields in Step 1')
      setCurrentStep(1)
      setIsSubmitting(false)
      return
    }

    setIsSubmitting(true)
    try {
      let companyId = company?._id
      let createdCompany = null

      // If company doesn't exist, create it first
      if (!companyId) {
        // Debug: Log all form data
        console.log('Full formData:', formData)
        console.log('Email value:', formData.email)
        console.log('Email type:', typeof formData.email)
        console.log('Email length:', formData.email?.length)

        // Ensure email is not empty
        if (!formData.email || formData.email.trim() === '') {
          toast.error('Company email is required. Please go back to Step 1 and fill in the email field.')
          setCurrentStep(1)
          setIsSubmitting(false)
          return
        }

        const createData = {
          name: formData.name?.trim(),
          email: formData.email?.trim(),
          description: formData.description?.trim() || '',
          website: formData.website?.trim() || '',
          location: formData.location || { city: '', state: '', country: '' },
          size: formData.size || null
        }

        console.log('Sending createData:', createData)

        const createResponse = await api.post('/api/v1/company/onboard', createData)
        
        if (!createResponse.data.ok) {
          toast.error(createResponse.data.error || 'Failed to create company')
          setIsSubmitting(false)
          return
        }

        createdCompany = createResponse.data.company
        companyId = createdCompany._id
      }

      // Update company with all additional onboarding data
      const updateData = {
        description: formData.description,
        website: formData.website,
        location: formData.location,
        size: formData.size,
        email: formData.email,
        phone: formData.phone,
        niche: formData.niche,
        linkedin: formData.linkedin,
        twitter: formData.twitter,
        github: formData.github,
        onboardingStep: 4
      }

      const response = await api.put(`/api/v1/company/${companyId}`, updateData)

      if (response.data.ok) {
        setCompany(response.data.company)
        toast.success('Company onboarding completed successfully!')
        setTimeout(() => {
          navigate('/company/dashboard')
        }, 1500)
      } else {
        toast.error(response.data.error || 'Failed to complete onboarding')
      }
    } catch (error) {
      console.error('Onboarding error:', error)
      toast.error(error.response?.data?.error || 'An error occurred. Please try again.')
    } finally {
      setIsSubmitting(false)
    }
  }

  if (isLoading) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-950 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin w-12 h-12 border-4 border-gray-200 dark:border-gray-800 border-t-indigo-600 rounded-full mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading your company profile...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-gray-950 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-br from-indigo-500 to-indigo-700 mb-4">
            <span className="text-2xl font-bold text-white">HH</span>
          </div>
          <h1 className="text-4xl font-bold text-gray-900 dark:text-white mb-2">
            Complete Your Profile
          </h1>
          <p className="text-gray-600 dark:text-gray-400 text-lg">
            Set up your company to start hiring top talent
          </p>
        </div>

        {/* Step Indicator */}
        <StepIndicator currentStep={currentStep} totalSteps={4} />

        {/* Form Container */}
        <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 shadow-lg overflow-hidden">
          <div className="p-8 md:p-12">
            {/* Step 1: Basic Info */}
            {currentStep === 1 && (
              <CompanyBasicInfo
                formData={formData}
                onDataChange={setFormData}
                errors={errors}
              />
            )}

            {/* Step 2: Company Details */}
            {currentStep === 2 && (
              <CompanyDetails
                formData={formData}
                onDataChange={setFormData}
                errors={errors}
              />
            )}

            {/* Step 3: Social Links */}
            {currentStep === 3 && (
              <SocialLinks
                formData={formData}
                onDataChange={setFormData}
                errors={errors}
              />
            )}

            {/* Step 4: Verification */}
            {currentStep === 4 && (
              <VerificationStep
                company={company || formData}
                isSubmitting={isSubmitting}
              />
            )}
          </div>

          {/* Footer - Navigation Buttons */}
          <div className="bg-gray-50 dark:bg-gray-800/50 border-t border-gray-200 dark:border-gray-800 px-8 md:px-12 py-6 flex justify-between items-center">
            {/* Previous Button */}
            <button
              onClick={handlePrevious}
              disabled={currentStep === 1}
              className={`px-6 py-2.5 rounded-xl font-medium transition-all duration-200 ${
                currentStep === 1
                  ? 'text-gray-400 dark:text-gray-600 cursor-not-allowed'
                  : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
              }`}
            >
              ← Previous
            </button>

            {/* Step Counter */}
            <div className="text-sm text-gray-600 dark:text-gray-400">
              Step {currentStep} of 4
            </div>

            {/* Next / Submit Button */}
            <button
              onClick={currentStep === 4 ? handleSubmit : handleNext}
              disabled={isSubmitting}
              className={`px-8 py-2.5 rounded-xl font-medium transition-all duration-200 text-white shadow-sm ${
                isSubmitting
                  ? 'bg-indigo-400 cursor-not-allowed'
                  : 'bg-indigo-600 hover:bg-indigo-700 dark:bg-indigo-500 dark:hover:bg-indigo-600 active:bg-indigo-800 hover:shadow-md'
              }`}
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <span className="animate-spin w-4 h-4 border-2 border-white border-t-transparent rounded-full"></span>
                  Submitting...
                </span>
              ) : currentStep === 4 ? (
                'Complete Onboarding'
              ) : (
                'Next →'
              )}
            </button>
          </div>
        </div>

        {/* Footer Text */}
        <div className="mt-8 text-center text-sm text-gray-600 dark:text-gray-400">
          <p>
            Already completed? You can update your company details anytime from the settings page.
          </p>
        </div>
      </div>
    </div>
  )
}
