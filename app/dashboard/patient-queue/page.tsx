import { Card } from '@/components/ui/Card'
import { KPICard } from '@/components/ui/KPICard'
import { RiskBadge } from '@/components/ui/RiskBadge'

const QUEUE = [
  { num: 1, name: 'Kim Minjun',  id: 'PT-9950', age: 52, scan: 'OCT Macula',   wait: 'Now',    risk: 'High' as const, note: 'Urgent review — AI flagged' },
  { num: 2, name: 'Ryu Jinseo',  id: 'PT-9951', age: 34, scan: 'Fundus Photo', wait: '8 min',  risk: 'Low'  as const, note: 'Routine annual exam' },
  { num: 3, name: 'Jung Dawon',  id: 'PT-9938', age: 71, scan: 'Visual Field', wait: '22 min', risk: 'Med'  as const, note: 'Glaucoma follow-up' },
  { num: 4, name: 'Oh Seungho',  id: 'PT-9935', age: 29, scan: 'Corneal Topo', wait: '35 min', risk: 'Low'  as const, note: 'Pre-LASIK screening' },
  { num: 5, name: 'Han Minji',   id: 'PT-9926', age: 63, scan: 'OCT + Fundus', wait: '48 min', risk: 'High' as const, note: 'Diabetic retinopathy check' },
]

export default function PatientQueuePage() {
  return (
    <div className="p-6 lg:p-7 flex flex-col gap-5">
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KPICard icon="ph-fill ph-list-dashes"  label="Queue Total"       value="5"  unit="명" />
        <KPICard icon="ph-fill ph-clock"        label="Avg Wait Time"     value="24" unit="min" />
        <KPICard icon="ph-fill ph-warning"      label="High Priority"     value="2"  unit="명" />
        <KPICard icon="ph-fill ph-check-circle" label="Seen Today"        value="11" unit="명" trend="+3 vs yesterday" trendUp />
      </div>

      <Card>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <i className="ph-fill ph-list-dashes text-lg text-slate-600" />
            Today&apos;s Patient Queue — Dr. Kim Seojun
          </div>
          <div className="flex items-center gap-1.5 bg-red-50 border border-red-100 px-2.5 py-1 rounded-lg text-[10px] font-bold text-red-600">
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" /> Live
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-slate-100">
                {['#', 'Patient', 'Scan Type', 'Wait Time', 'Risk', 'Note', 'Action'].map(h => (
                  <th key={h} className="text-left py-2.5 px-3 text-[10px] font-bold text-slate-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {QUEUE.map(p => (
                <tr
                  key={p.id}
                  className={`border-b border-slate-50 transition-colors ${p.num === 1 ? 'bg-brand-lime/5' : 'hover:bg-slate-50'}`}
                >
                  <td className="py-3 px-3">
                    <div className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-black ${p.num === 1 ? 'bg-brand-lime text-brand-dark' : 'bg-slate-100 text-slate-600'}`}>
                      {p.num}
                    </div>
                  </td>
                  <td className="py-3 px-3">
                    <div className="font-bold text-slate-900">{p.name}</div>
                    <div className="text-[10px] text-slate-400">{p.id} • Age {p.age}</div>
                  </td>
                  <td className="py-3 px-3 text-slate-600">{p.scan}</td>
                  <td className={`py-3 px-3 font-bold ${p.num === 1 ? 'text-green-600' : 'text-slate-900'}`}>{p.wait}</td>
                  <td className="py-3 px-3"><RiskBadge level={p.risk} /></td>
                  <td className="py-3 px-3 text-slate-500">{p.note}</td>
                  <td className="py-3 px-3">
                    <button className={`px-3 py-1 rounded-lg text-[10px] font-bold transition-colors ${p.num === 1 ? 'bg-brand-lime text-brand-dark hover:bg-brand-limeHover' : 'bg-slate-100 border border-slate-200 text-slate-700 hover:bg-slate-200'}`}>
                      {p.num === 1 ? 'Start Now' : 'Prep'}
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
