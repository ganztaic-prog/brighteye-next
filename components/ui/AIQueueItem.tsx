'use client'

import { useEffect, useRef, useState } from 'react'
import type { QueueItem } from '@/lib/types'

export function AIQueueItem({ item }: { item: QueueItem }) {
  const [progress, setProgress] = useState(item.progress)

  useEffect(() => {
    const id = setInterval(() => {
      setProgress(p => {
        const next = p + Math.random() * 2.5
        return next >= 100 ? Math.random() * 15 + 5 : next
      })
    }, 2200)
    return () => clearInterval(id)
  }, [])

  return (
    <div className="p-3 rounded-2xl border border-slate-100 bg-slate-50 relative overflow-hidden">
      <div className="flex items-start justify-between mb-2">
        <div className="flex items-center gap-2">
          <div
            className="w-8 h-8 rounded-lg flex items-center justify-center text-[10px] font-bold flex-shrink-0"
            style={{ background: item.avatarBg, color: item.avatarColor }}
          >
            PT
          </div>
          <div>
            <div className="text-xs font-bold text-slate-900">Scan ID: {item.scanId}</div>
            <div className="text-[10px] text-slate-500">{item.hospital} • {item.scanType}</div>
          </div>
        </div>
        <span className="text-xs font-bold text-slate-900">{Math.round(progress)}%</span>
      </div>

      <div className="w-full bg-slate-200 rounded-full h-1.5 overflow-hidden relative">
        <div
          className="h-1.5 rounded-full transition-all duration-700 ease-out"
          style={{ width: `${progress}%`, background: item.barColor }}
        />
        <div
          className="absolute top-0 bottom-0 w-6 bg-white/50 animate-scan-line"
          style={{ filter: 'blur(2px)' }}
        />
      </div>

      <div className="flex items-center gap-1 text-[9px] text-slate-400 mt-1.5">
        <i className="ph ph-spinner animate-spin text-[11px]" />
        {item.statusText}
      </div>
    </div>
  )
}
