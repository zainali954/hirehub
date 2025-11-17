/**
 * PageContainer - Consistent layout wrapper for all job seeker pages
 * Ensures uniform width and spacing across the application
 */

export default function PageContainer({ 
  children, 
  maxWidth = '7xl', // Options: '4xl', '5xl', '6xl', '7xl'
  className = '' 
}) {
  const widthClasses = {
    '4xl': 'max-w-4xl',
    '5xl': 'max-w-5xl',
    '6xl': 'max-w-6xl',
    '7xl': 'max-w-7xl',
  }

  return (
    <div className={`${widthClasses[maxWidth]} mx-auto px-4 sm:px-6 lg:px-8 py-8 ${className}`}>
      {children}
    </div>
  )
}
