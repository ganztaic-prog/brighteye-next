import { Card, CardHeader } from '@/components/ui/Card'

const SCAN_RESULTS = [
  { title: 'OCT Macula — Right Eye', date: 'Apr 16, 2025', status: 'Under Review', statusCls: 'bg-amber-100 text-amber-800', finding: 'Diabetic Changes Suspected', findingCls: 'text-amber-700', doctor: 'Dr. Kim Seojun', expected: 'By Apr 17, 2025' },
  { title: 'Fundus Photo — Both Eyes', date: 'Mar 22, 2025', status: 'Complete',   statusCls: 'bg-green-100 text-green-800',  finding: 'No New Lesions',              findingCls: 'text-green-700', doctor: 'Dr. Kim Seojun ✓', expected: null },
]

const APPOINTMENTS = [
  { date: '24', month: 'APR', title: 'Follow-up OCT Scan',   sub: 'Dr. Kim Seojun • 10:30 AM', loc: 'Wonju Bright Eye — Room 3F-12', status: 'Confirmed', statusCls: 'bg-blue-100 text-blue-800', dark: true },
  { date: '15', month: 'MAY', title: 'Diabetic Eye Exam',    sub: 'Dr. Lee Hyunwoo • 2:00 PM',  loc: 'Wonju Bright Eye — Retina Center', status: 'Scheduled', statusCls: 'bg-slate-100 text-slate-600', dark: false },
  { date: '02', month: 'JUN', title: '3-Month Fundus Review',sub: 'Dr. Kim Seojun • 11:00 AM',  loc: '',                             status: 'Scheduled', statusCls: 'bg-slate-100 text-slate-600', dark: false },
]

const MEDS = [
  { name: 'Metformin 1000mg',         freq: 'Twice daily' },
  { name: 'Lucentis (Ranibizumab)',   freq: 'Monthly injection' },
  { name: 'Preservision AREDS2',      freq: 'Daily supplement' },
]

