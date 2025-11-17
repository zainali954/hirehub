import { MapPin, Briefcase, Heart, Clock, TrendingUp } from 'lucide-react'
import { useState } from 'react'
import Card from '../shared/Card'
import Avatar from '../shared/Avatar'
import Badge from '../shared/Badge'

export default function JobCard({ job, onClick }) {
  const [isSaved, setIsSaved] = useState(false)

  return (
    <Card 
      onClick={onClick}
      className="p-5 cursor-pointer group hover:border-indigo-500 dark:hover:border-indigo-400 transition-all"
    >
      {/* Header */}
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-start gap-3 flex-1">
          <Avatar name={job.logo} size="md" />
          <div className="flex-1 min-w-0">
            <h3 className="font-semibold text-base text-gray-900 dark:text-white group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition truncate">
              {job.title}
            </h3>
            <p className="text-sm text-gray-600 dark:text-gray-400 truncate">{job.company}</p>
          </div>
        </div>
        <button
          onClick={(e) => {
            e.stopPropagation()
            setIsSaved(!isSaved)
          }}
          className={`p-2 rounded-lg transition flex-shrink-0 ${isSaved ? 'text-red-500 bg-red-50 dark:bg-red-900/20' : 'text-gray-400 hover:text-red-500 hover:bg-gray-100 dark:hover:bg-gray-700'}`}
        >
          <Heart className={`w-4 h-4 ${isSaved ? 'fill-current' : ''}`} />
        </button>
      </div>

      {/* Info Grid */}
      <div className="grid grid-cols-2 gap-2 mb-4">
        <div className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400">
          <MapPin className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="truncate">{job.location}</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-gray-600 dark:text-gray-400">
          <Briefcase className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="truncate">{job.type}</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs font-semibold text-green-600 dark:text-green-400">
          <TrendingUp className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="truncate">{job.salary}</span>
        </div>
        <div className="flex items-center gap-1.5 text-xs text-gray-500 dark:text-gray-500">
          <Clock className="w-3.5 h-3.5 flex-shrink-0" />
          <span className="truncate">{job.postedTime || '2d ago'}</span>
        </div>
      </div>

      {/* Tags */}
      <div className="flex flex-wrap gap-1.5">
        {job.tags.slice(0, 3).map(tag => (
          <Badge key={tag} variant="primary" size="sm">
            {tag}
          </Badge>
        ))}
        {job.tags.length > 3 && (
          <span className="text-xs text-gray-500 dark:text-gray-400 px-2 py-1">
            +{job.tags.length - 3}
          </span>
        )}
      </div>
    </Card>
  )
}
