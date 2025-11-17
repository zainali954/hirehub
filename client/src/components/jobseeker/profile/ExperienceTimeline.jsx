import { Briefcase, Plus } from 'lucide-react'

const experiences = [
  { company: 'TechCorp', role: 'Senior Developer', duration: '2021 - Present', description: 'Leading development of cloud-based solutions' },
  { company: 'StartupXYZ', role: 'Full Stack Developer', duration: '2019 - 2021', description: 'Built scalable web applications' }
]

export default function ExperienceTimeline() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Experience</h2>
        <button className="flex items-center space-x-1 text-blue-600 dark:text-blue-400 hover:underline">
          <Plus className="w-4 h-4" />
          <span>Add Experience</span>
        </button>
      </div>

      <div className="space-y-6">
        {experiences.map((exp, idx) => (
          <div key={idx} className="flex space-x-4">
            <div className="flex flex-col items-center">
              <div className="w-10 h-10 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center">
                <Briefcase className="w-5 h-5 text-blue-600 dark:text-blue-400" />
              </div>
              {idx < experiences.length - 1 && <div className="w-0.5 h-full bg-gray-300 dark:bg-gray-600 mt-2"></div>}
            </div>
            <div className="flex-1 pb-6">
              <h3 className="font-semibold text-gray-900 dark:text-white">{exp.role}</h3>
              <p className="text-gray-600 dark:text-gray-400">{exp.company}</p>
              <p className="text-sm text-gray-500 dark:text-gray-500 mt-1">{exp.duration}</p>
              <p className="text-gray-700 dark:text-gray-300 mt-2">{exp.description}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
