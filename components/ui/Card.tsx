import { cn } from '@/lib/utils'

interface CardProps {
  children: React.ReactNode
  className?: string
  noPad?: boolean
}

export function Card({ children, className, noPad }: CardProps) {
  return (
    <div className={cn(
      'bg-white rounded-3xl border border-slate-200',
      !noPad && 'p-5',
      className,
    )}>
      {children}
    </div>
  )
}

interface CardHeaderProps {
  title: string
  icon?: string
  iconColor?: string
  right?: React.ReactNode
}

export function CardHeader({ title, icon, iconColor = 'text-slate-600', right }: CardHeaderProps) {
  return (
    <div className="flex items-center justify-between mb-4">
      <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
        {icon && <i className={cn(icon, 'text-lg', iconColor)} />}
        {title}
      </div>
      {right}
    </div>
  )
}
