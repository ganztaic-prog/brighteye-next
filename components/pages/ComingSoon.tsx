interface ComingSoonProps {
  title: string
  icon: string
  description: string
}

export function ComingSoon({ title, icon, description }: ComingSoonProps) {
  return (
    <div className="flex flex-col items-center justify-center min-h-[420px] text-center px-8">
      <div className="w-20 h-20 rounded-3xl bg-brand-dark flex items-center justify-center mb-5 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-lime opacity-5" />
        <i className={`${icon} text-4xl text-brand-lime relative z-10`} />
      </div>
      <div className="text-2xl font-black text-slate-900 mb-3">{title}</div>
      <p className="text-sm text-slate-500 max-w-md leading-relaxed mb-8">{description}</p>
      <div className="flex gap-3">
        <button className="px-5 py-2.5 bg-brand-lime text-brand-dark font-bold text-sm rounded-xl hover:bg-brand-limeHover transition-colors">
          Request Early Access
        </button>
        <button className="px-5 py-2.5 bg-white border border-slate-200 text-slate-700 font-bold text-sm rounded-xl hover:bg-slate-50 transition-colors">
          View Roadmap
        </button>
      </div>
    </div>
  )
}
