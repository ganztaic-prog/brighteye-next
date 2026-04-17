'use client'

import { useEffect, useRef } from 'react'
import { Card, CardHeader } from '@/components/ui/Card'
import { KPICard } from '@/components/ui/KPICard'

function useTrendChart(id: string) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    if (!ref.current) return
    let chart: any = null
    import('chart.js').then(({ Chart, CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip }) => {
      Chart.register(CategoryScale, LinearScale, PointElement, LineElement, Filler, Tooltip)
      chart = new Chart(ref.current!, {
        type: 'line',
        data: {
          labels: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
          datasets: [
            { label: 'AI Analyses', data: [4200,4600,5100,5800,6200,6800,7100,7400,7800,8100,8420,null], borderColor: '#C2EB00', backgroundColor: 'rgba(212,255,0,0.08)', tension: 0.4, fill: true, pointBackgroundColor: '#C2EB00', pointRadius: 3 },
            { label: 'Doctor Reviews', data: [3900,4200,4700,5300,5700,6200,6500,6800,7200,7500,7800,null], borderColor: '#3b82f6', borderDash: [5,5], backgroundColor: 'transparent', tension: 0.4, fill: false, pointBackgroundColor: '#3b82f6', pointRadius: 3 },
          ],
        },
        options: { responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { display: false }, ticks: { font: { size: 10 }, color: '#94a3b8' } }, y: { grid: { color: 'rgba(226,232,240,0.6)' }, ticks: { font: { size: 10 }, color: '#94a3b8' } } } },
      })
    })
    return () => { chart?.destroy() }
  }, [])
  return ref
}

function useDoughnutChart(id: string, data: number[], colors: string[]) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    if (!ref.current) return
    let chart: any = null
    import('chart.js').then(({ Chart, ArcElement, Tooltip }) => {
      Chart.register(ArcElement, Tooltip)
      chart = new Chart(ref.current!, {
        type: 'doughnut',
        data: { labels: ['Tier 1','Tier 2','Tier 3'], datasets: [{ data, backgroundColor: colors, borderWidth: 2, borderColor: '#fff' }] },
        options: { responsive: true, maintainAspectRatio: false, cutout: '65%', plugins: { legend: { display: false } } },
      })
    })
    return () => { chart?.destroy() }
  }, [])
  return ref
}

function useBarChart(id: string) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    if (!ref.current) return
    let chart: any = null
    import('chart.js').then(({ Chart, CategoryScale, LinearScale, BarElement, Tooltip }) => {
      Chart.register(CategoryScale, LinearScale, BarElement, Tooltip)
      chart = new Chart(ref.current!, {
        type: 'bar',
        data: {
          labels: ['Seoul N.H.','Busan Eye','Daegu Med.','Wonju B.E.','Incheon'],
          datasets: [{ label: 'Scans', data: [2140,1820,1340,980,740], backgroundColor: '#0f172a', borderRadius: 6, borderSkipped: false }],
        },
        options: { indexAxis: 'y' as const, responsive: true, maintainAspectRatio: false, plugins: { legend: { display: false } }, scales: { x: { grid: { color: 'rgba(226,232,240,0.6)' }, ticks: { font: { size: 10 }, color: '#94a3b8' } }, y: { grid: { display: false }, ticks: { font: { size: 10 }, color: '#64748b' } } } },
      })
    })
    return () => { chart?.destroy() }
  }, [])
  return ref
}

export default function AnalyticsPage() {
  const trendRef  = useTrendChart('trend')
  const donutRef  = useDoughnutChart('donut', [54, 29, 17], ['#0f172a', '#3b82f6', '#94a3b8'])
  const barRef    = useBarChart('bar')

  return (
    <div className="p-6 lg:p-7 flex flex-col gap-5">
      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3">
        <KPICard icon="ph-fill ph-chart-line-up" label="Monthly Scans"       value="8,420"  unit="건"  trend="+18.4% MoM" trendUp />
        <KPICard icon="ph-fill ph-currency-dollar" label="Monthly Revenue"   value="$1.84"  unit="M"   trend="+12.1% MoM" trendUp />
        <KPICard icon="ph-fill ph-hospital"      label="Active Hospitals"    value="124"    unit="개"  trend="+8 new" trendUp />
        <KPICard icon="ph-fill ph-users"         label="Registered Patients" value="28,470" unit="명"  trend="+2,180 this month" trendUp />
      </div>

      {/* Monthly Trend */}
      <Card>
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2 text-sm font-bold text-slate-900">
            <i className="ph-fill ph-chart-line-up text-lg text-slate-600" />
            Monthly Diagnosis Volume — 2025
          </div>
          <div className="flex gap-2">
            <button className="px-3 py-1.5 bg-slate-100 border border-slate-200 text-[11px] font-bold text-slate-700 rounded-lg hover:bg-slate-200">Export PDF</button>
            <button className="px-3 py-1.5 bg-brand-lime text-brand-dark text-[11px] font-bold rounded-lg hover:bg-brand-limeHover">Export CSV</button>
          </div>
        </div>
        {/* Legend */}
        <div className="flex gap-4 mb-3">
          <span className="flex items-center gap-1.5 text-[11px] text-slate-600"><span className="w-2.5 h-2.5 rounded-sm bg-brand-limeHover" />AI Analyses</span>
          <span className="flex items-center gap-1.5 text-[11px] text-slate-600"><span className="w-2.5 h-2.5 rounded-sm bg-blue-500" />Doctor Reviews</span>
        </div>
        <div className="relative h-60">
          <canvas ref={trendRef} aria-label="Monthly diagnosis volume trend chart">Monthly trend data</canvas>
        </div>
      </Card>

      {/* Bottom Row */}
      <div className="grid grid-cols-1 xl:grid-cols-2 gap-5">
        {/* Donut */}
        <Card>
          <CardHeader title="Revenue by Hospital Tier" icon="ph-fill ph-chart-pie" />
          <div className="flex gap-4">
            <div className="relative h-48 flex-1">
              <canvas ref={donutRef} aria-label="Revenue by hospital tier doughnut chart">Revenue by tier</canvas>
            </div>
            <div className="flex flex-col gap-3 justify-center">
              {[
                { label: 'Tier 1 — 대형 병원', pct: '54%', color: '#0f172a' },
                { label: 'Tier 2 — 중형 의원', pct: '29%', color: '#3b82f6' },
                { label: 'Tier 3 — 소형 클리닉', pct: '17%', color: '#94a3b8' },
              ].map(t => (
                <div key={t.label} className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-sm flex-shrink-0" style={{ background: t.color }} />
                  <div>
                    <div className="text-xs text-slate-600">{t.label}</div>
                    <div className="text-sm font-black text-slate-900">{t.pct}</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Card>

        {/* Bar */}
        <Card>
          <CardHeader title="Top Hospitals by Volume" icon="ph-fill ph-buildings" />
          <div className="relative" style={{ height: 200 }}>
            <canvas ref={barRef} aria-label="Top hospitals bar chart">Hospital volume data</canvas>
          </div>
        </Card>
      </div>
    </div>
  )
}
