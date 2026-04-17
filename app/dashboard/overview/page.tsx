import { Card, CardHeader } from '@/components/ui/Card'
import { AIQueueItem } from '@/components/ui/AIQueueItem'
import { AI_QUEUE } from '@/lib/data'

const WORKFLOW_STEPS = [
  { icon: 'ph-fill ph-cloud-arrow-up', color: 'text-blue-400',   bg: 'bg-slate-800 border-slate-700', label: 'Patient Upload',    sub: 'Raw Scans / EMR',    glow: false },
  { icon: 'ph-fill ph-brain',          color: 'text-brand-lime', bg: 'bg-brand-lime/10 border-brand-lime/30', label: 'AI Analysis', sub: 'Diagnostic Engine',  glow: true  },
  { icon: 'ph-fill ph-stethoscope',    color: 'text-emerald-400',bg: 'bg-slate-800 border-slate-700', label: 'Doctor Review',    sub: 'Clinical Validation', glow: false },
  { icon: 'ph-fill ph-file-pdf',       color: 'text-purple-400', bg: 'bg-slate-800 border-slate-700', label: 'Report Generated', sub: 'Export & Billing',   glow: false },
]

export default function OverviewPage() {
  return (
    <div className="p-6 lg:p-7 flex flex-col gap-5">

      {/* Hero Dark Panel */}
      <div className="bg-brand-dark rounded-3xl p-7 border border-slate-800 relative overflow-hidden">
        <div className="absolute right-0 top-0 w-80 h-80 bg-brand-lime/5 rounded-full blur-[70px] -mr-16 -mt-16 pointer-events-none" />

        {/* KPIs */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-7 relative z-10">
          {[
            { icon: 'ph-fill ph-hospital',         label: '연동 병원',  value: '124',  unit: '개',  lime: false },
            { icon: 'ph-fill ph-target',            label: 'AI 정확도', value: '98.4', unit: '%',   lime: true  },
            { icon: 'ph-fill ph-database',          label: '데이터 축적',value: '42.8', unit: 'PB', lime: false },
            { icon: 'ph-fill ph-currency-dollar',   label: '월 매출',   value: '$1.84',unit: 'M',  lime: false },
          ].map(s => (
            <div key={s.label} className="bg-white/5 border border-white/10 rounded-2xl p-4 backdrop-blur-sm">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-2 flex items-center gap-1.5">
                <i className={s.icon} />{s.label}
              </div>
              <div className={`text-3xl font-black leading-none ${s.lime ? 'text-brand-lime' : 'text-white'}`}>
                {s.value}
                <span className={`text-sm font-medium ml-1 ${s.lime ? 'text-brand-lime/60' : 'text-slate-500'}`}>{s.unit}</span>
              </div>
            </div>
          ))}
        </div>

        {/* Workflow */}
        <div className="relative z-10">
          <div className="text-xs font-bold text-white mb-5 flex items-center gap-2">
            <i className="ph-fill ph-arrows-merge text-brand-lime" /> Core Platform Workflow
          </div>
          <div className="flex items-center justify-between relative">
            <div className="absolute top-[27px] left-14 right-14 h-px workflow-line z-0" />
            {WORKFLOW_STEPS.map((step, i) => (
              <div key={step.label} className="flex items-center">
                <div className="relative z-10 flex flex-col items-center gap-2.5 w-28 lg:w-32">
                  <div className={`w-14 h-14 rounded-2xl ${step.bg} border flex items-center justify-center relative`}>
                    {step.glow && <div className="absolute inset-0 border border-brand-lime rounded-2xl animate-node-ping" />}
                    <i className={`${step.icon} text-2xl ${step.color}`} />
                  </div>
                  <div className="text-center">
                    <div className="text-[11px] font-bold text-white">{step.label}</div>
                    <div className="text-[9px] text-slate-500 mt-0.5">{step.sub}</div>
                  </div>
                </div>
                {i < WORKFLOW_STEPS.length - 1 && (
                  <i className="ph-bold ph-caret-right text-slate-700 relative z-10 bg-brand-dark px-1 mb-8" />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* AI Queue */}
        <Card>
          <CardHeader
            title="Live AI Processing Queue"
            icon="ph-fill ph-cpu"
            iconColor="text-brand-lime"
            right={<span className="bg-slate-100 text-slate-600 px-2 py-0.5 rounded text-[10px] font-bold">12 Active</span>}
          />
          <div className="flex flex-col gap-2.5">
            {AI_QUEUE.slice(0, 3).map(item => <AIQueueItem key={item.scanId} item={item} />)}
          </div>
        </Card>

        {/* Data Ingestion Chart */}
        <Card className="flex flex-col">
          <CardHeader
            title="Real-time Data Ingestion"
            icon="ph-fill ph-chart-line"
            right={
              <button className="w-8 h-8 rounded-full bg-slate-50 flex items-center justify-center text-slate-500 hover:bg-slate-100">
                <i className="ph ph-arrows-out-simple text-sm" />
              </button>
            }
          />
          <p className="text-[11px] text-slate-500 -mt-2 mb-3">Volume from connected hospitals</p>
          <div className="flex-1 min-h-[180px] chart-grid relative rounded-xl border border-slate-100 overflow-hidden">
            <div className="absolute left-2 top-2 bottom-2 flex flex-col justify-between text-[9px] text-slate-400 font-medium z-10">
              <span>2.0 TB</span><span>1.0 TB</span><span>0</span>
            </div>
            <svg className="w-full h-full" viewBox="0 0 200 100" preserveAspectRatio="none">
              <defs>
                <linearGradient id="glLime" x1="0" x2="0" y1="0" y2="1">
                  <stop offset="0%" stopColor="rgba(212,255,0,0.28)" />
                  <stop offset="100%" stopColor="rgba(212,255,0,0)" />
                </linearGradient>
              </defs>
              <path d="M0,80 L20,74 L40,59 L60,64 L80,39 L100,54 L120,29 L140,34 L160,14 L180,24 L200,4 L200,100 L0,100Z" fill="url(#glLime)" />
              <path d="M0,80 L20,74 L40,59 L60,64 L80,39 L100,54 L120,29 L140,34 L160,14 L180,24 L200,4" fill="none" stroke="#C2EB00" strokeWidth="1.5" vectorEffect="non-scaling-stroke" />
            </svg>
            <div className="absolute left-[80%] top-[17%] w-2.5 h-2.5 bg-white border-2 border-brand-lime rounded-full -translate-x-1/2 -translate-y-1/2 z-10" />
            <div className="absolute left-[80%] top-[17%] bg-slate-900 text-white px-2 py-1 rounded text-[9px] font-bold -translate-x-1/2 -translate-y-full -mt-2 whitespace-nowrap z-10">
              1.8 TB / hr
            </div>
          </div>
          <div className="flex justify-between px-2 pt-2 text-[10px] font-medium text-slate-500">
            <span>08:00</span><span>12:00</span><span>16:00</span><span>Now</span>
          </div>
        </Card>
      </div>

      {/* Row 3 */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* High-Risk Alerts */}
        <Card className="border-brand-pink/20 relative overflow-hidden">
          <div className="absolute top-0 left-0 w-0.5 h-full bg-brand-pink" />
          <CardHeader
            title="High-Risk Alerts"
            icon="ph-fill ph-warning-circle"
            iconColor="text-brand-pink"
            right={<span className="bg-brand-pink text-white px-2 py-0.5 rounded text-[10px] font-bold">3 Urgent</span>}
          />
          <div className="flex flex-col gap-2.5">
            <div className="p-3 bg-pink-50/40 border border-brand-pink/10 rounded-2xl cursor-pointer hover:bg-pink-50/70 transition-colors">
              <div className="flex justify-between items-start mb-1">
                <div className="text-xs font-bold text-slate-900">Proliferative Diabetic Retinopathy</div>
                <span className="text-[10px] text-slate-400 ml-2 shrink-0">2m ago</span>
              </div>
              <p className="text-[10px] text-slate-600 mb-2">Severe neovascularization detected in Patient ID: PT-9942. Immediate doctor review required.</p>
              <div className="flex items-center gap-2 text-[10px] font-bold">
                <span className="bg-white border border-slate-200 px-2 py-1 rounded-md text-slate-600">Seoul Clinic</span>
                <button className="text-brand-pink ml-auto hover:underline">Review Scan →</button>
              </div>
            </div>
            <div className="p-3 bg-slate-50 border border-slate-100 rounded-2xl cursor-pointer hover:bg-slate-100 transition-colors">
              <div className="flex justify-between items-start mb-1">
                <div className="text-xs font-bold text-slate-900">Suspected Glaucoma Progression</div>
                <span className="text-[10px] text-slate-400 ml-2 shrink-0">15m ago</span>
              </div>
              <p className="text-[10px] text-slate-600 mb-2">Significant RNFL thinning compared to baseline scan (3 months ago).</p>
              <div className="text-right text-[10px] font-bold text-indigo-600 cursor-pointer hover:underline">Compare Scans →</div>
            </div>
          </div>
        </Card>

        {/* System Status */}
        <Card>
          <CardHeader title="System Status" icon="ph-fill ph-check-circle" iconColor="text-green-600" />
          <div className="bg-green-50 border border-green-100 rounded-2xl p-4 flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center text-green-600 text-xl shrink-0">
              <i className="ph-fill ph-check-circle" />
            </div>
            <div>
              <div className="text-sm font-bold text-green-800">All Systems Healthy</div>
              <div className="text-[10px] text-green-600 font-medium mt-0.5">124 Nodes Active • Latency 12ms</div>
            </div>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {[{ label: 'Doctors Online', value: '48' }, { label: 'Patients Active', value: '12.4k' }].map(s => (
              <div key={s.label} className="bg-slate-50 border border-slate-100 rounded-xl p-3 text-center">
                <div className="text-[10px] text-slate-500 font-medium mb-1">{s.label}</div>
                <div className="text-xl font-black text-slate-900">{s.value}</div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
