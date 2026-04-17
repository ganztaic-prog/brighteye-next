import { cn } from '@/lib/utils'

type Variant = 'lime' | 'pink' | 'slate' | 'green' | 'red' | 'amber' | 'blue' | 'purple'

interface BadgeProps {
  variant?: Variant
  children: React.ReactNode
  className?: string
}

const variants: Record<Variant, string> = {
  lime:   'bg-yellow-100 text-yellow-800',
  pink:   'bg-brand-pink text-white',
  slate:  'bg-slate-100 text-slate-600',
  green:  'bg-green-100 text-green-800',
  red:    'bg-red-100 text-red-800',
  amber:  'bg-amber-100 text-amber-800',
  blue:   'bg-blue-100 text-blue-800',
  purple: 'bg-purple-100 text-purple-800',
}

export function Badge({ variant = 'slate', children, className }: BadgeProps) {
  return (
    <span className={cn('inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold', variants[variant], className)}>
      {children}
    </span>
  )
}
