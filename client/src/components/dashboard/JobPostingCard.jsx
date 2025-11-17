export default function JobPostingCard({ job, onEdit, onDelete, isApproved }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow hover:shadow-lg transition p-6 border border-gray-200 dark:border-gray-700">
      <div className="flex items-start justify-between mb-4">
        <div className="flex-1">
          <div className="flex items-center gap-3 mb-2">
            <h3 className="text-lg font-bold text-gray-900 dark:text-white">
              {job.title}
            </h3>
            <span
              className={`px-3 py-1 text-xs font-semibold rounded-full ${
                job.status === 'active'
                  ? 'bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-400'
                  : 'bg-gray-100 text-gray-800 dark:bg-gray-700 dark:text-gray-400'
              }`}
            >
              {job.status === 'active' ? '🟢 Active' : '⚫ Closed'}
            </span>
          </div>
        </div>
      </div>

      <p className="text-gray-700 dark:text-gray-300 text-sm mb-4 line-clamp-2">
        {job.description}
      </p>

      <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-6 py-4 border-y border-gray-200 dark:border-gray-700">
        <div>
          <p className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wide mb-1">
            Location
          </p>
          <p className="font-semibold text-gray-900 dark:text-white">
            {job.location}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wide mb-1">
            Type
          </p>
          <p className="font-semibold text-gray-900 dark:text-white">
            {job.type}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wide mb-1">
            Applications
          </p>
          <p className="font-semibold text-indigo-600 dark:text-indigo-400">
            {job.applications}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wide mb-1">
            Views
          </p>
          <p className="font-semibold text-purple-600 dark:text-purple-400">
            {job.views}
          </p>
        </div>
        <div>
          <p className="text-xs text-gray-600 dark:text-gray-400 uppercase tracking-wide mb-1">
            Posted
          </p>
          <p className="font-semibold text-gray-900 dark:text-white text-sm">
            {new Date(job.posted).toLocaleDateString()}
          </p>
        </div>
      </div>

      <div className="flex gap-3 justify-end">
        {isApproved && (
          <>
            <button
              onClick={() => onEdit(job._id)}
              className="px-4 py-2 border border-indigo-600 text-indigo-600 dark:text-indigo-400 dark:border-indigo-400 rounded-lg hover:bg-indigo-50 dark:hover:bg-indigo-900/20 transition font-medium"
            >
              ✏️ Edit
            </button>
            <button
              onClick={() => {
                if (confirm('Are you sure you want to delete this job posting?')) {
                  onDelete(job._id)
                }
              }}
              className="px-4 py-2 border border-red-600 text-red-600 dark:text-red-400 dark:border-red-400 rounded-lg hover:bg-red-50 dark:hover:bg-red-900/20 transition font-medium"
            >
              🗑️ Delete
            </button>
          </>
        )}
        <button className="px-4 py-2 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition font-medium">
          👁️ View ({job.views})
        </button>
      </div>
    </div>
  )
}
