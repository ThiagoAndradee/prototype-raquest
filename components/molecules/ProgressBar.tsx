"use client"

interface ProgressBarProps {
  total: number
  approved: number
  pending: number
  issues: number
  className?: string
}

export function ProgressBar({ total, approved, pending, issues, className = "" }: ProgressBarProps) {
  const approvedPercentage = (approved / total) * 100
  const pendingPercentage = (pending / total) * 100
  const issuesPercentage = (issues / total) * 100

  return (
    <div className={`space-y-3 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-semibold text-slate-700">Report Status Overview</h3>
        <span className="text-xs text-slate-500">{total.toLocaleString()} total reports</span>
      </div>

      <div className="w-full bg-slate-200 rounded-full h-3 overflow-hidden">
        <div className="h-full flex">
          <div
            className="bg-gradient-to-r from-emerald-500 to-emerald-600 transition-all duration-500 hover:from-emerald-600 hover:to-emerald-700"
            style={{ width: `${approvedPercentage}%` }}
            title={`${approved.toLocaleString()} approved (${approvedPercentage.toFixed(1)}%)`}
          />
          <div
            className="bg-gradient-to-r from-amber-500 to-amber-600 transition-all duration-500 hover:from-amber-600 hover:to-amber-700"
            style={{ width: `${pendingPercentage}%` }}
            title={`${pending.toLocaleString()} pending (${pendingPercentage.toFixed(1)}%)`}
          />
          <div
            className="bg-gradient-to-r from-red-500 to-red-600 transition-all duration-500 hover:from-red-600 hover:to-red-700"
            style={{ width: `${issuesPercentage}%` }}
            title={`${issues.toLocaleString()} issues (${issuesPercentage.toFixed(1)}%)`}
          />
        </div>
      </div>

      <div className="flex items-center justify-between text-xs">
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-gradient-to-r from-emerald-500 to-emerald-600 rounded-full"></div>
            <span className="text-slate-600">Approved ({approvedPercentage.toFixed(1)}%)</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-gradient-to-r from-amber-500 to-amber-600 rounded-full"></div>
            <span className="text-slate-600">Pending ({pendingPercentage.toFixed(1)}%)</span>
          </div>
          <div className="flex items-center gap-1">
            <div className="w-3 h-3 bg-gradient-to-r from-red-500 to-red-600 rounded-full"></div>
            <span className="text-slate-600">Issues ({issuesPercentage.toFixed(1)}%)</span>
          </div>
        </div>
      </div>
    </div>
  )
}
