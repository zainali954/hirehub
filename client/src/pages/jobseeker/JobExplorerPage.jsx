import { useState } from 'react'
import { LayoutGrid, List } from 'lucide-react'
import PageLayout from '../../components/jobseeker/shared/PageLayout'
import PageContainer from '../../components/jobseeker/shared/PageContainer'
import JobFilters from '../../components/jobseeker/jobs/JobFilters'
import JobCard from '../../components/jobseeker/jobs/JobCard'
import JobListItem from '../../components/jobseeker/jobs/JobListItem'
import JobDetailDrawer from '../../components/jobseeker/jobs/JobDetailDrawer'

const mockJobs = [
  { id: 1, title: 'Senior React Developer', company: 'TechCorp', logo: 'TC', location: 'Remote', type: 'Full-Time', salary: '$120k-$150k', tags: ['React', 'TypeScript', 'Node.js', 'AWS'], postedTime: '2d ago' },
  { id: 2, title: 'Product Designer', company: 'DesignHub', logo: 'DH', location: 'New York, NY', type: 'Full-Time', salary: '$100k-$130k', tags: ['UI/UX', 'Figma', 'Design Systems'], postedTime: '1d ago' },
  { id: 3, title: 'Backend Engineer', company: 'DataFlow', logo: 'DF', location: 'San Francisco, CA', type: 'Contract', salary: '$140k-$170k', tags: ['Node.js', 'AWS', 'PostgreSQL', 'Docker'], postedTime: '3d ago' },
  { id: 4, title: 'Full Stack Developer', company: 'StartupCo', logo: 'SC', location: 'Remote', type: 'Full-Time', salary: '$110k-$140k', tags: ['React', 'Python', 'Django'], postedTime: '1d ago' },
  { id: 5, title: 'DevOps Engineer', company: 'CloudTech', logo: 'CT', location: 'Austin, TX', type: 'Full-Time', salary: '$130k-$160k', tags: ['Kubernetes', 'AWS', 'Terraform'], postedTime: '4d ago' },
  { id: 6, title: 'Mobile Developer', company: 'AppWorks', logo: 'AW', location: 'Remote', type: 'Full-Time', salary: '$115k-$145k', tags: ['React Native', 'iOS', 'Android'], postedTime: '2d ago' }
]

export default function JobExplorerPage() {
  const [selectedJob, setSelectedJob] = useState(null)
  const [jobs] = useState(mockJobs)
  const [viewMode, setViewMode] = useState('grid') // 'grid' or 'list'
  const [filters, setFilters] = useState({
    search: '',
    jobTypes: [],
    experienceLevels: [],
    salaryRange: '',
    workModes: [],
    location: ''
  })

  return (
    <PageLayout>
      <PageContainer maxWidth="7xl">
        <div className="flex gap-6">
          {/* Left Sidebar - Filters */}
          <JobFilters filters={filters} onFilterChange={setFilters} />
          
          {/* Main Content - Job Grid/List */}
          <div className="flex-1 min-w-0">
            <div className="mb-6 flex items-center justify-between">
              <div>
                <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Explore Jobs
                </h1>
                <p className="text-gray-600 dark:text-gray-400">
                  {jobs.length} jobs found
                </p>
              </div>

              {/* View Toggle */}
              <div className="flex items-center gap-1 bg-gray-100 dark:bg-gray-800 rounded-lg p-1">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 rounded-md transition-all ${
                    viewMode === 'grid'
                      ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                  }`}
                  title="Grid View"
                >
                  <LayoutGrid className="w-5 h-5" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 rounded-md transition-all ${
                    viewMode === 'list'
                      ? 'bg-white dark:bg-gray-700 text-indigo-600 dark:text-indigo-400 shadow-sm'
                      : 'text-gray-600 dark:text-gray-400 hover:text-gray-900 dark:hover:text-gray-200'
                  }`}
                  title="List View"
                >
                  <List className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Grid View */}
            {viewMode === 'grid' && (
              <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-4">
                {jobs.map(job => (
                  <JobCard key={job.id} job={job} onClick={() => setSelectedJob(job)} />
                ))}
              </div>
            )}

            {/* List View */}
            {viewMode === 'list' && (
              <div className="space-y-4">
                {jobs.map(job => (
                  <JobListItem key={job.id} job={job} onClick={() => setSelectedJob(job)} />
                ))}
              </div>
            )}
          </div>
        </div>
      </PageContainer>

      <JobDetailDrawer job={selectedJob} onClose={() => setSelectedJob(null)} />
    </PageLayout>
  )
}
