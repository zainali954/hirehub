import { useState } from 'react'
import { Search, MapPin, Briefcase, DollarSign, Clock, X } from 'lucide-react'

export default function JobFilters({ filters, onFilterChange }) {
  const [searchQuery, setSearchQuery] = useState(filters.search || '')

  const jobTypes = ['Full-Time', 'Part-Time', 'Contract', 'Internship', 'Freelance']
  const experienceLevels = ['Entry Level', 'Mid Level', 'Senior Level', 'Lead', 'Executive']
  const salaryRanges = [
    { label: 'Any', value: '' },
    { label: '$0 - $50k', value: '0-50' },
    { label: '$50k - $100k', value: '50-100' },
    { label: '$100k - $150k', value: '100-150' },
    { label: '$150k - $200k', value: '150-200' },
    { label: '$200k+', value: '200+' }
  ]
  const workModes = ['Remote', 'Hybrid', 'On-site']

  const handleSearchSubmit = (e) => {
    e.preventDefault()
    onFilterChange({ ...filters, search: searchQuery })
  }

  const toggleFilter = (key, value) => {
    const current = filters[key] || []
    const updated = current.includes(value)
      ? current.filter(v => v !== value)
      : [...current, value]
    onFilterChange({ ...filters, [key]: updated })
  }

  const clearAllFilters = () => {
    setSearchQuery('')
    onFilterChange({
      search: '',
      jobTypes: [],
      experienceLevels: [],
      salaryRange: '',
      workModes: [],
      location: ''
    })
  }

  const activeFilterCount = 
    (filters.jobTypes?.length || 0) +
    (filters.experienceLevels?.length || 0) +
    (filters.workModes?.length || 0) +
    (filters.salaryRange ? 1 : 0) +
    (filters.location ? 1 : 0)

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
              placeholder="Search jobs..."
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

      {/* Location */}
      <div>
        <label className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white mb-3">
          <MapPin className="w-4 h-4" />
          Location
        </label>
        <input
          type="text"
          value={filters.location || ''}
          onChange={(e) => onFilterChange({ ...filters, location: e.target.value })}
          placeholder="City, state, or remote"
          className="w-full h-10 px-4 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-all"
        />
      </div>

      {/* Job Type */}
      <div>
        <label className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white mb-3">
          <Briefcase className="w-4 h-4" />
          Job Type
        </label>
        <div className="space-y-2">
          {jobTypes.map(type => {
            const isChecked = filters.jobTypes?.includes(type) || false
            return (
              <label key={type} className="flex items-center gap-3 cursor-pointer group">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleFilter('jobTypes', type)}
                    className="sr-only peer"
                  />
                  <div className={`w-5 h-5 rounded-md border-2 transition-all ${
                    isChecked
                      ? 'bg-indigo-600 border-indigo-600 dark:bg-indigo-500 dark:border-indigo-500'
                      : 'border-gray-300 dark:border-gray-600 group-hover:border-indigo-400 dark:group-hover:border-indigo-500'
                  }`}>
                    {isChecked && (
                      <svg className="w-full h-full text-white p-0.5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </div>
                <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                  {type}
                </span>
              </label>
            )
          })}
        </div>
      </div>

      {/* Experience Level */}
      <div>
        <label className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white mb-3">
          <Clock className="w-4 h-4" />
          Experience Level
        </label>
        <div className="space-y-2">
          {experienceLevels.map(level => {
            const isChecked = filters.experienceLevels?.includes(level) || false
            return (
              <label key={level} className="flex items-center gap-3 cursor-pointer group">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleFilter('experienceLevels', level)}
                    className="sr-only peer"
                  />
                  <div className={`w-5 h-5 rounded-md border-2 transition-all ${
                    isChecked
                      ? 'bg-indigo-600 border-indigo-600 dark:bg-indigo-500 dark:border-indigo-500'
                      : 'border-gray-300 dark:border-gray-600 group-hover:border-indigo-400 dark:group-hover:border-indigo-500'
                  }`}>
                    {isChecked && (
                      <svg className="w-full h-full text-white p-0.5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </div>
                <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                  {level}
                </span>
              </label>
            )
          })}
        </div>
      </div>

      {/* Salary Range */}
      <div>
        <label className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white mb-3">
          <DollarSign className="w-4 h-4" />
          Salary Range
        </label>
        <select
          value={filters.salaryRange || ''}
          onChange={(e) => onFilterChange({ ...filters, salaryRange: e.target.value })}
          className="w-full h-10 px-4 rounded-xl border border-gray-300 dark:border-gray-600 bg-white dark:bg-gray-800 text-gray-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-indigo-500 dark:focus:ring-indigo-400 transition-all"
        >
          {salaryRanges.map(range => (
            <option key={range.value} value={range.value}>
              {range.label}
            </option>
          ))}
        </select>
      </div>

      {/* Work Mode */}
      <div>
        <label className="flex items-center gap-2 text-sm font-semibold text-gray-900 dark:text-white mb-3">
          <MapPin className="w-4 h-4" />
          Work Mode
        </label>
        <div className="space-y-2">
          {workModes.map(mode => {
            const isChecked = filters.workModes?.includes(mode) || false
            return (
              <label key={mode} className="flex items-center gap-3 cursor-pointer group">
                <div className="relative">
                  <input
                    type="checkbox"
                    checked={isChecked}
                    onChange={() => toggleFilter('workModes', mode)}
                    className="sr-only peer"
                  />
                  <div className={`w-5 h-5 rounded-md border-2 transition-all ${
                    isChecked
                      ? 'bg-indigo-600 border-indigo-600 dark:bg-indigo-500 dark:border-indigo-500'
                      : 'border-gray-300 dark:border-gray-600 group-hover:border-indigo-400 dark:group-hover:border-indigo-500'
                  }`}>
                    {isChecked && (
                      <svg className="w-full h-full text-white p-0.5" viewBox="0 0 20 20" fill="currentColor">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    )}
                  </div>
                </div>
                <span className="text-sm text-gray-700 dark:text-gray-300 group-hover:text-gray-900 dark:group-hover:text-white transition-colors">
                  {mode}
                </span>
              </label>
            )
          })}
        </div>
      </div>
    </div>
  )
}
