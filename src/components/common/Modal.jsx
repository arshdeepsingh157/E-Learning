const Modal = ({ isOpen, title, children, onClose }) => {
  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 z-[70] flex items-center justify-center bg-slate-950/45 px-4">
      <div className="glass w-full max-w-lg p-6">
        <div className="mb-4 flex items-center justify-between">
          <h3 className="text-lg font-semibold">{title}</h3>
          <button
            type="button"
            className="rounded-lg border border-slate-300 px-2 py-1 text-xs font-semibold transition hover:bg-slate-100 dark:border-slate-600 dark:hover:bg-slate-800"
            onClick={onClose}
          >
            Close
          </button>
        </div>
        {children}
      </div>
    </div>
  )
}

export default Modal
