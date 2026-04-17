'use client'

import { useState } from 'react'
import { Card } from '@/components/ui/Card'
import { KPICard } from '@/components/ui/KPICard'
import { RiskBadge } from '@/components/ui/RiskBadge'
import { StatusBadge } from '@/components/ui/StatusBadge'
import { PATIENTS } from '@/lib/data'
import { cn } from '@/lib/utils'
import type { PatientStatus, RiskLevel } from '@/lib/types'

type Filter = 'all' | 'high' | 'pending' | 'complete'

const FILTERS: { key: Filter; label: string }[] = [
  { key: 'all',      label: 'All Patients' },
  { key: 'high',     label: 'High Risk' },
  { key: 'pending',  label: 'Pending' },
  { key: 'complete', label: 'Complete' },
]

export default function PatientsPage() {
  const [filter, setFilter] = useState<Filter>('all')
  const [search, setSearch] = useState('')

  const filtered = PATIENTS.filter(p => {
    const matchFilter =
      filter === 'all'      ? true :
      filter === 'high'     ? p.risk === 'High' :
      filter === 'pending'  ? (p.status === 'Pending Review' || p.status === 'In Progress') :
      filter === 'complete' ? p.status === 'Complete' : true

    const matchSearch = search === '' ||
      p.name.toLowerCase().includes(search.toLowerCase()) ||
      p.id.toLowerCase().includes(search.toLowerCase())

    return matchFilter && matchSearch
  })

  return (
    <div className="p-6 lg:p-7 flex flex-col gap-5">
      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KPICard icon="ph-fill ph-users"         label="Total Patients"    value="2,847" unit="명" trend="+124 this month" trendUp />
        <KPICard icon="ph-fill ph-warning-circle" label="High Risk"         value="284"   unit="명" trend="12 new today" />
        <KPICard icon="ph-fill ph-clock"          label="Pending Review"    value="47"    unit="명" />
        <KPICard icon="ph-fill ph-check-square"   label="Completed Today"   value="183"   unit="건" trend="+22% vs avg" trendUp />
      </div>

      {/* Table Card */}
      <Card>
        {/* Header */}
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <i className="ph-fill ph-users text-lg text-slate-600" />
            Patient Registry
          </div>
          <div className="flex gap-2">
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-brand-lime text-brand-dark text-[11px] font-bold hover:bg-brand-limeHover transition-colors">
              <i className="ph ph-plus" /> New Patient
            </button>
            <button className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-slate-100 text-slate-700 border border-slate-200 text-[11px] font-bold hover:bg-slate-200 transition-colors">
              <i className="ph ph-export" /> Export
            </button>
          </div>
        </div>

        {/* Search + Filters */}
        <div className="flex flex-wrap items-center gap-2 mb-4">
          <div className="relative flex-1 min-w-[200px] max-w-xs">
            <i className="ph ph-magnifying-glass absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
            <input
              value={search}
              onChange={e => setSearch(e.target.value)}
              placeholder="Search patients..."
              className="w-full pl-8 pr-3 py-1.5 text-xs bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:border-brand-lime transition-colors"
            />
          </div>
          {FILTERS.map(f => {
            const count =
              f.key === 'all'     ? PATIENTS.length :
              f.key === 'high'    ? PATIENTS.filter(p => p.risk === 'High').length :
              f.key === 'pending' ? PATIENTS.filter(p => p.status === 'Pending Review' || p.status === 'In Progress').length :
              PATIENTS.filter(p => p.status === 'Complete').length
            return (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-[11px] font-bold border transition-all',
                  filter === f.key
                    ? 'bg-brand-dark text-white border-brand-dark'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300',
                )}
              >
                {f.label} ({count})
              </button>
            )
          })}
        </div>

        {/* Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-xs">
            <thead>
              <tr className="border-b border-slate-100">
                {['Patient', 'Age', 'Dept.', 'Last Scan', 'Risk', 'Status', ''].map(h => (
                  <th key={h} className="text-left py-2.5 px-3 text-[10px] font-bold text-slate-500 uppercase tracking-wide">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map(p => (
                <tr key={p.id} className="border-b border-slate-50 hover:bg-slate-50 transition-colors">
                  <td className="py-2.5 px-3">
                    <div className="flex items-center gap-2">
                      <div className="w-7 h-7 rounded-full flex items-center justify-center text-[10px] font-bold shrink-0"
                        style={{ background: p.avatarBg, color: p.avatarColor }}>
                        {p.avatarInitials}
                      </div>
                      <div>
                        <div className="font-bold text-slate-900">{p.name}</div>
                        <div className="text-[10px] text-slate-400">{p.id}</div>
                      </div>
                    </div>
                  </td>
                  <td className="py-2.5 px-3 text-slate-700">{p.age}</td>
                  <td className="py-2.5 px-3 text-slate-500">{p.dept}</td>
                  <td className="py-2.5 px-3 text-slate-500">{p.lastScan}</td>
                  <td className="py-2.5 px-3"><RiskBadge level={p.risk} /></td>
                  <td className="py-2.5 px-3"><StatusBadge status={p.status} /></td>
                  <td className="py-2.5 px-3">
                    <button className="px-2.5 py-1 bg-slate-100 border border-slate-200 text-slate-700 rounded-lg text-[10px] font-bold hover:bg-slate-200 transition-colors">
                      View
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filtered.length === 0 && (
            <div className="text-center py-12 text-slate-400 text-sm">
              No patients match the current filter.
            </div>
          )}
        </div>
      </Card>
    </div>
  )
}
