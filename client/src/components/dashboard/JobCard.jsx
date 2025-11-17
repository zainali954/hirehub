export default function JobCard({ job, onSave, onApply, userRole }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <h3 className="text-lg font-bold text-gray-900 dark:text-white mb-1">
            {job.title}
          </h3>
          <p className="text-gray-600 dark:text-gray-400 text-sm mb-2">
            {job.company}
          </p>
        </div>
        {userRole === 'user' && (
          <button
            onClick={() => onSave(job._id)}
            className={`p-2 rounded-lg transition ${
              job.isSaved
                ? 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-600 dark:text-yellow-400'
                : 'bg-gray-100 dark:bg-gray-700 text-gray-600 dark:text-gray-400 hover:bg-gray-200 dark:hover:bg-gray-600'
            }`}
            title={job.isSaved ? 'Remove from saved' : 'Save job'}
          >
            <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 20 20">
              <path d="M5 4a2 2 0 012-2h6a2 2 0 012 2v14l-5-2.5L5 18V4z" />
            </svg>
          </button>
        )}
      </div>

      <div className="flex flex-wrap gap-2 mb-4 text-sm text-gray-600 dark:text-gray-400">
        <span className="flex items-center gap-1">
          📍 {job.location}
        </span>
        <span className="flex items-center gap-1">
          💼 {job.type}
        </span>
        <span className="flex items-center gap-1">
          💰 {job.salary}
        </span>
        <span className="flex items-center gap-1">
          📅 {job.posted}
        </span>
      </div>

      <p className="text-gray-700 dark:text-gray-300 text-sm mb-4 line-clamp-2">
        {job.description}
      </p>

      {job.skills && job.skills.length > 0 && (
        <div className="flex flex-wrap gap-2 mb-4">
          {job.skills.map((skill, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-indigo-100 dark:bg-indigo-900/30 text-indigo-700 dark:text-indigo-300 text-xs rounded-full font-medium"
            >
              {skill}
            </span>
          ))}
        </div>
      )}

      <div className="flex gap-3">
        {userRole === 'user' && (
          <>
            <button
              onClick={() => onApply(job._id)}
              className="flex-1 px-4 py-2 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700 transition font-medium"
            >
              Apply Now
            </button>
            <button className="px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-50 dark:hover:bg-gray-700 transition">
              Details
            </button>
          </>
        )}
      </div>
    </div>
  )
}
