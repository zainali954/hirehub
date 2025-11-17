import FormInput from '../form/FormInput'
import FormTextarea from '../form/FormTextarea'

export default function CompanyBasicInfo({ formData, onDataChange, errors }) {
  const handleChange = (e) => {
    const { name, value } = e.target
    onDataChange({ ...formData, [name]: value })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Let's Get Started
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Tell us about your company basics. Don't worry, you can always update these later.
        </p>
      </div>

      <FormInput
        label="Company Name"
        name="name"
        placeholder="e.g., TechCorp Industries"
        value={formData.name || ''}
        onChange={handleChange}
        error={errors?.name}
        required
      />

      <FormInput
        label="Company Email"
        name="email"
        type="email"
        placeholder="hello@company.com"
        value={formData.email || ''}
        onChange={handleChange}
        error={errors?.email}
        required
      />

      <FormInput
        label="Phone Number"
        name="phone"
        type="tel"
        placeholder="+1 (555) 123-4567"
        value={formData.phone || ''}
        onChange={handleChange}
        error={errors?.phone}
      />

      <FormInput
        label="Website"
        name="website"
        type="url"
        placeholder="https://yourcompany.com"
        value={formData.website || ''}
        onChange={handleChange}
        error={errors?.website}
      />

      <FormTextarea
        label="Company Description"
        name="description"
        placeholder="Briefly describe your company, its mission, and what makes it unique..."
        value={formData.description || ''}
        onChange={handleChange}
        error={errors?.description}
        rows={4}
        maxLength={500}
      />

      <p className="text-xs text-gray-500 dark:text-gray-400">
        ℹ️ All fields marked with * are required. Other fields can be completed later.
      </p>
    </div>
  )
}