export default function MyHealthPage() {
  return (
    <div className="p-6 lg:p-7 flex flex-col gap-5">
      {/* Patient Profile */}
      <div className="bg-brand-dark rounded-3xl p-6 border border-slate-800">
        <div className="flex items-center gap-4 mb-5">
          <div className="w-14 h-14 rounded-full bg-brand-lime/10 flex items-center justify-center text-brand-lime font-bold text-lg">KM</div>
          <div>
            <div className="text-lg font-black text-white">김민준 (Kim Minjun)</div>
            <div className="text-[11px] text-slate-400 mt-1">Patient ID: PT-9950 • DOB: 1973-08-14</div>
          </div>
          <span className="ml-auto bg-brand-lime/10 text-brand-lime px-3 py-1 rounded-lg text-[10px] font-bold">Active Patient</span>
        </div>
        <div className="grid grid-cols-3 gap-3">
          {[
            { icon: 'ph-fill ph-hospital',    label: 'Hospital', val: 'Wonju Bright Eye' },
            { icon: 'ph-fill ph-stethoscope', label: 'Doctor',   val: 'Dr. Kim Seojun' },
            { icon: 'ph-fill ph-calendar',    label: 'Next Visit', val: 'Apr 24, 2025', lime: true },
          ].map(s => (
            <div key={s.label} className="bg-white/5 border border-white/10 rounded-2xl px-4 py-3">
              <div className="text-[10px] font-bold text-slate-500 uppercase tracking-wider mb-1 flex items-center gap-1">
                <i className={s.icon} />{s.label}
              </div>
              <div className={`text-xs font-bold ${s.lime ? 'text-brand-lime' : 'text-white'}`}>{s.val}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2 */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Risk Score */}
        <Card>
          <CardHeader title="Eye Health Risk Score" icon="ph-fill ph-heartbeat" iconColor="text-brand-pink" />
          <div className="flex flex-col items-center py-2">
            <svg width="200" height="110" viewBox="0 0 200 110">
              <path d="M20,100 A80,80 0 0,1 180,100" fill="none" stroke="#f1f5f9" strokeWidth="16" strokeLinecap="round"/>
              <path d="M20,100 A80,80 0 0,1 180,100" fill="none" stroke="#D4FF00" strokeWidth="16" strokeLinecap="round"
                strokeDasharray="251" strokeDashoffset="100" />
              <text x="100" y="88" textAnchor="middle" fontSize="32" fontWeight="900" fill="#0f172a" fontFamily="Pretendard">62</text>
              <text x="100" y="104" textAnchor="middle" fontSize="11" fill="#94a3b8" fontFamily="Pretendard">/ 100 Risk Score</text>
            </svg>
            <div className="flex gap-2 mt-1">
              {[{ l: 'Low: 0–40', bg: '#dcfce7', c: '#166534' }, { l: 'Med: 41–70', bg: '#fef3c7', c: '#92400e' }, { l: 'High: 71+', bg: '#fee2e2', c: '#991b1b' }].map(t => (
                <span key={t.l} className="text-[10px] font-bold px-2 py-0.5 rounded" style={{ background: t.bg, color: t.c }}>{t.l}</span>
              ))}
            </div>
            <p className="text-[11px] text-slate-500 mt-3 text-center">
              Score improved from <strong className="text-slate-900">71</strong> → <strong className="text-green-600">62</strong> this month
            </p>
          </div>
        </Card>

        {/* Scan Results */}
        <Card>
          <CardHeader
            title="Latest Scan Results"
            icon="ph-fill ph-eye"
            right={<span className="bg-green-100 text-green-800 px-2 py-0.5 rounded text-[10px] font-bold">Apr 16, 2025</span>}
          />
          {SCAN_RESULTS.map(s => (
            <div key={s.title} className="bg-slate-50 border border-slate-200 rounded-2xl p-3.5 mb-3 last:mb-0">
              <div className="flex items-start justify-between mb-2">
                <div className="text-xs font-bold text-slate-900">{s.title}</div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${s.statusCls}`}>{s.status}</span>
              </div>
              <div className="space-y-1.5">
                <div className="flex justify-between text-[11px]"><span className="text-slate-500">AI Finding</span><span className={`font-semibold ${s.findingCls}`}>{s.finding}</span></div>
                <div className="flex justify-between text-[11px]"><span className="text-slate-500">Doctor</span><span className="font-semibold text-slate-800">{s.doctor}</span></div>
                {s.expected && <div className="flex justify-between text-[11px]"><span className="text-slate-500">Expected Report</span><span className="font-semibold text-slate-800">{s.expected}</span></div>}
              </div>
            </div>
          ))}
        </Card>
      </div>

      {/* Row 3 */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Appointments */}
        <Card>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
              <i className="ph-fill ph-calendar-check text-lg text-slate-600" /> Upcoming Appointments
            </div>
            <button className="px-3 py-1.5 bg-brand-lime text-brand-dark text-[10px] font-bold rounded-lg hover:bg-brand-limeHover transition-colors">Book New</button>
          </div>
          <div className="divide-y divide-slate-100">
            {APPOINTMENTS.map((a, i) => (
              <div key={i} className="flex items-center gap-3 py-3">
                <div className={`w-11 h-11 rounded-xl flex flex-col items-center justify-center flex-shrink-0 ${a.dark ? 'bg-brand-dark' : 'bg-slate-700'}`}>
                  <div className="text-lg font-black text-white leading-none">{a.date}</div>
                  <div className="text-[8px] font-bold text-slate-400 uppercase">{a.month}</div>
                </div>
                <div className="flex-1 min-w-0">
                  <div className="text-xs font-bold text-slate-900">{a.title}</div>
                  <div className="text-[10px] text-slate-500 mt-0.5">{a.sub}</div>
                  {a.loc && <div className="text-[10px] text-slate-400">{a.loc}</div>}
                </div>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded shrink-0 ${a.statusCls}`}>{a.status}</span>
              </div>
            ))}
          </div>
        </Card>

        {/* Medications */}
        <Card>
          <CardHeader title="Current Medications" icon="ph-fill ph-pill" />
          <div className="divide-y divide-slate-100">
            {MEDS.map(m => (
              <div key={m.name} className="flex items-center justify-between py-3">
                <div className="flex items-center gap-2">
                  <div className="w-7 h-7 rounded-lg bg-blue-50 flex items-center justify-center">
                    <i className="ph-fill ph-pill text-blue-500 text-sm" />
                  </div>
                  <span className="text-xs font-semibold text-slate-900">{m.name}</span>
                </div>
                <span className="text-[10px] text-slate-500">{m.freq}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  )
}
