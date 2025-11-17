export default function StatsCard({ title, value, icon, trend }) {
  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-lg transition">
      <div className="flex items-start justify-between mb-4">
        <div>
          <p className="text-sm text-gray-600 dark:text-gray-400 mb-1">
            {title}
          </p>
          <p className="text-3xl font-bold text-gray-900 dark:text-white">
            {value}
          </p>
        </div>
        <span className="text-3xl">{icon}</span>
      </div>
      <div className="flex items-center gap-1 text-sm text-gray-600 dark:text-gray-400">
        <span>📊</span>
        <span>{trend}</span>
      </div>
    </div>
  )
}
