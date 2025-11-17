import ProgrammaticToast from './ProgrammaticToast'
import { useToast } from '../../contexts/ToastContext'

/**
 * Toast Container Component
 * Renders all active toasts
 * Place this in your App.jsx
 */
export default function ToastContainer() {
  const { toasts, removeToast } = useToast()

  // Group toasts by position
  const groupedToasts = toasts.reduce((acc, toast) => {
    const pos = toast.position || 'bottom-right'
    if (!acc[pos]) {
      acc[pos] = []
    }
    acc[pos].push(toast)
    return acc
  }, {})

  // Position class mapping
  const positionClasses = {
    'top-left': 'top-4 left-4 flex-col',
    'top-center': 'top-4 left-1/2 -translate-x-1/2 flex-col',
    'top-right': 'top-4 right-4 flex-col',
    'bottom-left': 'bottom-4 left-4 flex-col-reverse',
    'bottom-center': 'bottom-4 left-1/2 -translate-x-1/2 flex-col-reverse',
    'bottom-right': 'bottom-4 right-4 flex-col-reverse',
  }

  return (
    <>
      {Object.entries(groupedToasts).map(([position, positionToasts]) => (
        <div 
          key={position} 
          className={`fixed pointer-events-none z-50 flex ${positionClasses[position] || positionClasses['bottom-right']}`}
        >
          <div className="flex flex-col gap-3 p-4">
            {positionToasts.map((toast) => (
              <div key={toast.id} className="pointer-events-auto">
                <ProgrammaticToast
                  {...toast}
                  onDismiss={() => removeToast(toast.id)}
                />
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  )
}
