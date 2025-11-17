import { Linkedin, Twitter, Github } from 'lucide-react'
import FormInput from '../form/FormInput'

export default function SocialLinks({ formData, onDataChange, errors }) {
  const handleChange = (e) => {
    const { name, value } = e.target
    onDataChange({ ...formData, [name]: value })
  }

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
          Social & Professional Links
        </h2>
        <p className="text-gray-600 dark:text-gray-400">
          Add your company's social profiles. These help job seekers learn more about you.
        </p>
      </div>

      {/* LinkedIn */}
      <div className="space-y-3">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-blue-600 to-blue-700 flex items-center justify-center">
            <Linkedin className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">LinkedIn</h3>
            <p className="text-xs text-gray-500 dark:text-gray-500">Company profile URL</p>
          </div>
        </div>
        <FormInput
          name="linkedin"
          type="url"
          placeholder="https://linkedin.com/company/your-company"
          value={formData.linkedin || ''}
          onChange={handleChange}
          error={errors?.linkedin}
        />
      </div>

      {/* Twitter */}
      <div className="space-y-3">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-sky-400 to-sky-500 flex items-center justify-center">
            <Twitter className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">Twitter</h3>
            <p className="text-xs text-gray-500 dark:text-gray-500">Company handle or profile URL</p>
          </div>
        </div>
        <FormInput
          name="twitter"
          type="url"
          placeholder="https://twitter.com/your-company"
          value={formData.twitter || ''}
          onChange={handleChange}
          error={errors?.twitter}
        />
      </div>

      {/* GitHub */}
      <div className="space-y-3">
        <div className="flex items-center gap-3 mb-3">
          <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gray-800 to-gray-900 dark:from-gray-100 dark:to-gray-200 flex items-center justify-center">
            <Github className="w-6 h-6 text-white dark:text-gray-900" />
          </div>
          <div>
            <h3 className="text-sm font-bold text-gray-900 dark:text-white">GitHub</h3>
            <p className="text-xs text-gray-500 dark:text-gray-500">Company account or organization</p>
          </div>
        </div>
        <FormInput
          name="github"
          type="url"
          placeholder="https://github.com/your-company"
          value={formData.github || ''}
          onChange={handleChange}
          error={errors?.github}
        />
      </div>

      <div className="bg-amber-50 dark:bg-amber-900/20 border border-amber-200 dark:border-amber-800 rounded-xl p-4">
        <p className="text-sm text-amber-900 dark:text-amber-300">
          ℹ️ <span className="font-semibold">Optional:</span> You can skip any social links and add them later. Focus on LinkedIn for the best results.
        </p>
      </div>
    </div>
  )
}
