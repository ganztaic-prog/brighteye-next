'use client'

import { usePathname } from 'next/navigation'

const PAGE_TITLES: Record<string, string> = {
  '/dashboard/overview':      'Unified Platform Dashboard',
  '/dashboard/hospital':      'Hospital Dashboard',
  '/dashboard/patients':      'Patient Management',
  '/dashboard/ai-diagnosis':  'AI Diagnosis Center',
  '/dashboard/analytics':     'Analytics & Reports',
  '/dashboard/diagnoses-hub': 'Diagnoses Hub',
  '/dashboard/patient-queue': 'Patient Queue',
  '/dashboard/oct-viewer':    '3D OCT Viewer',
  '/dashboard/my-health':     'My Health',
  '/dashboard/appointments':  'Appointments',
  '/dashboard/data-ingestion':'Data Ingestion',
  '/dashboard/marketplace':   'Marketplace',
  '/dashboard/api-mgmt':      'API Management',
}

export function Header() {
  const pathname = usePathname()
  const title = PAGE_TITLES[pathname] ?? 'Dashboard'

  return (
    <header className="h-[68px] bg-white/90 backdrop-blur-md border-b border-slate-200 flex items-center justify-between px-7 flex-shrink-0 z-10">
      <div className="flex items-center gap-3">
        <h1 className="text-[17px] font-bold text-slate-900">{title}</h1>
        <div className="bg-slate-100 border border-slate-200 rounded-md px-2 py-1 text-[9px] font-bold text-slate-600 flex items-center gap-1.5 uppercase tracking-wide">
          <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
          Global View
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Search */}
        <div className="relative w-64 hidden lg:block">
          <i className="ph ph-magnifying-glass absolute left-3.5 top-1/2 -translate-y-1/2 text-slate-400 text-sm" />
          <input
            type="text"
            placeholder="Search cross-platform data..."
            className="w-full bg-slate-50 border border-slate-200 rounded-full py-2 pl-9 pr-4 text-xs focus:outline-none focus:border-brand-lime focus:ring-1 focus:ring-brand-lime transition-all"
          />
        </div>

        <div className="w-px h-5 bg-slate-200" />

        {/* Notifications */}
        <button className="relative w-9 h-9 rounded-full bg-white border border-slate-200 flex items-center justify-center text-slate-500 hover:bg-slate-50 transition-colors">
          <i className="ph ph-bell text-base" />
          <span className="absolute top-2 right-2 w-2 h-2 bg-brand-pink rounded-full border border-white" />
        </button>

        {/* Avatar */}
        <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center text-white text-xs font-bold cursor-pointer">
          SA
        </div>
      </div>
    </header>
  )
}
