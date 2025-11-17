import { badgeStyles } from '../../../theme/design-system'

export default function Badge({ children, variant = 'default', size = 'md', className = '' }) {
  const sizeClasses = {
    sm: 'px-2 py-0.5 text-xs',
    md: 'px-2.5 py-1 text-sm',
    lg: 'px-3 py-1.5 text-base',
  }

  return (
    <span className={`inline-flex items-center font-medium rounded-full ${badgeStyles[variant]} ${sizeClasses[size]} ${className}`}>
      {children}
    </span>
  )
}
