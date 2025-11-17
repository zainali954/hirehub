import TopNavBar from '../TopNavBar'
import FloatingActions from '../FloatingActions'

/**
 * PageLayout - Complete page layout with navigation and floating actions
 * Use this for consistent page structure
 */

export default function PageLayout({ 
  children, 
  showFloatingActions = true,
  className = '' 
}) {
  return (
    <div className={`min-h-screen bg-gray-50 dark:bg-gray-900 ${className}`}>
      <TopNavBar />
      {children}
      {showFloatingActions && <FloatingActions />}
    </div>
  )
}
