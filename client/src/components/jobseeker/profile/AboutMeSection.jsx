import { Edit } from 'lucide-react'

export default function AboutMeSection() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <div className="flex items-center justify-between mb-4">
        <h2 className="text-xl font-bold text-gray-900 dark:text-white">About Me</h2>
        <button className="p-2 text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white transition">
          <Edit className="w-5 h-5" />
        </button>
      </div>
      <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
        Passionate full-stack developer with 5+ years of experience building scalable web applications. 
        Specialized in React, Node.js, and cloud technologies. Love solving complex problems and creating 
        user-friendly experiences. Always eager to learn new technologies and best practices.
      </p>
    </div>
  )
}
