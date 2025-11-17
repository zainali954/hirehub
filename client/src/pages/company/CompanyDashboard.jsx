import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Plus, Clock, MoreVertical, Calendar, Filter, ChevronDown } from 'lucide-react'
import CompanyLayout from '../../components/company/CompanyLayout'
import Button from '../../components/jobseeker/shared/Button'

export default function CompanyDashboard() {
  const navigate = useNavigate()
  const [selectedDepartment, setSelectedDepartment] = useState('Design')
  
  // Mock company data
  const company = {
    name: 'TechCorp Inc.',
    logo: null,
    isApproved: true,
    isOnboarded: true,
  }

  // Hiring pipeline data
  const hiringPipeline = [
    {
      title: 'Design Head',
      department: 'Design',
      location: 'TOTAL APPLICANTS: 98',
      stages: { newApplied: 10, screening: 8, interview: 3, test: 0, hired: 0 }
    },
    {
      title: 'Art Lead',
      department: 'Design',
      location: 'TOTAL APPLICANTS: 98',
      stages: { newApplied: 18, screening: 10, interview: 0, test: 0, hired: 0 }
    },
    {
      title: 'Product Designer',
      department: 'Design',
      location: 'TOTAL APPLICANTS: 98',
      stages: { newApplied: 68, screening: 50, interview: 30, test: 0, hired: 0 }
    },
    {
      title: 'Junior UI Designer',
      department: 'Design',
      location: 'TOTAL APPLICANTS: 98',
      stages: { newApplied: 10, screening: 30, interview: 6, test: 0, hired: 0 }
    },
    {
      title: '3D Artist',
      department: 'Design',
      location: 'TOTAL APPLICANTS: 98',
      stages: { newApplied: 30, screening: 0, interview: 0, test: 0, hired: 0 }
    },
    {
      title: 'UX Researcher',
      department: 'Design',
      location: 'TOTAL APPLICANTS: 98',
      stages: { newApplied: 20, screening: 53, interview: 60, test: 0, hired: 0 }
    }
  ]

  // Tasks data
  const tasks = [
    { time: '09:00 - 10:00 AM', title: 'Interview with candidates from product designer application' },
    { time: '10:30 - 12:00 AM', title: 'UI Design candidate screening' },
    { time: '13:30 - 14:00 PM', title: 'Submit freelance recruitment result' },
    { time: '14:00 - 16:00 PM', title: 'Make new career vacancy' },
    { time: '16:30 - 18:00 PM', title: 'Conduct test for UX Researcher candidates' }
  ]

  // Employee teams
  const teams = [
    { name: 'Design Team', total: 28, avatars: ['👤', '👤', '👤', '👤'] },
    { name: 'Development Team', total: 15, avatars: ['👤', '👤', '👤', '+13'] },
    { name: 'Finance Team', total: 10, avatars: ['👤', '👤', '👤', '👤'] },
    { name: 'Sales Team', total: 12, avatars: ['👤', '👤', '👤', '+7'] }
  ]

  // Jobs summary stats
  const jobsStats = {
    total: 133,
    applied: 80,
    onHold: 20,
    internal: 18,
    closed: 15
  }

  const getStageColor = (stage) => {
    switch (stage) {
      case 'newApplied': return 'bg-pink-100 dark:bg-pink-900/30 text-pink-700 dark:text-pink-300'
      case 'screening': return 'bg-amber-100 dark:bg-amber-900/30 text-amber-700 dark:text-amber-300'
      case 'interview': return 'bg-purple-100 dark:bg-purple-900/30 text-purple-700 dark:text-purple-300'
      case 'test': return 'bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300'
      case 'hired': return 'bg-yellow-100 dark:bg-yellow-900/30 text-yellow-700 dark:text-yellow-300'
      default: return 'bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300'
    }
  }

  return (
    <CompanyLayout company={company}>
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-1">
              Dashboard
            </h1>
            <p className="text-sm text-gray-600 dark:text-gray-400">
              Today is Monday, 8th November 2025
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
              <Calendar className="w-4 h-4" />
              Feb 18 - Nov 18
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
              Monthly
              <ChevronDown className="w-4 h-4" />
            </button>
            <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
              <Filter className="w-4 h-4" />
              Filter
            </button>
            <button className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-700 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-gray-700">
              Export
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column - Hiring Pipeline */}
          <div className="lg:col-span-2 space-y-6">
            {/* Hiring Section */}
            <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Hiring</h2>
                <div className="flex items-center gap-3">
                  <select 
                    value={selectedDepartment}
                    onChange={(e) => setSelectedDepartment(e.target.value)}
                    className="px-3 py-1.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-700 dark:text-gray-300"
                  >
                    <option>Design</option>
                    <option>Engineering</option>
                    <option>Marketing</option>
                  </select>
                  <button 
                    onClick={() => navigate('/company/applicants')}
                    className="px-3 py-1.5 text-sm text-indigo-600 dark:text-indigo-400 hover:bg-indigo-50 dark:hover:bg-indigo-900/20 rounded-lg"
                  >
                    VIEW ALL →
                  </button>
                </div>
              </div>

              {/* Pipeline Table */}
              <div className="space-y-3">
                {/* Header */}
                <div className="grid grid-cols-7 gap-2 text-xs font-medium text-gray-600 dark:text-gray-400 pb-2 border-b border-gray-200 dark:border-gray-700">
                  <div className="col-span-2">Jobs</div>
                  <div className="text-center">New Applied</div>
                  <div className="text-center">Screening</div>
                  <div className="text-center">Interview</div>
                  <div className="text-center">Test</div>
                  <div className="text-center">Hired</div>
                </div>

                {/* Rows */}
                {hiringPipeline.map((job, idx) => (
                  <div key={idx} className="grid grid-cols-7 gap-2 items-center py-2 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                    <div className="col-span-2">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{job.title}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">{job.location}</p>
                    </div>
                    <div className="text-center">
                      {job.stages.newApplied > 0 && (
                        <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${getStageColor('newApplied')}`}>
                          {job.stages.newApplied} Candidates
                        </span>
                      )}
                    </div>
                    <div className="text-center">
                      {job.stages.screening > 0 && (
                        <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${getStageColor('screening')}`}>
                          {job.stages.screening} Candidates
                        </span>
                      )}
                    </div>
                    <div className="text-center">
                      {job.stages.interview > 0 && (
                        <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${getStageColor('interview')}`}>
                          {job.stages.interview} Candidates
                        </span>
                      )}
                    </div>
                    <div className="text-center">
                      {job.stages.test > 0 && (
                        <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${getStageColor('test')}`}>
                          {job.stages.test} Candidates
                        </span>
                      )}
                    </div>
                    <div className="text-center">
                      {job.stages.hired > 0 && (
                        <span className={`inline-block px-2 py-1 rounded text-xs font-medium ${getStageColor('hired')}`}>
                          {job.stages.hired} Candidates
                        </span>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* My Task Section */}
            <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">My Task</h2>
                <div className="flex items-center gap-3">
                  <select className="px-3 py-1.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-700 dark:text-gray-300">
                    <option>Today</option>
                    <option>This Week</option>
                    <option>This Month</option>
                  </select>
                  <button className="flex items-center gap-2 px-3 py-1.5 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-lg text-sm text-gray-700 dark:text-gray-300">
                    <Calendar className="w-4 h-4" />
                    Feb 18 - Nov 18
                  </button>
                  <button className="px-3 py-1.5 bg-indigo-600 dark:bg-indigo-500 text-white rounded-lg text-sm hover:bg-indigo-700 dark:hover:bg-indigo-600">
                    + ADD TASK
                  </button>
                </div>
              </div>

              <div className="space-y-3">
                {tasks.map((task, idx) => (
                  <div key={idx} className="flex items-center gap-4 p-3 hover:bg-gray-50 dark:hover:bg-gray-800 rounded-lg transition-colors">
                    <Clock className="w-5 h-5 text-gray-400 flex-shrink-0" />
                    <div className="flex-1">
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{task.time}</p>
                      <p className="text-sm text-gray-600 dark:text-gray-400">{task.title}</p>
                    </div>
                    <button className="w-6 h-6 border-2 border-gray-300 dark:border-gray-600 rounded-full hover:border-indigo-600 dark:hover:border-indigo-400"></button>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Column - Jobs Summary & Employee */}
          <div className="space-y-6">
            {/* Jobs Summary */}
            <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Jobs Summary</h2>
                <button>
                  <MoreVertical className="w-5 h-5 text-gray-400" />
                </button>
              </div>

              {/* Donut Chart */}
              <div className="relative w-48 h-48 mx-auto mb-6">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#fbbf24" strokeWidth="12" strokeDasharray="75 251" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#a78bfa" strokeWidth="12" strokeDasharray="60 251" strokeDashoffset="-75" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#34d399" strokeWidth="12" strokeDasharray="45 251" strokeDashoffset="-135" />
                  <circle cx="50" cy="50" r="40" fill="none" stroke="#f87171" strokeWidth="12" strokeDasharray="30 251" strokeDashoffset="-180" />
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <p className="text-3xl font-bold text-gray-900 dark:text-white">{jobsStats.total}</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">TOTAL JOBS</p>
                </div>
              </div>

              {/* Stats */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                    <span className="text-sm text-gray-700 dark:text-gray-300">{jobsStats.applied} APPLIED</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">{jobsStats.applied}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-purple-400 rounded-full"></div>
                    <span className="text-sm text-gray-700 dark:text-gray-300">{jobsStats.onHold} ON HOLD</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">{jobsStats.onHold}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                    <span className="text-sm text-gray-700 dark:text-gray-300">{jobsStats.internal} INTERNAL</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">{jobsStats.internal}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="w-3 h-3 bg-red-400 rounded-full"></div>
                    <span className="text-sm text-gray-700 dark:text-gray-300">{jobsStats.closed} CLOSED</span>
                  </div>
                  <span className="text-sm font-semibold text-gray-900 dark:text-white">{jobsStats.closed}</span>
                </div>
              </div>
            </div>

            {/* Employee Section */}
            <div className="bg-white dark:bg-gray-900 rounded-xl border border-gray-200 dark:border-gray-800 p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-gray-900 dark:text-white">Employee</h2>
                <button className="text-sm text-indigo-600 dark:text-indigo-400 hover:underline">
                  VIEW ALL →
                </button>
              </div>

              <div className="space-y-4">
                {teams.map((team, idx) => (
                  <div key={idx} className="flex items-center justify-between">
                    <div>
                      <p className="text-sm font-medium text-gray-900 dark:text-white">{team.name}</p>
                      <p className="text-xs text-gray-500 dark:text-gray-400">TOTAL MEMBER: {team.total}</p>
                    </div>
                    <div className="flex -space-x-2">
                      {team.avatars.map((avatar, i) => (
                        <div key={i} className="w-8 h-8 bg-gradient-to-br from-indigo-500 to-indigo-700 rounded-full border-2 border-white dark:border-gray-900 flex items-center justify-center text-xs text-white">
                          {avatar}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </CompanyLayout>
  )
}
