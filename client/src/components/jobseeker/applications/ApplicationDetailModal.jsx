import { FileText, MessageSquare, Calendar, CheckCircle2, Clock } from 'lucide-react'
import Modal from '../shared/Modal'
import Avatar from '../shared/Avatar'
import Badge from '../shared/Badge'
import Button from '../shared/Button'

const statusVariants = {
  Applied: 'info',
  Shortlisted: 'warning',
  Assignment: 'primary',
  Interview: 'success',
  Selected: 'success',
  Rejected: 'error'
}

export default function ApplicationDetailModal({ application, onClose }) {
  const stages = [
    { name: 'Applied', completed: true },
    { name: 'Shortlisted', completed: true },
    { name: 'Assignment', completed: true },
    { name: 'Interview', completed: false },
    { name: 'Selected', completed: false }
  ]

  return (
    <Modal 
      isOpen={true} 
      onClose={onClose} 
      title="Application Details"
      size="lg"
    >
      <div className="space-y-6">
        {/* Job Info */}
        <div className="flex items-start justify-between">
          <div className="flex items-center gap-4">
            <Avatar name={application.logo} size="xl" />
            <div>
              <h3 className="font-semibold text-xl text-gray-900 dark:text-white mb-1">
                {application.job}
              </h3>
              <p className="text-gray-600 dark:text-gray-400 mb-2">{application.company}</p>
              <div className="flex items-center gap-2 text-sm text-gray-500 dark:text-gray-500">
                <Clock className="w-4 h-4" />
                <span>Applied {application.appliedDate}</span>
              </div>
            </div>
          </div>
          <Badge variant={statusVariants[application.status]} size="lg">
            {application.status}
          </Badge>
        </div>

        {/* Progress Bar */}
        <div>
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
            <span className="font-medium">Application Progress</span>
            <span className="font-semibold">{application.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2.5">
            <div 
              className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-2.5 rounded-full transition-all"
              style={{ width: `${application.progress}%` }}
            ></div>
          </div>
        </div>

        {/* Status Timeline */}
        <div>
          <h4 className="font-semibold text-gray-900 dark:text-white mb-4">Application Timeline</h4>
          <div className="space-y-3">
            {stages.map((stage, idx) => (
              <div key={stage.name} className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 transition-all ${
                  stage.completed 
                    ? 'bg-indigo-600 dark:bg-indigo-500 text-white' 
                    : 'bg-gray-200 dark:bg-gray-700 text-gray-500 dark:text-gray-400'
                }`}>
                  {stage.completed ? (
                    <CheckCircle2 className="w-4 h-4" />
                  ) : (
                    <span className="text-sm font-medium">{idx + 1}</span>
                  )}
                </div>
                <span className={`text-sm transition-all ${
                  stage.completed 
                    ? 'text-gray-900 dark:text-white font-medium' 
                    : 'text-gray-500 dark:text-gray-400'
                }`}>
                  {stage.name}
                </span>
              </div>
            ))}
          </div>
        </div>

        {/* Uploaded Documents */}
        <div>
          <h4 className="font-semibold text-gray-900 dark:text-white mb-3">Uploaded Documents</h4>
          <div className="bg-gray-50 dark:bg-gray-700/50 rounded-xl p-4 border border-gray-200 dark:border-gray-600">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-lg">
                <FileText className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
              </div>
              <div className="flex-1 min-w-0">
                <p className="font-medium text-gray-900 dark:text-white truncate">Resume.pdf</p>
                <p className="text-sm text-gray-600 dark:text-gray-400">Uploaded 2 days ago</p>
              </div>
              <Button variant="ghost" size="sm">
                View
              </Button>
            </div>
          </div>
        </div>

        {/* Feedback */}
        <div>
          <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
            <MessageSquare className="w-5 h-5 text-indigo-600 dark:text-indigo-400" />
            Recruiter Feedback
          </h4>
          <div className="bg-indigo-50 dark:bg-indigo-900/20 rounded-xl p-4 border border-indigo-200 dark:border-indigo-800">
            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
              "Great profile! We'd like to schedule an interview. Please check your email for details."
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex gap-3 pt-2">
          <Button 
            variant="primary" 
            size="lg"
            className="flex-1 flex items-center justify-center gap-2"
          >
            <Calendar className="w-5 h-5" />
            Schedule Interview
          </Button>
          <Button 
            variant="outline" 
            size="lg"
            onClick={onClose}
          >
            Close
          </Button>
        </div>
      </div>
    </Modal>
  )
}
