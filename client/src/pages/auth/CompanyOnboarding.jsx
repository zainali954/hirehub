import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import toast from 'react-hot-toast'
import FormInput from '../../components/form/FormInput'
import FormTextarea from '../../components/form/FormTextarea'
import FormSelect from '../../components/form/FormSelect'
import FormButton from '../../components/form/FormButton'
import FormError from '../../components/form/FormError'
import StepIndicator from '../../components/form/StepIndicator'
import LogoBrand from '../../components/LogoBrand'
import ThemeToggle from '../../components/ThemeToggle'
import api from '../../services/apiClient'

export default function CompanyOnboarding() {
  const navigate = useNavigate()
  const [loading, setLoading] = useState(true)
  const [submitting, setSubmitting] = useState(false)
  const [currentStep, setCurrentStep] = useState(0)
  const [error, setError] = useState(null)
  const [companyId, setCompanyId] = useState(null)

  const companySizeOptions = [
    { value: '1-10', label: '1-10 employees' },
    { value: '11-50', label: '11-50 employees' },
    { value: '51-200', label: '51-200 employees' },
    { value: '201-500', label: '201-500 employees' },
    { value: '501-1000', label: '501-1000 employees' },
    { value: '1000+', label: '1000+ employees' }
  ]

  const steps = [
    { id: 'basic', label: 'Basic Info' },
    { id: 'details', label: 'Details' },
    { id: 'confirm', label: 'Review' }
  ]

  const [form, setForm] = useState({
    name: '',
    description: '',
    website: '',
    location: {
      city: '',
      state: '',
      country: ''
    },
    size: ''
  })

  const [errors, setErrors] = useState({})

  // Check onboarding status on mount
  useEffect(() => {
    checkOnboardingStatus()
  }, [])

  const checkOnboardingStatus = async () => {
    try {
      const response = await api.get('/api/v1/company/onboarding-status')
      
      if (!response.data.needsOnboarding) {
        // Already onboarded, redirect to company dashboard
        navigate('/company/dashboard')
        return
      }
      
      if (response.data.company) {
        setCompanyId(response.data.company._id)
      }
      setLoading(false)
    } catch (error) {
      console.error('Onboarding status check error:', error)
      setError('Failed to load onboarding status')
      setLoading(false)
    }
  }

  const validateStep = (step) => {
    const newErrors = {}

    if (step === 0) {
      // Basic info validation
      if (!form.name.trim()) {
        newErrors.name = 'Company name is required'
      }
    } else if (step === 1) {
      // Details validation
      if (!form.description.trim()) {
        newErrors.description = 'Company description is required'
      } else if (form.description.length < 50) {
        newErrors.description = 'Description must be at least 50 characters'
      }

      if (!form.size) {
        newErrors.size = 'Company size is required'
      }

      // Validate website if provided
      if (form.website) {
        const urlRegex = /^(https?:\/\/)?([\da-z\.-]+)\.([a-z\.]{2,6})([\/\w \.-]*)*\/?$/
        if (!urlRegex.test(form.website)) {
          newErrors.website = 'Please enter a valid website URL'
        }
      }

      // Validate location
      if (!form.location.city.trim()) {
        newErrors['location.city'] = 'City is required'
      }
      if (!form.location.country.trim()) {
        newErrors['location.country'] = 'Country is required'
      }
    }

    setErrors(newErrors)
    return Object.keys(newErrors).length === 0
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    
    if (name.includes('.')) {
      const [parent, child] = name.split('.')
      setForm(prev => ({
        ...prev,
        [parent]: {
          ...prev[parent],
          [child]: value
        }
      }))
    } else {
      setForm(prev => ({
        ...prev,
        [name]: value
      }))
    }

    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const handleNext = () => {
    if (validateStep(currentStep)) {
      setCurrentStep(prev => Math.min(prev + 1, steps.length - 1))
    }
  }

  const handlePrev = () => {
    setCurrentStep(prev => Math.max(prev - 1, 0))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    if (!validateStep(currentStep)) {
      return
    }

    setSubmitting(true)
    try {
      const response = await api.post('/api/v1/company/onboard', {
        name: form.name,
        description: form.description,
        website: form.website || '',
        location: form.location,
        size: form.size
      })

      if (response.data.ok) {
        toast.success('Company onboarded successfully! 🎉')
        setCompanyId(response.data.company._id)
        
        // Redirect to company dashboard
        setTimeout(() => {
          navigate('/company/dashboard')
        }, 1500)
      }
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Failed to onboard company'
      setError(errorMessage)
      toast.error(errorMessage)
      console.error('Onboarding error:', error)
    } finally {
      setSubmitting(false)
    }
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-white dark:bg-gray-900">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-indigo-600 mx-auto mb-4"></div>
          <p className="text-gray-600 dark:text-gray-400">Loading onboarding...</p>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-gray-100">
      {/* Header */}
      <div className="border-b border-gray-200 dark:border-gray-800">
        <div className="max-w-2xl mx-auto px-4 py-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <LogoBrand />
          <ThemeToggle />
        </div>
      </div>

      {/* Main Content */}
      <div className="max-w-2xl mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {/* Page Title */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold">Complete Your Company Profile</h1>
          <p className="text-gray-600 dark:text-gray-400 mt-2">
            Let's get your company set up. This information helps us connect you with the right talent.
          </p>
        </div>

        {/* Step Indicator */}
        <StepIndicator steps={steps} currentStep={currentStep} />

        {/* Error Message */}
        {error && (
          <FormError 
            message={error} 
            onDismiss={() => setError(null)}
          />
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-8">
          {/* Step 0: Basic Info */}
          {currentStep === 0 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold mb-4">Basic Information</h2>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  Start with your company's basic information.
                </p>
              </div>

              <FormInput
                label="Company Name"
                name="name"
                placeholder="Acme Inc."
                value={form.name}
                onChange={handleChange}
                error={errors.name}
                required
                helperText="Make it memorable and unique"
              />

              <div className="p-4 bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg">
                <p className="text-sm text-blue-900 dark:text-blue-200">
                  💡 Your company name must be unique and cannot be changed later.
                </p>
              </div>
            </div>
          )}

          {/* Step 1: Details */}
          {currentStep === 1 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold mb-4">Company Details</h2>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  Tell us more about your company.
                </p>
              </div>

              <FormTextarea
                label="Company Description"
                name="description"
                placeholder="Tell us about your company, your mission, and what makes you special..."
                value={form.description}
                onChange={handleChange}
                error={errors.description}
                required
                rows={5}
                maxLength={2000}
                helperText="Minimum 50 characters. This helps job seekers understand your company."
              />

              <FormInput
                label="Website"
                name="website"
                type="url"
                placeholder="https://www.example.com"
                value={form.website}
                onChange={handleChange}
                error={errors.website}
                helperText="Optional. Make sure to include https://"
              />

              <FormSelect
                label="Company Size"
                name="size"
                options={companySizeOptions}
                value={form.size}
                onChange={handleChange}
                error={errors.size}
                required
                helperText="This helps candidates understand your company scale"
              />

              <div className="space-y-4">
                <h3 className="font-medium">Location</h3>
                <FormInput
                  label="City"
                  name="location.city"
                  placeholder="San Francisco"
                  value={form.location.city}
                  onChange={handleChange}
                  error={errors['location.city']}
                  required
                />
                <FormInput
                  label="State/Province"
                  name="location.state"
                  placeholder="California (optional)"
                  value={form.location.state}
                  onChange={handleChange}
                />
                <FormInput
                  label="Country"
                  name="location.country"
                  placeholder="United States"
                  value={form.location.country}
                  onChange={handleChange}
                  error={errors['location.country']}
                  required
                />
              </div>
            </div>
          )}

          {/* Step 2: Review */}
          {currentStep === 2 && (
            <div className="space-y-6">
              <div>
                <h2 className="text-xl font-semibold mb-4">Review Your Information</h2>
                <p className="text-gray-600 dark:text-gray-400 text-sm mb-4">
                  Please review the information before submitting.
                </p>
              </div>

              <div className="space-y-4 bg-gray-50 dark:bg-gray-800 rounded-lg p-6">
                <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Company Name</p>
                  <p className="text-lg font-semibold mt-1">{form.name}</p>
                </div>

                <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Description</p>
                  <p className="text-sm mt-1">{form.description}</p>
                </div>

                {form.website && (
                  <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
                    <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Website</p>
                    <a
                      href={form.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline mt-1"
                    >
                      {form.website}
                    </a>
                  </div>
                )}

                <div className="border-b border-gray-200 dark:border-gray-700 pb-4">
                  <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Company Size</p>
                  <p className="text-sm mt-1">
                    {companySizeOptions.find(opt => opt.value === form.size)?.label}
                  </p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400 font-medium">Location</p>
                  <p className="text-sm mt-1">
                    {form.location.city}
                    {form.location.state && `, ${form.location.state}`}
                    {form.location.country && `, ${form.location.country}`}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-green-50 dark:bg-green-900/20 border border-green-200 dark:border-green-800 rounded-lg">
                <p className="text-sm text-green-900 dark:text-green-200">
                  ✅ Everything looks good! Click submit to complete your onboarding.
                </p>
              </div>
            </div>
          )}

          {/* Navigation Buttons */}
          <div className="flex gap-3 pt-6 border-t border-gray-200 dark:border-gray-800">
            {currentStep > 0 && (
              <FormButton
                type="button"
                variant="secondary"
                onClick={handlePrev}
                disabled={submitting}
              >
                Previous
              </FormButton>
            )}

            {currentStep < steps.length - 1 ? (
              <FormButton
                type="button"
                variant="primary"
                onClick={handleNext}
                disabled={submitting}
                className="ml-auto"
              >
                Next
              </FormButton>
            ) : (
              <FormButton
                type="submit"
                variant="primary"
                loading={submitting}
                disabled={submitting}
                className="ml-auto"
              >
                {submitting ? 'Completing...' : 'Complete Onboarding'}
              </FormButton>
            )}
          </div>
        </form>

        {/* Skip for now (optional) */}
        {currentStep < steps.length - 1 && (
          <div className="mt-4 text-center">
            <button
              type="button"
              onClick={() => navigate('/company/dashboard')}
              className="text-sm text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200"
            >
              Skip for now
            </button>
          </div>
        )}
      </div>
    </div>
  )
}
