import type { RiskLevel } from '@/lib/types'

const styles: Record<RiskLevel, string> = {
  High: 'text-red-600 font-bold text-xs',
  Med:  'text-amber-600 font-bold text-xs',
  Low:  'text-green-600 font-bold text-xs',
}

export function RiskBadge({ level }: { level: RiskLevel }) {
  return <span className={styles[level]}>{level}</span>
}
