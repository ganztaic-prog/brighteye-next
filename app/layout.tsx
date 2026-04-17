import type { Metadata } from 'next'
import './globals.css'

export const metadata: Metadata = {
  title: 'Bright Eye — Command Center',
  description: 'AI-powered ophthalmology platform — Unified Command Center',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko" className="antialiased h-full">
      <head>
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/variable/pretendardvariable.min.css"
        />
        <link
          rel="stylesheet"
          href="https://unpkg.com/@phosphor-icons/web@2.1.1/src/index.css"
        />
      </head>
      <body className="h-full overflow-hidden bg-slate-100">{children}</body>
    </html>
  )
}
