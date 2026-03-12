function getBarColor(score) {
  if (score <= 40) return 'bg-red-500'
  if (score <= 60) return 'bg-orange-500'
  if (score <= 80) return 'bg-amber-400'
  return 'bg-emerald-500'
}

export default function HealthBar({ label, score, isVisible }) {
  return (
    <div
      className={`rounded-xl border border-border bg-surface p-4 transition-all duration-500 ${
        isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-2'
      }`}
    >
      <div className="mb-2 flex items-center justify-between">
        <span className="font-semibold text-text-heading">{label}</span>
        <span className="text-sm font-semibold text-text-heading">{score}/100</span>
      </div>
      <div className="h-3 overflow-hidden rounded-full bg-slate-300/35 dark:bg-slate-700/55">
        <div
          className={`h-full rounded-full transition-[width] duration-700 ${getBarColor(score)}`}
          style={{ width: isVisible ? `${score}%` : '0%' }}
        />
      </div>
    </div>
  )
}
