import { Briefcase, Lightbulb, TrendingUp, ArrowRight } from 'lucide-react'

export default function RightPanelCards() {
  return (
    <div className="space-y-4 sticky top-20">
      {/* Recommended Jobs */}
      <div className="bg-white dark:bg-gray-800 rounded-xl p-6 shadow-sm border border-gray-200 dark:border-gray-700">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-semibold text-gray-900 dark:text-white flex items-center">
            <Briefcase className="w-5 h-5 mr-2 text-blue-500" />
            Recommended Jobs
          </h3>
        </div>
        <div className="space-y-3">
          {[1, 2, 3].map(i => (
            <div key={i} className="p-3 bg-gray-50 dark:bg-gray-700 rounded-lg hover:bg-gray-100 dark:hover:bg-gray-600 cursor-pointer transition">
              <h4 className="font-medium text-sm text-gray-900 dark:text-white">Senior Developer</h4>
              <p className="text-xs text-gray-500 dark:text-gray-400">TechCorp • Remote</p>
              <button className="mt-2 text-xs text-blue-600 dark:text-blue-400 font-medium hover:underline">
                Quick Apply →
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Career Tips */}
      <div className="bg-gradient-to-br from-purple-50 to-pink-50 dark:from-purple-900/20 dark:to-pink-900/20 rounded-xl p-6 border border-purple-200 dark:border-purple-800">
        <div className="flex items-center mb-4">
          <Lightbulb className="w-5 h-5 mr-2 text-purple-600 dark:text-purple-400" />
          <h3 className="font-semibold text-gray-900 dark:text-white">Career Tips</h3>
        </div>
        <p className="text-sm text-gray-700 dark:text-gray-300 mb-3">
          "Tailor your resume for each job application to increase your chances by 40%"
        </p>
        <button className="text-sm text-purple-600 dark:text-purple-400 font-medium hover:underline flex items-center">
          Read More <ArrowRight className="w-4 h-4 ml-1" />
        </button>
      </div>

      {/* Mood Tracker */}
      <div className="bg-gradient-to-br from-green-50 to-blue-50 dark:from-green-900/20 dark:to-blue-900/20 rounded-xl p-6 border border-green-200 dark:border-green-800">
        <div className="flex items-center mb-4">
          <TrendingUp className="w-5 h-5 mr-2 text-green-600 dark:text-green-400" />
          <h3 className="font-semibold text-gray-900 dark:text-white">Your Progress</h3>
        </div>
        <div className="text-center">
          <div className="text-4xl mb-2">🔥</div>
          <p className="text-sm text-gray-700 dark:text-gray-300">
            You've applied to <span className="font-bold text-green-600 dark:text-green-400">3 jobs</span> this week!
          </p>
        </div>
      </div>
    </div>
  )
}
