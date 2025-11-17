import { ExternalLink, Plus } from 'lucide-react'

const projects = [
  { name: 'E-commerce Platform', description: 'Full-stack online store with payment integration', tech: ['React', 'Node.js', 'Stripe'] },
  { name: 'Task Management App', description: 'Collaborative project management tool', tech: ['Vue.js', 'Firebase'] }
]

export default function ProjectsGrid() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">Projects</h2>
        <button className="flex items-center space-x-1 text-blue-600 dark:text-blue-400 hover:underline">
          <Plus className="w-4 h-4" />
          <span>Add Project</span>
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {projects.map((project, idx) => (
          <div key={idx} className="border border-gray-200 dark:border-gray-700 rounded-lg p-4 hover:shadow-md transition">
            <div className="flex items-start justify-between mb-2">
              <h3 className="font-semibold text-gray-900 dark:text-white">{project.name}</h3>
              <ExternalLink className="w-4 h-4 text-gray-400 hover:text-blue-600 cursor-pointer" />
            </div>
            <p className="text-sm text-gray-600 dark:text-gray-400 mb-3">{project.description}</p>
            <div className="flex flex-wrap gap-2">
              {project.tech.map(tech => (
                <span key={tech} className="px-2 py-1 bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 text-xs rounded-full">
                  {tech}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
