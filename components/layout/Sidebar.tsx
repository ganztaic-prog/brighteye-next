'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { cn } from '@/lib/utils'

interface NavItem {
  label: string
  href: string
  icon: string
  badge?: number
}

interface NavSection {
  title: string
  titleKo?: string
  items: NavItem[]
  showPulse?: boolean
}

const sections: NavSection[] = [
  {
    title: 'Super Admin',
    showPulse: true,
    items: [
      { label: 'Platform Overview', href: '/dashboard/overview',      icon: 'ph-fill ph-squares-four' },
    ],
  },
  {
    title: 'Hospital Admin', titleKo: '병원 관리자',
    items: [
      { label: 'Hospital Dashboard',  href: '/dashboard/hospital',      icon: 'ph ph-buildings' },
      { label: 'Patient Management',  href: '/dashboard/patients',       icon: 'ph ph-users' },
      { label: 'AI Diagnosis Center', href: '/dashboard/ai-diagnosis',   icon: 'ph ph-brain', badge: 12 },
      { label: 'Analytics & Reports', href: '/dashboard/analytics',      icon: 'ph ph-chart-line-up' },
    ],
  },
  {
    title: 'Doctor View', titleKo: '의사',
    items: [
      { label: 'Diagnoses Hub',  href: '/dashboard/diagnoses-hub',  icon: 'ph ph-stethoscope' },
      { label: 'Patient Queue',  href: '/dashboard/patient-queue',  icon: 'ph ph-list-dashes' },
      { label: '3D OCT Viewer',  href: '/dashboard/oct-viewer',     icon: 'ph ph-cube' },
    ],
  },
  {
    title: 'Patient Portal', titleKo: '환자',
    items: [
      { label: 'My Health',     href: '/dashboard/my-health',    icon: 'ph ph-heartbeat' },
      { label: 'Appointments',  href: '/dashboard/appointments', icon: 'ph ph-calendar-plus' },
    ],
  },
  {
    title: 'Data Platform', titleKo: '데이터',
    items: [
      { label: 'Data Ingestion', href: '/dashboard/data-ingestion', icon: 'ph ph-hard-drives' },
      { label: 'Marketplace',    href: '/dashboard/marketplace',    icon: 'ph ph-storefront' },
      { label: 'API Management', href: '/dashboard/api-mgmt',       icon: 'ph ph-plugs-connected' },
    ],
  },
]

export function Sidebar() {
  const pathname = usePathname()

  return (
    <aside className="w-64 flex-shrink-0 bg-brand-darker text-slate-300 flex flex-col overflow-hidden border-r border-slate-800">
      {/* Logo */}
      <div className="h-[68px] flex items-center px-5 border-b border-slate-800 gap-3 flex-shrink-0">
        <div className="w-10 h-10 rounded-xl bg-slate-800 flex items-center justify-center relative overflow-hidden flex-shrink-0">
          <div className="absolute inset-0 bg-brand-lime opacity-10" />
          <i className="ph-fill ph-eye text-brand-lime text-xl relative z-10" />
        </div>
        <div>
          <div className="font-bold text-base text-white leading-tight tracking-tight">Bright Eye</div>
          <div className="text-[9px] font-bold text-brand-lime tracking-widest uppercase mt-0.5">Command Center</div>
        </div>
      </div>

      {/* Nav */}
      <nav className="flex-1 overflow-y-auto py-3">
        {sections.map((section) => (
          <div key={section.title}>
            <div className="flex items-center justify-between px-5 mt-6 mb-1.5 first:mt-3">
              <span className="text-[10px] font-bold text-slate-600 uppercase tracking-wider">
                {section.title}
                {section.titleKo && (
                  <span className="normal-case"> ({section.titleKo})</span>
                )}
              </span>
              {section.showPulse && (
                <span className="w-1.5 h-1.5 rounded-full bg-brand-lime animate-pulse" />
              )}
            </div>

            <div className="space-y-0.5 px-2">
              {section.items.map((item) => {
                const active = pathname === item.href
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    className={cn(
                      'flex items-center justify-between px-3 py-2.5 rounded-xl text-[13px] font-medium transition-colors',
                      active
                        ? 'bg-white/10 text-white'
                        : 'text-slate-400 hover:bg-slate-800 hover:text-white',
                    )}
                  >
                    <div className="flex items-center gap-2.5">
                      <i className={cn(item.icon, 'text-base', active && item.icon.includes('squares-four') ? 'text-brand-lime' : '')} />
                      {item.label}
                    </div>
                    {item.badge && (
                      <span className="min-w-[18px] h-[18px] px-1 rounded-full bg-brand-pink text-white text-[9px] flex items-center justify-center font-bold">
                        {item.badge}
                      </span>
                    )}
                  </Link>
                )
              })}
            </div>
          </div>
        ))}
      </nav>

      {/* User */}
      <div className="p-3 border-t border-slate-800 flex-shrink-0">
        <div className="flex items-center gap-2.5 px-2 py-2 rounded-xl cursor-pointer hover:bg-slate-800 transition-colors">
          <div className="w-9 h-9 rounded-full bg-slate-700 flex items-center justify-center text-white font-bold text-xs flex-shrink-0">
            SA
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-xs font-bold text-white truncate">System Admin</p>
            <p className="text-[10px] text-slate-500 truncate">master@brighteye.com</p>
          </div>
          <i className="ph ph-gear text-slate-500 text-sm" />
        </div>
      </div>
    </aside>
  )
}
