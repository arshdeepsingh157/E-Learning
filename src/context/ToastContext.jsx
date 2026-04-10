import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const ToastContext = createContext(null)

export const ToastProvider = ({ children }) => {
  const [toasts, setToasts] = useState([])

  const removeToast = useCallback((toastId) => {
    setToasts((prev) => prev.filter((toast) => toast.id !== toastId))
  }, [])

  const showToast = useCallback(
    (message, type = 'info') => {
      const toastId = `${Date.now()}_${Math.random().toString(36).slice(2, 7)}`

      setToasts((prev) => [...prev, { id: toastId, message, type }])

      window.setTimeout(() => {
        removeToast(toastId)
      }, 3500)
    },
    [removeToast],
  )

  const value = useMemo(
    () => ({
      toasts,
      showToast,
      removeToast,
    }),
    [removeToast, showToast, toasts],
  )

  return <ToastContext.Provider value={value}>{children}</ToastContext.Provider>
}

export const useToast = () => {
  const context = useContext(ToastContext)

  if (!context) {
    throw new Error('useToast must be used inside ToastProvider')
  }

  return context
}
