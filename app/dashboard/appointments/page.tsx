import { Card } from '@/components/ui/Card'
import { KPICard } from '@/components/ui/KPICard'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { APPOINTMENTS } from '@/lib/data'

export default function AppointmentsPage() {
  return (
    <div className="p-6 lg:p-7 flex flex-col gap-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KPICard icon="ph-fill ph-calendar"       label="Today's Apts"  value="18" unit="건" />
        <KPICard icon="ph-fill ph-check"          label="Confirmed"      value="14" unit="건" />
        <KPICard icon="ph-fill ph-clock"          label="Pending"        value="3"  unit="건" />
        <KPICard icon="ph-fill ph-x-circle"       label="Cancellations"  value="1"  unit="건" />
      </div>

      <Card>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <i className="ph-fill ph-calendar-plus text-lg text-slate-600" />
            Appointment Schedule — Apr 24~30, 2025
          </div>
          <button className="flex items-center gap-1.5 px-3 py-1.5 bg-brand-lime text-brand-dark text-[11px] font-bold rounded-lg hover:bg-brand-limeHover transition-colors">
            <i className="ph ph-plus" /> New Appointment
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-slate-100">
                {['Date / Time', 'Patient', 'Doctor', 'Type', 'Room', 'Status', ''].map(h => (
                  <th key={h} className="text-left py-2.5 px-3 text-[10px] font-bold text-slate-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {APPOINTMENTS.map((a, i) => (
                <tr key={i} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2.5">
                      <div className="w-9 h-9 bg-brand-dark rounded-lg flex flex-col items-center justify-center flex-shrink-0">
                        <div className="text-sm font-black text-white leading-none">{a.date}</div>
                        <div className="text-[8px] font-bold text-slate-400 uppercase">{a.month}</div>
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">{a.time}</div>
                        <div className="text-[10px] text-slate-400">{a.dayOfWeek}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-3 text-slate-700">{a.patient}</td>
                  <td className="py-3 px-3 text-slate-700">{a.doctor}</td>
                  <td className="py-3 px-3 text-slate-600">{a.type}</td>
                  <td className="py-3 px-3 font-bold text-slate-500">{a.room}</td>
                  <td className="py-3 px-3"><StatusBadge status={a.status} /></td>
                  <td className="py-3 px-3">
                    <button className="px-2.5 py-1 bg-slate-100 border border-slate-200 text-slate-700 rounded-lg text-[10px] font-bold hover:bg-slate-200 transition-colors">
                      Edit
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  )
}
