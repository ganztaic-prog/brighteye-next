import { Card, CardHeader } from '@/components/ui/Card'
import { KPICard } from '@/components/ui/KPICard'
import { AIQueueItem } from '@/components/ui/AIQueueItem'
import { RiskBadge } from '@/components/ui/RiskBadge'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { AI_QUEUE } from '@/lib/data'

const RECENT_DIAGNOSES = [
  { id: '#8828-B', pt: 'PT-9944', hosp: 'Seoul Nat.',  disease: 'Diabetic Retinopathy', conf: 96.2, risk: 'High' as const, status: 'Pending Review' as const },
  { id: '#8827-A', pt: 'PT-9943', hosp: 'Busan Eye',   disease: 'Glaucoma Suspect',     conf: 89.1, risk: 'Med'  as const, status: 'Complete'       as const },
  { id: '#8825-C', pt: 'PT-9940', hosp: 'Daegu Med.',  disease: 'Normal (No Finding)',  conf: 99.4, risk: 'Low'  as const, status: 'Complete'       as const },
  { id: '#8824-A', pt: 'PT-9939', hosp: 'Wonju B.E.',  disease: 'AMD — Stage 2',        conf: 91.7, risk: 'High' as const, status: 'Pending Review' as const },
  { id: '#8822-F', pt: 'PT-9937', hosp: 'Incheon Eye', disease: 'Myopia (High)',        conf: 97.8, risk: 'Low'  as const, status: 'Complete'       as const },
]

const MODEL_METRICS = [
  { label: 'Sensitivity (Recall)', value: 97.8 },
  { label: 'Specificity',          value: 98.9 },
  { label: 'AUC-ROC Score',        value: 99.4 },
  { label: 'F1-Score',             value: 98.3 },
  { label: 'Precision',            value: 98.4 },
]

const DISEASE_DIST = [
  { label: 'Diabetic Retinopathy', pct: 34, color: '#3b82f6' },
  { label: 'Glaucoma',            pct: 22, color: '#8b5cf6' },
  { label: 'AMD',                 pct: 18, color: '#f59e0b' },
  { label: 'Myopia',              pct: 14, color: '#10b981' },
  { label: 'Other',               pct: 12, color: '#94a3b8' },
]

export default function AIDiagnosisPage() {
  return (
    <div className="p-6 lg:p-7 flex flex-col gap-5">
      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KPICard icon="ph-fill ph-brain"        label="Today's Analyses"  value="284" unit="건"  trend="+32 vs yesterday" trendUp />
        <KPICard icon="ph-fill ph-target"       label="Model Accuracy"    value="98.4" unit="%" trend="+0.2% this week" trendUp />
        <KPICard icon="ph-fill ph-clock"        label="Avg Process Time"  value="2.8" unit="s"   trend="-0.4s faster" trendUp />
        <KPICard icon="ph-fill ph-warning"      label="High-Risk Flags"   value="3"   unit="건" />
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Live Queue */}
        <Card>
          <CardHeader
            title="Live Queue"
            icon="ph-fill ph-cpu"
            iconColor="text-brand-lime"
            right={
              <div className="flex items-center gap-2">
                <div className="flex items-center gap-1.5 bg-red-50 border border-red-100 px-2 py-0.5 rounded text-[10px] font-bold text-red-600">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" /> Live
                </div>
                <span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[10px] font-bold">12 Active</span>
              </div>
            }
          />
          <div className="flex flex-col gap-2.5">
            {AI_QUEUE.map(item => <AIQueueItem key={item.scanId} item={item} />)}
          </div>
        </Card>

        {/* Disease Distribution */}
        <Card>
          <CardHeader title="Disease Distribution — Today" icon="ph-fill ph-chart-pie" />
          <div className="flex flex-col gap-2.5 mt-1">
            {DISEASE_DIST.map(d => (
              <div key={d.label} className="flex items-center gap-3">
                <div className="flex items-center gap-2 w-40 shrink-0">
                  <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: d.color }} />
                  <span className="text-xs text-slate-600 truncate">{d.label}</span>
                </div>
                <div className="flex-1 h-2 bg-slate-100 rounded-full overflow-hidden">
                  <div className="h-full rounded-full" style={{ width: `${d.pct}%`, background: d.color }} />
                </div>
                <span className="text-xs font-bold text-slate-900 w-8 text-right">{d.pct}%</span>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Recent Diagnoses */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <i className="ph-fill ph-list-checks text-lg text-slate-600" /> Recent Diagnoses
          </div>
          <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 border border-slate-200 text-[11px] font-bold text-slate-700 hover:bg-slate-200 transition-colors">
            <i className="ph ph-export" /> Export CSV
          </button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-slate-100">
                {['Scan ID', 'Patient', 'Hospital', 'Disease', 'AI Confidence', 'Risk', 'Status', 'Action'].map(h => (
                  <th key={h} className="text-left py-2.5 px-3 text-[10px] font-bold text-slate-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {RECENT_DIAGNOSES.map(d => (
                <tr key={d.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="py-2.5 px-3 font-mono font-bold text-slate-900">{d.id}</td>
                  <td className="py-2.5 px-3 text-slate-600">{d.pt}</td>
                  <td className="py-2.5 px-3 text-slate-500">{d.hosp}</td>
                  <td className="py-2.5 px-3 font-medium text-slate-800">{d.disease}</td>
                  <td className="py-2.5 px-3">
                    <div className="flex items-center gap-2">
                      <div className="w-16 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                        <div className="h-full rounded-full bg-brand-lime" style={{ width: `${d.conf}%` }} />
                      </div>
                      <span className="font-bold text-slate-900">{d.conf}%</span>
                    </div>
                  </td>
                  <td className="py-2.5 px-3"><RiskBadge level={d.risk} /></td>
                  <td className="py-2.5 px-3"><StatusBadge status={d.status} /></td>
                  <td className="py-2.5 px-3">
                    {d.status === 'Pending Review' ? (
                      <button className="px-2.5 py-1 bg-brand-dark text-white rounded-lg text-[10px] font-bold hover:opacity-80 transition-opacity">Review</button>
                    ) : (
                      <button className="px-2.5 py-1 bg-slate-100 border border-slate-200 text-slate-700 rounded-lg text-[10px] font-bold hover:bg-slate-200 transition-colors">View</button>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Model Performance */}
      <Card>
        <CardHeader
          title="Model Performance Metrics"
          icon="ph-fill ph-chart-bar"
          right={<span className="bg-green-100 text-green-800 px-2 py-0.5 rounded text-[10px] font-bold">v4.2.1-stable</span>}
        />
        <div className="divide-y divide-slate-100">
          {MODEL_METRICS.map(m => (
            <div key={m.label} className="flex items-center gap-4 py-3">
              <span className="text-xs text-slate-600 w-40 shrink-0">{m.label}</span>
              <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div className="h-full rounded-full bg-brand-limeHover transition-all duration-1000" style={{ width: `${m.value}%` }} />
              </div>
              <span className="text-xs font-black text-slate-900 w-12 text-right">{m.value}%</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  )
}
