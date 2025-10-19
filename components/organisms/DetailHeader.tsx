"use client"

interface DetailHeaderProps {
  title: string
  subtitle?: string
  onBack: () => void
  backLabel: string
}

export function DetailHeader({ title, subtitle, onBack, backLabel }: DetailHeaderProps) {
  return (
    <div className="bg-white border-b border-slate-200/50 px-6 py-4">
      <div className="flex items-center justify-between">
        {/* Back Button - Left Side */}
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-slate-600 hover:text-slate-900 transition-colors text-sm font-medium"
        >
          <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
          {backLabel}
        </button>

        {/* Title and Subtitle - Right Side */}
        <div className="text-right">
          <h1 className="text-xl font-semibold text-slate-900">{title}</h1>
          {subtitle && <p className="text-sm text-slate-600 mt-0.5">{subtitle}</p>}
        </div>
      </div>
    </div>
  )
}
