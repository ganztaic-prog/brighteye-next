import { cn } from '@/lib/utils'

interface KPICardProps {
  icon: string
  label: string
  value: string
  unit?: string
  trend?: string
  trendUp?: boolean
  dark?: boolean
  lime?: boolean
  className?: string
}

export function KPICard({ icon, label, value, unit, trend, trendUp, dark, lime, className }: KPICardProps) {
  if (dark) {
    return (
      <div className={cn('bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm', className)}>
        <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
          <i className={icon} />
          {label}
        </div>
        <div className={cn('text-3xl font-black leading-none', lime ? 'text-brand-lime' : 'text-white')}>
          {value}
          {unit && (
            <span className={cn('text-sm font-medium ml-1', lime ? 'text-brand-lime/60' : 'text-slate-500')}>
              {unit}
            </span>
          )}
        </div>
      </div>
    )
  }

  return (
    <div className={cn('bg-white border border-slate-200 rounded-2xl p-4', className)}>
      <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
        <i className={icon} />
        {label}
      </div>
      <div className="text-2xl font-black text-slate-900 leading-none">
        {value}
        {unit && <span className="text-xs font-medium text-slate-400 ml-1">{unit}</span>}
      </div>
      {trend && (
        <div className={cn('text-[10px] font-semibold mt-1.5', trendUp ? 'text-green-600' : 'text-brand-pink')}>
          <i className={`ph-bold ${trendUp ? 'ph-trend-up' : 'ph-trend-down'}`} /> {trend}
        </div>
      )}
    </div>
  )
}
