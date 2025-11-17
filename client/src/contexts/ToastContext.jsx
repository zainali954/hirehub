import { createContext, useContext, useState, useCallback } from 'react'

const ToastContext = createContext()

/**
 * Toast Manager Provider
 * Wraps the app to provide toast notification functionality
 */
export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([])

  const addToast = useCallback(
    (
      { type = 'info', title, message, action, autoClose = true, duration = 5000 },
      position = 'bottom-right'
    ) => {
      const id = Date.now()

      const toast = {
        id,
        type,
        title,
        message,
        action,
        autoClose,
        duration,
        position,
      }

      setToasts((prev) => [...prev, toast])

      return id
    },
    []
  )

  const removeToast = useCallback((id) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== id))
  }, [])

  const success = useCallback(
    (title, message, options = {}) =>
      addToast(
        { type: 'success', title, message, ...options },
        options.position
      ),
    [addToast]
  )

  const error = useCallback(
    (title, message, options = {}) =>
      addToast(
        { type: 'error', title, message, ...options },
        options.position
      ),
    [addToast]
  )

  const warning = useCallback(
    (title, message, options = {}) =>
      addToast(
        { type: 'warning', title, message, ...options },
        options.position
      ),
    [addToast]
  )

  const info = useCallback(
    (title, message, options = {}) =>
      addToast(
        { type: 'info', title, message, ...options },
        options.position
      ),
    [addToast]
  )

  return (
    <ToastContext.Provider
      value={{
        addToast,
        removeToast,
        toasts,
        success,
        error,
        warning,
        info,
      }}
    >
      {children}
    </ToastContext.Provider>
  )
}

/**
 * Hook to use toast notifications
 * Usage: const { success, error, warning, info } = useToast()
 */
export function useToast() {
  const context = useContext(ToastContext)

  if (!context) {
    throw new Error('useToast must be used within ToastProvider')
  }

  return context
}
