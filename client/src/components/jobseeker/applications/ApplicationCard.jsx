import { Calendar, Eye } from 'lucide-react'
import { useState } from 'react'
import ApplicationDetailModal from './ApplicationDetailModal'
import Card from '../shared/Card'
import Avatar from '../shared/Avatar'
import Badge from '../shared/Badge'

const statusVariants = {
  Applied: 'info',
  Shortlisted: 'warning',
  Assignment: 'primary',
  Interview: 'success',
  Selected: 'success',
  Rejected: 'error'
}

export default function ApplicationCard({ application }) {
  const [showModal, setShowModal] = useState(false)

  return (
    <>
      <Card className="p-6">
        <div className="flex items-start justify-between mb-4">
          <div className="flex items-center space-x-4">
            <Avatar name={application.logo} size="lg" />
            <div>
              <h3 className="font-semibold text-lg text-gray-900 dark:text-white">{application.job}</h3>
              <p className="text-gray-600 dark:text-gray-400">{application.company}</p>
              <div className="flex items-center text-sm text-gray-500 dark:text-gray-500 mt-1">
                <Calendar className="w-4 h-4 mr-1" />
                Applied {application.appliedDate}
              </div>
            </div>
          </div>
          <Badge variant={statusVariants[application.status]} size="md">
            {application.status}
          </Badge>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div className="flex justify-between text-sm text-gray-600 dark:text-gray-400 mb-2">
            <span>Application Progress</span>
            <span>{application.progress}%</span>
          </div>
          <div className="w-full bg-gray-200 dark:bg-gray-700 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-indigo-500 to-indigo-600 h-2 rounded-full transition-all"
              style={{ width: `${application.progress}%` }}
            ></div>
          </div>
        </div>

        <button
          onClick={() => setShowModal(true)}
          className="flex items-center space-x-2 text-indigo-600 dark:text-indigo-400 hover:underline font-medium"
        >
          <Eye className="w-4 h-4" />
          <span>View Details</span>
        </button>
      </Card>

      {showModal && <ApplicationDetailModal application={application} onClose={() => setShowModal(false)} />}
    </>
  )
}
