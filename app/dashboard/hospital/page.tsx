import { Card, CardHeader } from '@/components/ui/Card'
import { KPICard } from '@/components/ui/KPICard'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { DOCTORS } from '@/lib/data'

const DEPT_BARS = [
  { name: 'Ophthalmology', pct: 88,  color: '#C2EB00' },
  { name: 'Retina Clinic',  pct: 94,  color: '#3b82f6' },
  { name: 'Glaucoma',       pct: 72,  color: '#8b5cf6' },
  { name: 'Cornea',         pct: 65,  color: '#f59e0b' },
  { name: 'Pediatric Eye',  pct: 81,  color: '#10b981' },
]

const RECENT_ACTIVITY = [
  { dot: '#D4FF00', title: 'New Intake: Kim Minjun (PT-9950)',  sub: 'Referred for OCT Macula scan — Retina Dept.',         time: '5 mins ago'  },
  { dot: '#3b82f6', title: 'Diagnosis Complete: PT-9948',        sub: 'AI flagged AMD Stage 2 — Pending Dr. Lee review',     time: '18 mins ago' },
  { dot: '#10b981', title: 'Report Issued: PT-9945',             sub: 'Final PDF sent to patient — Dr. Kim signed off',      time: '42 mins ago' },
  { dot: '#f59e0b', title: 'Bed Assigned: Ward B-04',            sub: 'Post-operative observation — 1 night stay',           time: '1 hr ago'    },
]

export default function HospitalPage() {
  return (
    <div className="p-6 lg:p-7 flex flex-col gap-5">
      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KPICard icon="ph-fill ph-users"       label="Today's Patients" value="247"  unit="명"     trend="+18% vs yesterday" trendUp />
        <KPICard icon="ph-fill ph-stethoscope" label="Active Doctors"   value="12"   unit="명 / 18" />
        <KPICard icon="ph-fill ph-bed"         label="Bed Occupancy"    value="78"   unit="%" />
        <KPICard icon="ph-fill ph-timer"       label="Avg Diagnosis"    value="4.2"  unit="min"    trend="-0.8min faster" trendUp />
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Department Performance */}
        <Card>
          <CardHeader
            title="Department Performance"
            icon="ph-fill ph-buildings"
            right={<span className="bg-green-100 text-green-800 px-2 py-0.5 rounded text-[10px] font-bold">Today</span>}
          />
          <div className="flex flex-col divide-y divide-slate-50">
            {DEPT_BARS.map(d => (
              <div key={d.name} className="flex items-center gap-3 py-2.5">
                <span className="w-28 text-xs font-semibold text-slate-700 shrink-0">{d.name}</span>
                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full transition-all duration-1000" style={{ width: `${d.pct}%`, background: d.color }} />
                </div>
                <span className="text-xs font-bold text-slate-900 w-9 text-right">{d.pct}%</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Doctor On-Duty */}
        <Card>
          <CardHeader
            title="Doctor On-Duty Today"
            icon="ph-fill ph-calendar-check"
            right={<span className="bg-blue-100 text-blue-800 px-2 py-0.5 rounded text-[10px] font-bold">12 Active</span>}
          />
          <div className="overflow-x-auto">
            <table className="w-full text-xs">
              <thead>
                <tr className="border-b border-slate-100">
                  <th className="text-left py-2 px-2 text-[10px] font-bold text-slate-500 uppercase tracking-wide">Doctor</th>
                  <th className="text-left py-2 px-2 text-[10px] font-bold text-slate-500 uppercase tracking-wide">Dept.</th>
                  <th className="text-left py-2 px-2 text-[10px] font-bold text-slate-500 uppercase tracking-wide">Patients</th>
                  <th className="text-left py-2 px-2 text-[10px] font-bold text-slate-500 uppercase tracking-wide">Status</th>
                </tr>
              </thead>
              <tbody>
                {DOCTORS.map(d => (
                  <tr key={d.name} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                    <td className="py-2.5 px-2">
                      <div className="flex items-center gap-2">
                        <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold flex-shrink-0"
                          style={{ background: d.avatarBg, color: d.avatarColor }}>
                          {d.initials}
                        </div>
                        <span className="font-semibold text-slate-900">{d.name}</span>
                      </div>
                    </td>
                    <td className="py-2.5 px-2 text-slate-500">{d.dept}</td>
                    <td className="py-2.5 px-2 font-bold text-slate-900">{d.patients}</td>
                    <td className="py-2.5 px-2"><StatusBadge status={d.status} /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>

      {/* Row 3 */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Activity Feed */}
        <Card>
          <CardHeader title="Recent Patient Activity" icon="ph-fill ph-clock-clockwise" />
          <div className="relative">
            <div className="absolute left-2.5 top-1 bottom-1 w-px bg-slate-200" />
            <div className="space-y-4 relative z-10">
              {RECENT_ACTIVITY.map((item, i) => (
                <div key={i} className="flex gap-3">
                  <div className="w-5 h-5 rounded-full border-2 border-white flex-shrink-0 shadow-sm mt-0.5"
                    style={{ background: item.dot }} />
                  <div>
                    <div className="text-xs font-bold text-slate-900">{item.title}</div>
                    <div className="text-[10px] text-slate-500 mt-0.5">{item.sub}</div>
                    <div className="text-[9px] text-slate-400 mt-1">{item.time}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Scan Volume Chart */}
        <Card>
          <CardHeader title="Scan Volume by Type — Today" icon="ph-fill ph-chart-bar" />
          <div className="flex flex-col gap-3 mt-2">
            {[
              { label: 'OCT Macula',      val: 84, color: '#C2EB00' },
              { label: 'Fundus Photo',    val: 62, color: '#3b82f6' },
              { label: 'Visual Field',    val: 41, color: '#8b5cf6' },
              { label: 'Corneal Topo',    val: 29, color: '#f59e0b' },
              { label: 'Fluorescein',     val: 18, color: '#10b981' },
            ].map(s => (
              <div key={s.label} className="flex items-center gap-3">
                <span className="w-28 text-xs text-slate-600 shrink-0">{s.label}</span>
                <div className="flex-1 h-5 bg-slate-100 rounded-lg overflow-hidden">
                  <div className="h-full rounded-lg flex items-center px-2 text-[9px] font-bold"
                    style={{ width: `${(s.val / 84) * 100}%`, background: s.color, color: s.color === '#C2EB00' ? '#3a4700' : '#fff' }}>
                    {s.val}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
