import { useState } from 'react'
import { X, MapPin, Briefcase, DollarSign, Building, User, Clock, TrendingUp, ExternalLink, Share2, Bookmark } from 'lucide-react'
import { useDispatch } from 'react-redux'
import { openModal } from '../../../slices/uiSlice'
import Avatar from '../shared/Avatar'
import Badge from '../shared/Badge'
import Button from '../shared/Button'
import ApplicationLoader from '../shared/ApplicationLoader'

export default function JobDetailDrawer({ job, onClose }) {
  const dispatch = useDispatch()
  const [isApplying, setIsApplying] = useState(false)
  const [isSaved, setIsSaved] = useState(false)

  if (!job) return null

  const handleApply = () => {
    setIsApplying(true)
  }

  const handleApplicationComplete = () => {
    setIsApplying(false)
    onClose()
  }

  return (
    <>
      {isApplying && <ApplicationLoader onComplete={handleApplicationComplete} />}
      
      <div className="fixed inset-0 z-50 overflow-hidden">
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" onClick={onClose}></div>
        
        <div className="absolute right-0 top-0 h-full w-full max-w-3xl bg-white dark:bg-gray-800 shadow-2xl overflow-y-auto animate-slide-in-right">
          {/* Header */}
          <div className="sticky top-0 bg-white dark:bg-gray-800 border-b border-gray-200 dark:border-gray-700 z-10">
            <div className="p-6">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">{job.title}</h2>
                  <p className="text-lg text-gray-600 dark:text-gray-400">{job.company}</p>
                </div>
                <button onClick={onClose} className="p-2 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-lg transition">
                  <X className="w-6 h-6" />
                </button>
              </div>

              {/* Quick Info */}
              <div className="flex flex-wrap gap-4 text-sm text-gray-600 dark:text-gray-400 mb-4">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-4 h-4" />
                  {job.location}
                </span>
                <span className="flex items-center gap-1.5">
                  <Briefcase className="w-4 h-4" />
                  {job.type}
                </span>
                <span className="flex items-center gap-1.5 text-green-600 dark:text-green-400 font-semibold">
                  <TrendingUp className="w-4 h-4" />
                  {job.salary}
                </span>
                <span className="flex items-center gap-1.5">
                  <Clock className="w-4 h-4" />
                  Posted {job.postedTime || '2d ago'}
                </span>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3">
                <Button
                  variant="primary"
                  size="lg"
                  className="flex-1"
                  onClick={handleApply}
                >
                  Apply Now
                </Button>
                <button
                  onClick={() => setIsSaved(!isSaved)}
                  className={`h-10 w-10 rounded-xl border transition-all flex items-center justify-center ${
                    isSaved 
                      ? 'border-indigo-600 bg-indigo-50 dark:bg-indigo-900/20 text-indigo-600 dark:text-indigo-400' 
                      : 'border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400'
                  }`}
                >
                  <Bookmark className={`w-5 h-5 ${isSaved ? 'fill-current' : ''}`} />
                </button>
                <button className="h-10 w-10 rounded-xl border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-all flex items-center justify-center">
                  <Share2 className="w-5 h-5" />
                </button>
                <button className="h-10 w-10 rounded-xl border border-gray-300 dark:border-gray-600 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-600 dark:text-gray-400 transition-all flex items-center justify-center">
                  <ExternalLink className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          {/* Content */}
          <div className="p-6 space-y-8">
            {/* Company Info Card */}
            <div className="bg-gray-50 dark:bg-gray-900 rounded-xl p-5 border border-gray-200 dark:border-gray-700">
              <div className="flex items-center gap-4">
                <Avatar name={job.logo} size="lg" />
                <div className="flex-1">
                  <h3 className="font-semibold text-lg text-gray-900 dark:text-white">{job.company}</h3>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Technology Company • 500-1000 employees</p>
                </div>
              </div>
            </div>

            {/* Skills Required */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 dark:text-white mb-3">Required Skills</h3>
              <div className="flex flex-wrap gap-2">
                {job.tags.map(tag => (
                  <Badge key={tag} variant="primary" size="md">
                    {tag}
                  </Badge>
                ))}
              </div>
            </div>

          {/* Job Description */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Job Description</h4>
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              We are looking for an experienced professional to join our team. This role offers exciting opportunities to work on cutting-edge projects with a talented team.
            </p>
          </div>

          {/* Requirements */}
          <div>
            <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Requirements</h4>
            <ul className="space-y-2 text-gray-700 dark:text-gray-300">
              <li className="flex items-start"><span className="text-indigo-500 dark:text-indigo-400 mr-2">•</span>5+ years of experience</li>
              <li className="flex items-start"><span className="text-indigo-500 dark:text-indigo-400 mr-2">•</span>Strong technical skills</li>
              <li className="flex items-start"><span className="text-indigo-500 dark:text-indigo-400 mr-2">•</span>Excellent communication</li>
            </ul>
          </div>

            {/* Recruiter Info */}
            <div className="bg-gray-50 dark:bg-gray-700 rounded-xl p-4">
              <div className="flex items-center space-x-3">
                <Avatar name="Sarah Johnson" size="sm" />
                <div>
                  <p className="font-medium text-gray-900 dark:text-white">Sarah Johnson</p>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Senior Recruiter</p>
                </div>
              </div>
            </div>

            {/* Apply Button */}
            <Button
              variant="primary"
              size="lg"
              className="w-full"
              onClick={handleApply}
            >
              Apply Now
            </Button>
          </div>
        </div>
      </div>
    </>
  )
}
