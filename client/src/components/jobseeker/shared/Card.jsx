import { cardStyles } from '../../../theme/design-system'

export default function Card({ children, className = '', hover = true, ...props }) {
  return (
    <div
      className={`${cardStyles} ${hover ? 'hover:shadow-lg' : ''} ${className}`}
      {...props}
    >
      {children}
    </div>
  )
}
