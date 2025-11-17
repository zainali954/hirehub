import { useState } from 'react'
import { Search, Filter, X, FileText, Calendar } from 'lucide-react'

export default function ApplicationFilters({ filters, onFilterChange }) {
  const [searchQuery, setSearchQuery] = useState(filters.search || '')

  const statuses = ['All', 'Applied', 'Shortlisted', 'Assignment', 'Interview', 'Selected', 'Rejected']
  const dateRanges = ['All Time', 'Last 7 Days', 'Last 30 Days', 'Last 3 Months', 'Last 6 Months']

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    onFilterChange({ ...filters, search: searchQuery })
  }

  const handleStatusChange = (status) => {
    onFilterChange({ ...filters, status })
  }

  const handleDateRangeChange = (dateRange) => {
    onFilterChange({ ...filters, dateRange })
  }

  const clearAllFilters = () => {
    setSearchQuery('')
    onFilterChange({
      search: '',
      status: 'All',
      dateRange: 'All Time'
    })
  }

  const activeFilterCount = 
    (filters.status !== 'All' ? 1 : 0) +
    (filters.dateRange !== 'All Time' ? 1 : 0)

  return (
    <div className="w-80 flex-shrink-0 space-y-6">
      {/* Search */}
      <div>
        <form onSubmit={handleSearchSubmit}>
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search applications..."
              className="w-full h-10 pl-10 pr-4 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-all"
            />
          </div>
        </form>
      </div>

      {/* Clear Filters */}
      {activeFilterCount > 0 && (
        <button
          onClick={clearAllFilters}
          className="flex items-center gap-2 text-sm text-indigo-600 dark:text-indigo-400 hover:text-indigo-700 dark:hover:text-indigo-300 transition-colors"
        >
          <X className="w-4 h-4" />
          Clear all filters ({activeFilterCount})
        </button>
      )}

      {/* Status Filter */}
      <div>
        <label className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white mb-3">
          <FileText className="w-4 h-4" />
          Application Status
        </label>
        <div className="space-y-2">
          {statuses.map(status => {
            const isChecked = filters.status === status
            return (
              <label key={status} className="flex items-center gap-3 cursor-pointer group">
                <div className="relative">
                  <input
                    type="radio"
                    name="status"
                    checked={isChecked}
                    onChange={() => handleStatusChange(status)}
                    className="sr-only peer"
                  />
                  <div className={`w-5 h-5 rounded-full border-2 transition-all flex items-center justify-center ${
                    isChecked
                      ? 'bg-indigo-600 border-indigo-600 dark:bg-indigo-500 dark:border-indigo-500'
                      : 'border-gray-300 dark:border-gray-600 group-hover:border-indigo-400 dark:group-hover:border-indigo-500'
                  }`}>
                    {isChecked && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                </div>
                <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                  {status}
                </span>
              </label>
            )
          })}
        </div>
      </div>

      {/* Date Range Filter */}
      <div>
        <label className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white mb-3">
          <Calendar className="w-4 h-4" />
          Date Applied
        </label>
        <div className="space-y-2">
          {dateRanges.map(range => {
            const isChecked = filters.dateRange === range
            return (
              <label key={range} className="flex items-center gap-3 cursor-pointer group">
                <div className="relative">
                  <input
                    type="radio"
                    name="dateRange"
                    checked={isChecked}
                    onChange={() => handleDateRangeChange(range)}
                    className="sr-only peer"
                  />
                  <div className={`w-5 h-5 rounded-full border-2 transition-all flex items-center justify-center ${
                    isChecked
                      ? 'bg-indigo-600 border-indigo-600 dark:bg-indigo-500 dark:border-indigo-500'
                      : 'border-gray-300 dark:border-gray-600 group-hover:border-indigo-400 dark:group-hover:border-indigo-500'
                  }`}>
                    {isChecked && (
                      <div className="w-2 h-2 bg-white rounded-full"></div>
                    )}
                  </div>
                </div>
                <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                  {range}
                </span>
              </label>
            )
          })}
        </div>
      </div>
    </div>
  )
}
