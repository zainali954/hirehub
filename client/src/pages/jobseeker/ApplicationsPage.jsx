import { useState, useMemo } from 'react'
import PageLayout from '../../components/jobseeker/shared/PageLayout'
import PageContainer from '../../components/jobseeker/shared/PageContainer'
import ApplicationCard from '../../components/jobseeker/applications/ApplicationCard'
import ApplicationFilters from '../../components/jobseeker/applications/ApplicationFilters'

const mockApplications = [
  { id: 1, job: 'Senior React Developer', company: 'TechCorp', logo: 'TC', status: 'Interview', progress: 75, appliedDate: '2 days ago' },
  { id: 2, job: 'Product Designer', company: 'DesignHub', logo: 'DH', status: 'Shortlisted', progress: 50, appliedDate: '1 week ago' },
  { id: 3, job: 'Backend Engineer', company: 'DataFlow', logo: 'DF', status: 'Applied', progress: 25, appliedDate: '2 weeks ago' },
  { id: 4, job: 'Full Stack Developer', company: 'StartupCo', logo: 'SC', status: 'Assignment', progress: 60, appliedDate: '5 days ago' },
  { id: 5, job: 'DevOps Engineer', company: 'CloudTech', logo: 'CT', status: 'Selected', progress: 100, appliedDate: '3 weeks ago' },
  { id: 6, job: 'Mobile Developer', company: 'AppWorks', logo: 'AW', status: 'Rejected', progress: 40, appliedDate: '1 month ago' },
  { id: 7, job: 'UI/UX Designer', company: 'CreativeHub', logo: 'CH', status: 'Interview', progress: 75, appliedDate: '4 days ago' },
  { id: 8, job: 'Data Scientist', company: 'DataCorp', logo: 'DC', status: 'Applied', progress: 25, appliedDate: '1 day ago' }
]

export default function ApplicationsPage() {
  const [filters, setFilters] = useState({
    search: '',
    status: 'All',
    dateRange: 'All Time'
  })

  // Filter applications based on filters
  const filteredApplications = useMemo(() => {
    return mockApplications.filter(app => {
      // Search filter
      if (filters.search) {
        const searchLower = filters.search.toLowerCase()
        const matchesSearch = 
          app.job.toLowerCase().includes(searchLower) ||
          app.company.toLowerCase().includes(searchLower)
        if (!matchesSearch) return false
      }

      // Status filter
      if (filters.status !== 'All' && app.status !== filters.status) {
        return false
      }

      return true
    })
  }, [filters])

  return (
    <PageLayout>
      <PageContainer maxWidth="7xl">
        <div className="flex gap-6">
          {/* Left Sidebar - Filters */}
          <ApplicationFilters filters={filters} onFilterChange={setFilters} />
          
          {/* Main Content - Applications List */}
          <div className="flex-1 min-w-0">
            <div className="mb-6">
              <h1 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                My Applications
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                {filteredApplications.length} application{filteredApplications.length !== 1 ? 's' : ''} found
              </p>
            </div>

            {filteredApplications.length > 0 ? (
              <div className="space-y-4">
                {filteredApplications.map(app => (
                  <ApplicationCard key={app.id} application={app} />
                ))}
              </div>
            ) : (
              <div className="text-center py-12">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-gray-100 dark:bg-gray-800 rounded-full mb-4">
                  <svg className="w-8 h-8 text-gray-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                  </svg>
                </div>
                <h3 className="text-lg font-medium text-gray-900 dark:text-white mb-2">
                  No applications found
                </h3>
                <p className="text-gray-600 dark:text-gray-400">
                  Try adjusting your filters to see more results
                </p>
              </div>
            )}
          </div>
        </div>
      </PageContainer>
    </PageLayout>
  )
}
