import { avatarStyles } from '../../../theme/design-system'

export default function Avatar({ 
  name = '', 
  src = null, 
  size = 'md', 
  variant = 'primary',
  className = '' 
}) {
  const sizeClasses = {
    xs: 'w-8 h-8 text-xs',
    sm: 'w-10 h-10 text-sm',
    md: 'w-12 h-12 text-base',
    lg: 'w-16 h-16 text-xl',
    xl: 'w-20 h-20 text-2xl',
  }

  const initial = name ? name.charAt(0).toUpperCase() : '?'

  return (
    <div className={`${sizeClasses[size]} ${avatarStyles[variant]} rounded-xl flex items-center justify-center flex-shrink-0 ${className}`}>
      {src ? (
        <img src={src} alt={name} className="w-full h-full object-cover rounded-xl" />
      ) : (
        <span className="text-white font-semibold">{initial}</span>
      )}
    </div>
  )
}
