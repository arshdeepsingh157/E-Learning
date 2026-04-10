const ProgressBar = ({ value, max = 100, label, tone = 'brand' }) => {
  const safeMax = max <= 0 ? 100 : max
  const normalized = Math.min(Math.max(value, 0), safeMax)
  const width = Math.round((normalized / safeMax) * 100)

  const toneClass = tone === 'success' ? 'bg-emerald-500' : 'bg-brand-600'

  return (
    <div className="space-y-1">
      {label && (
        <div className="flex items-center justify-between text-xs font-semibold text-[color:var(--muted)]">
          <span>{label}</span>
          <span>{width}%</span>
        </div>
      )}
      <div className="h-2 overflow-hidden rounded-full bg-slate-200 dark:bg-slate-700">
        <div className={`h-full transition-all duration-500 ${toneClass}`} style={{ width: `${width}%` }} />
      </div>
    </div>
  )
}

export default ProgressBar
