import type { PatientStatus, DoctorStatus, AppointmentStatus } from '@/lib/types'

type AnyStatus = PatientStatus | DoctorStatus | AppointmentStatus | string

const map: Record<string, string> = {
  Complete:       'bg-green-100 text-green-800',
  'Pending Review': 'bg-amber-100 text-amber-800',
  'In Progress':  'bg-blue-100 text-blue-800',
  Flagged:        'bg-red-100 text-red-800',
  Available:      'bg-green-100 text-green-800',
  'In Consult':   'bg-amber-100 text-amber-800',
  'In Surgery':   'bg-red-100 text-red-800',
  'Off Duty':     'bg-slate-100 text-slate-600',
  Confirmed:      'bg-blue-100 text-blue-800',
  Pending:        'bg-amber-100 text-amber-800',
  Scheduled:      'bg-slate-100 text-slate-600',
  Cancelled:      'bg-red-100 text-red-800',
}

export function StatusBadge({ status }: { status: AnyStatus }) {
  const cls = map[status] ?? 'bg-slate-100 text-slate-600'
  return (
    <span className={`inline-flex items-center px-2 py-0.5 rounded text-[10px] font-bold ${cls}`}>
      {status}
    </span>
  )
}
