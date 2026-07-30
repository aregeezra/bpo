import type { LucideIcon } from 'lucide-react'

export function StatCard({
  label,
  value,
  delta,
  hint,
  icon: Icon,
}: {
  label: string
  value: string
  delta?: string
  hint?: string
  icon: LucideIcon
}) {
  const positive = delta?.startsWith('+')
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="flex items-start justify-between">
        <p className="text-sm font-medium text-slate-500">{label}</p>
        <span className="rounded-lg bg-brand-50 p-2 text-brand-600">
          <Icon size={18} />
        </span>
      </div>
      <p className="mt-3 text-2xl font-semibold tracking-tight text-slate-900">{value}</p>
      <p className="mt-1 text-xs text-slate-500">
        {delta && (
          <span className={positive ? 'font-medium text-emerald-600' : 'font-medium text-rose-600'}>{delta} </span>
        )}
        {hint}
      </p>
    </div>
  )
}
