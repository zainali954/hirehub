import { MapPin, Briefcase, Award, Building, DollarSign } from 'lucide-react'

export default function FilterBar() {
  return (
    <div className="sticky top-16 z-40 bg-white dark:bg-gray-800 rounded-xl shadow-sm border border-gray-200 dark:border-gray-700 p-4">
      <div className="flex items-center space-x-3 overflow-x-auto pb-2">
        <FilterButton icon={MapPin} label="Location" />
        <FilterButton icon={Briefcase} label="Job Type" />
        <FilterButton icon={Award} label="Experience" />
        <FilterButton icon={Building} label="Company" />
        <FilterButton icon={DollarSign} label="Salary Range" />
      </div>
    </div>
  )
}

function FilterButton({ icon: Icon, label }) {
  return (
    <button className="flex items-center space-x-2 px-4 py-2 bg-gray-100 dark:bg-gray-700 rounded-lg hover:bg-gray-200 dark:hover:bg-gray-600 transition whitespace-nowrap">
      <Icon className="w-4 h-4 text-gray-600 dark:text-gray-400" />
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
    </button>
  )
}
