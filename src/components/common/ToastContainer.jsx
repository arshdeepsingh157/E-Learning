import { CheckCircle2, Info, TriangleAlert, X } from 'lucide-react'
import { useToast } from '../../context/ToastContext'

const typeStyles = {
  success: {
    icon: CheckCircle2,
    className: 'border-emerald-200 bg-emerald-50 text-emerald-800',
  },
  error: {
    icon: TriangleAlert,
    className: 'border-rose-200 bg-rose-50 text-rose-800',
  },
  info: {
    icon: Info,
    className: 'border-sky-200 bg-sky-50 text-sky-800',
  },
}

const ToastContainer = () => {
  const { toasts, removeToast } = useToast()

  return (
    <div className="pointer-events-none fixed right-4 top-20 z-[60] flex w-[min(92vw,380px)] flex-col gap-3">
      {toasts.map((toast) => {
        const style = typeStyles[toast.type] || typeStyles.info
        const Icon = style.icon

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto flex items-start gap-3 rounded-xl border px-4 py-3 shadow-lg ${style.className}`}
          >
            <Icon size={18} className="mt-0.5" />
            <p className="flex-1 text-sm font-medium">{toast.message}</p>
            <button
              type="button"
              className="text-current/80 transition hover:text-current"
              onClick={() => removeToast(toast.id)}
              aria-label="Dismiss toast"
            >
              <X size={16} />
            </button>
          </div>
        )
      })}
    </div>
  )
}

export default ToastContainer
