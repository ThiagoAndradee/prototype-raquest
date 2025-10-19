"use client"

interface KPIsGridProps {
  kpis: {
    total: number
    approved: number
    pending: number
    processing: number
    issues: number
    totalVolume: number
    slaComplianceRate: string
    validationScore: string
    approvalRate: string
  }
}

export function KPIsGrid({ kpis }: KPIsGridProps) {
  // Format volume as currency
  const formatVolume = (volume: number) => {
    if (volume >= 1000000) {
      return `€${(volume / 1000000).toFixed(1)}M`
    }
    if (volume >= 1000) {
      return `€${(volume / 1000).toFixed(1)}K`
    }
    return `€${volume.toFixed(0)}`
  }

  return (
    <div className="flex gap-4">
      {/* Left side - 4 detailed cards */}
      <div className="flex gap-4" style={{ width: "60%" }}>
        {/* Total Reports */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 flex-1">
          <div className="text-2xl font-bold text-slate-800">{kpis.total}</div>
          <div className="text-sm text-slate-600 mb-2">Total Reports</div>
          <div className="text-xs text-emerald-600 font-medium">12% vs last month</div>
        </div>

        {/* Reports with Issues */}
        <div className="bg-red-50 border border-red-200 rounded-xl p-4 flex-1">
          <div className="text-2xl font-bold text-slate-800">{kpis.issues}</div>
          <div className="text-sm text-slate-600 mb-2">Reports with Issues</div>
          <div className="text-xs text-red-600 font-medium">8% vs last month</div>
        </div>

        {/* Approved Reports */}
        <div className="bg-emerald-50 border border-emerald-200 rounded-xl p-4 flex-1">
          <div className="text-2xl font-bold text-slate-800">{kpis.approved}</div>
          <div className="text-sm text-slate-600 mb-2">Approved Reports</div>
          <div className="text-xs text-emerald-600 font-medium">15% vs last month</div>
        </div>

        {/* Processing Rate */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 flex-1">
          <div className="text-2xl font-bold text-slate-800">
            {kpis.total > 0 ? ((kpis.processing / kpis.total) * 100).toFixed(1) : "0.0"}%
          </div>
          <div className="text-sm text-slate-600 mb-2">Processing Rate</div>
          <div className="text-xs text-slate-500 font-medium">5% vs last month</div>
        </div>
      </div>

      {/* Right side - 3 main metrics */}
      <div
        className="bg-white border border-slate-200 rounded-xl p-6 flex items-center justify-between"
        style={{ width: "40%" }}
      >
        <div className="text-center">
          <div className="text-2xl font-bold text-emerald-600">{formatVolume(kpis.totalVolume)}</div>
          <div className="text-sm text-slate-600">Total Volume</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-emerald-600">{kpis.slaComplianceRate}%</div>
          <div className="text-sm text-slate-600">SLA Compliance</div>
        </div>
        <div className="text-center">
          <div className="text-2xl font-bold text-blue-600">{kpis.validationScore}%</div>
          <div className="text-sm text-slate-600">Validation Score</div>
        </div>
      </div>
    </div>
  )
}
