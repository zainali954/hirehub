import FormInput from '../form/FormInput'
import FormSelect from '../form/FormSelect'

export default function CompanyDetails({ formData, onDataChange, errors }) {
  const handleChange = (e) => {
    const { name, value } = e.target
    onDataChange({ ...formData, [name]: value })
  }

  const companySizeOptions = [
    { value: '1-10', label: '1-10 employees' },
    { value: '11-50', label: '11-50 employees' },
    { value: '51-200', label: '51-200 employees' },
    { value: '201-500', label: '201-500 employees' },
    { value: '501-1000', label: '501-1,000 employees' },
    { value: '1000+', label: '1,000+ employees' }
  ]

  const nicheOptions = [
    { value: 'Technology', label: 'Technology' },
    { value: 'Finance', label: 'Finance & Banking' },
    { value: 'Healthcare', label: 'Healthcare' },
    { value: 'Retail', label: 'Retail & E-commerce' },
    { value: 'Manufacturing', label: 'Manufacturing' },
    { value: 'Education', label: 'Education' },
    { value: 'Real Estate', label: 'Real Estate' },
    { value: 'Hospitality', label: 'Hospitality & Travel' },
    { value: 'Media', label: 'Media & Entertainment' },
    { value: 'Energy', label: 'Energy & Utilities' },
    { value: 'Telecommunications', label: 'Telecommunications' },
    { value: 'Transportation', label: 'Transportation & Logistics' },
    { value: 'Other', label: 'Other' }
  ]

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Company Details
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Help us understand your company better with these details.
        </p>
      </div>

      <FormSelect
        label="Industry Niche"
        name="niche"
        options={nicheOptions}
        value={formData.niche || ''}
        onChange={handleChange}
        error={errors?.niche}
        placeholder="Select your industry"
      />

      <FormSelect
        label="Company Size"
        name="size"
        options={companySizeOptions}
        value={formData.size || ''}
        onChange={handleChange}
        error={errors?.size}
        placeholder="How many employees?"
      />

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <FormInput
          label="City"
          name="city"
          placeholder="San Francisco"
          value={formData.location?.city || ''}
          onChange={(e) => {
            const { value } = e.target
            onDataChange({
              ...formData,
              location: { ...formData.location, city: value }
            })
          }}
          error={errors?.city}
        />

        <FormInput
          label="State/Province"
          name="state"
          placeholder="California"
          value={formData.location?.state || ''}
          onChange={(e) => {
            const { value } = e.target
            onDataChange({
              ...formData,
              location: { ...formData.location, state: value }
            })
          }}
          error={errors?.state}
        />
      </div>

      <FormInput
        label="Country"
        name="country"
        placeholder="United States"
        value={formData.location?.country || ''}
        onChange={(e) => {
          const { value } = e.target
          onDataChange({
            ...formData,
            location: { ...formData.location, country: value }
          })
        }}
        error={errors?.country}
      />

      <div className="bg-indigo-50 dark:bg-indigo-900/20 border border-indigo-200 dark:border-indigo-800 rounded-xl p-4">
        <p className="text-sm text-indigo-900 dark:text-indigo-300">
          💡 <span className="font-semibold">Tip:</span> Accurate company details help job seekers find you and increase your visibility on the platform.
        </p>
      </div>
    </div>
  )
}
