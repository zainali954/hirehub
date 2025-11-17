import { FileText, Upload, Eye } from 'lucide-react'

export default function ResumeSection() {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-6">
      <h2 className="text-xl font-bold text-gray-900 dark:text-white mb-6">Resume</h2>
      
      <div className="border-2 border-dashed border-gray-300 dark:border-gray-600 rounded-xl p-8">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4">
            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/30 rounded-lg flex items-center justify-center">
              <FileText className="w-6 h-6 text-blue-600 dark:text-blue-400" />
            </div>
            <div>
              <p className="font-medium text-gray-900 dark:text-white">Ali_Khan_Resume.pdf</p>
              <p className="text-sm text-gray-600 dark:text-gray-400">Uploaded 2 weeks ago • 245 KB</p>
            </div>
          </div>
          
          <div className="flex space-x-2">
            <button className="flex items-center space-x-2 px-4 py-2 border border-gray-300 dark:border-gray-600 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-700 transition">
              <Eye className="w-4 h-4" />
              <span>View</span>
            </button>
            <button className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition">
              <Upload className="w-4 h-4" />
              <span>Update</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
