'use client'

import { useState } from 'react'
import { DIAGNOSIS_CASES } from '@/lib/data'
import { RiskBadge } from '@/components/ui/RiskBadge'

export default function DiagnosesHubPage() {
  const [selected, setSelected] = useState(0)
  const c = DIAGNOSIS_CASES[selected]

  return (
    <div className="p-6 lg:p-7 flex flex-col gap-5">
      {/* Doctor Header */}
      <div className="bg-brand-dark rounded-3xl p-5 border border-slate-800 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold text-sm">KS</div>
          <div>
            <div className="text-sm font-bold text-white">Dr. Kim Seojun</div>
            <div className="text-[10px] text-slate-400 mt-0.5">Retina Specialist — Wonju Bright Eye Medical Center</div>
          </div>
        </div>
        <div className="flex gap-3">
          {[{ label: 'Pending', val: DIAGNOSIS_CASES.length, lime: false }, { label: 'Completed Today', val: 11, lime: true }].map(s => (
            <div key={s.label} className="bg-white/5 border border-white/10 rounded-xl px-4 py-2 text-center">
              <div className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">{s.label}</div>
              <div className={`text-xl font-black mt-1 ${s.lime ? 'text-brand-lime' : 'text-white'}`}>{s.val}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Two-column layout */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Case List */}
        <div>
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">
            Pending Review ({DIAGNOSIS_CASES.length})
          </div>
          <div className="flex flex-col gap-3">
            {DIAGNOSIS_CASES.map((cas, i) => (
              <div
                key={cas.scanId}
                onClick={() => setSelected(i)}
                className={`bg-white rounded-2xl border p-4 cursor-pointer transition-all ${
                  selected === i
                    ? 'border-brand-lime shadow-[0_0_0_2px_rgba(212,255,0,0.2)]'
                    : 'border-slate-200 hover:border-slate-300'
                }`}
              >
                <div className="flex items-start justify-between mb-2">
                  <div>
                    <div className="text-xs font-black text-slate-900">{cas.patientName}
                      <span className="text-[10px] text-slate-400 font-normal ml-1.5">{cas.patientId}</span>
                    </div>
                    <div className="text-[10px] text-slate-600 mt-0.5">{cas.disease}</div>
                  </div>
                  <RiskBadge level={cas.risk} />
                </div>
                <div className="flex items-center gap-2">
                  <span className="text-[10px] text-slate-500 w-20 shrink-0">AI Conf: {cas.confidence}%</span>
                  <div className="flex-1 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                    <div className="h-full rounded-full transition-all"
                      style={{ width: `${cas.confidence}%`, background: cas.confidence > 90 ? '#C2EB00' : '#f59e0b' }} />
                  </div>
                </div>
                <div className="text-[10px] text-slate-400 mt-2">
                  <i className="ph ph-hospital mr-1" />{cas.hospital} • {cas.scanType}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Case Detail */}
        <div>
          <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-3">
            Case Detail — {c.scanId}
          </div>
          <div className="bg-slate-50 border border-slate-200 rounded-2xl p-5">
            {/* Patient Info */}
            <div className="flex items-center justify-between mb-4">
              <div>
                <div className="text-sm font-black text-slate-900">{c.patientName}</div>
                <div className="text-[11px] text-slate-500 mt-0.5">{c.patientId} • Age {c.age} • {c.scanType}</div>
              </div>
              <RiskBadge level={c.risk} />
            </div>

            {/* Scan Preview */}
            <div className="bg-brand-dark rounded-xl h-28 flex items-center justify-center mb-4 relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-brand-lime/5 to-transparent" />
              <div className="text-center relative z-10">
                <i className="ph-fill ph-eye text-3xl text-brand-lime/40 block mb-1.5" />
                <div className="text-[10px] text-slate-500">Scan Preview: {c.scanType}</div>
              </div>
            </div>

            {/* AI Diagnosis */}
            <div className="mb-3">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">AI Diagnosis</div>
              <div className="text-sm font-bold text-slate-900">{c.disease}</div>
              <div className="text-[10px] text-slate-500 mt-0.5">
                Confidence: <strong className="text-slate-900">{c.confidence}%</strong> • Model v4.2.1
              </div>
            </div>

            {/* Findings */}
            <div className="mb-3">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">Findings</div>
              <p className="text-[11px] text-slate-700 leading-relaxed">{c.findings}</p>
            </div>

            {/* Recommendation */}
            <div className="mb-4">
              <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider mb-1">AI Recommendation</div>
              <div className="bg-white border border-slate-200 rounded-xl p-3 text-[11px] text-slate-700 leading-relaxed">
                {c.recommendation}
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-2">
              <button className="flex-1 py-2 bg-brand-lime text-brand-dark rounded-xl text-xs font-bold hover:bg-brand-limeHover transition-colors">
                Approve & Sign
              </button>
              <button className="flex-1 py-2 bg-slate-100 border border-slate-200 text-slate-700 rounded-xl text-xs font-bold hover:bg-slate-200 transition-colors">
                Request Info
              </button>
              <button className="px-3 py-2 bg-red-50 border border-red-100 text-red-600 rounded-xl text-xs font-bold hover:bg-red-100 transition-colors">
                Flag
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
