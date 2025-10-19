"use client"
import { Button } from "../../atoms/Button"

interface ComplianceSectionProps {
  kpis: {
    slaComplianceRate: string
    validationScore: string
    approvalRate: string
  }
}

export function ComplianceSection({ kpis }: ComplianceSectionProps) {
  return (
    <>
      <div className="flex gap-4">
        {/* Upcoming Deadlines - 55% */}
        <div className="bg-white border border-slate-200 rounded-xl p-4 md:p-6" style={{ width: "55%" }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-slate-800 text-sm">Upcoming Deadlines</h3>
            <button className="flex items-center gap-2 text-sm text-blue-600 hover:text-blue-700 font-medium">
              See missing reports
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4">
                <path d="M8.59 16.59L13.17 12 8.59 7.41 10 6l6 6-6 6-1.41-1.41z" />
              </svg>
            </button>
          </div>
          <div className="space-y-0 divide-y divide-slate-100">
            {[
              {
                jurisdiction: "Reporting Februar 2027",
                reports: 15,
                progress: 66.9,
                date: "Mar 10",
                urgent: false,
                color: "bg-emerald-500",
              },
              {
                jurisdiction: "Annual Reporting",
                reports: 8,
                progress: 33.8,
                date: "Mar 10",
                urgent: false,
                color: "bg-blue-500",
              },
              {
                jurisdiction: "Citibank Request",
                reports: 12,
                progress: 33.8,
                date: "April 31",
                urgent: false,
                color: "bg-purple-500",
              },
            ].map((deadline, index) => (
              <div key={index} className="py-3 first:pt-0 last:pb-0">
                <div className="flex items-center justify-between mb-2">
                  <div>
                    <div className={`text-sm font-medium ${deadline.urgent ? "text-red-800" : "text-slate-800"}`}>
                      {deadline.jurisdiction}
                    </div>
                    <div className="text-xs text-slate-600">{deadline.reports} reports</div>
                  </div>
                  <div className={`text-sm font-medium ${deadline.urgent ? "text-red-600" : "text-slate-600"}`}>
                    {deadline.date}
                  </div>
                </div>
                {/* Progress Bar */}
                <div className="flex items-center gap-2">
                  <div className="flex-1 bg-slate-100 rounded-full h-2">
                    <div className={`h-2 rounded-full ${deadline.color}`} style={{ width: `${deadline.progress}%` }} />
                  </div>
                  <span className="text-xs text-slate-600 font-medium">{deadline.progress}%</span>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Activity - 45% */}
        <div className="bg-white border border-slate-200 rounded-xl overflow-hidden" style={{ width: "45%" }}>
          <div className="px-4 py-3 border-b border-slate-200 bg-slate-50">
            <div className="flex items-center justify-between">
              <h3 className="font-semibold text-slate-800 text-sm">Recent Activity</h3>
              <Button size="small" variant="secondary">
                View All
              </Button>
            </div>
          </div>
          <div className="divide-y divide-slate-200 max-h-80 overflow-y-auto">
            {[
              {
                action: "Report Approved",
                description: "Report #RPT-2027-001234 approved by BZSt",
                time: "2 hours ago",
                type: "success",
              },
              {
                action: "New Report Created",
                description: "Report #RPT-2027-001235 for Apple Inc. dividend",
                time: "4 hours ago",
                type: "info",
                icon: "file-plus",
              },
              {
                action: "Validation Warning",
                description: "Report #RPT-2027-001236 has validation warnings",
                time: "6 hours ago",
                type: "warning",
                icon: "warning",
              },
              {
                action: "Data Import Completed",
                description: "Successfully imported 45 new records",
                time: "1 day ago",
                type: "success",
              },
              {
                action: "SLA Alert",
                description: "3 reports approaching deadline",
                time: "1 day ago",
                type: "warning",
                icon: "time",
              },
            ].map((activity, index) => (
              <div key={index} className="p-4 flex items-start gap-3">
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 ${
                    activity.type === "success"
                      ? "bg-green-100"
                      : activity.type === "warning"
                        ? "bg-yellow-100"
                        : "bg-blue-100"
                  }`}
                >
                  {activity.icon === "file-plus" ? (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-blue-600">
                      <path d="M14 2H6c-1.1 0-1.99.9-1.99 2L4 20c0 1.1.89 2 2 2h12c1.1 0 2-.9 2-2V8l-6-6zm2 16H8v-2h8v2zm0-4H8v-2h8v2zm-3-5V3.5L18.5 9H13z" />
                    </svg>
                  ) : activity.icon === "warning" ? (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-yellow-600">
                      <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
                    </svg>
                  ) : activity.icon === "time" ? (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-yellow-600">
                      <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
                      <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
                    </svg>
                  ) : activity.type === "success" ? (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-green-600">
                      <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
                    </svg>
                  ) : (
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-blue-600">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z" />
                    </svg>
                  )}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="font-medium text-slate-800 text-sm">{activity.action}</div>
                  <div className="text-slate-600 text-xs mt-1">{activity.description}</div>
                  <div className="text-slate-400 text-xs mt-1">{activity.time}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Insights Section - Moved below the 2 cards */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 md:p-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Insights</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-3">
          <div className="flex items-start gap-3 p-3 bg-red-50 border border-red-200 rounded-lg">
            <div className="w-4 h-4 mt-0.5 flex-shrink-0">
              <svg viewBox="0 0 24 24" fill="currentColor" className="text-red-600">
                <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-medium text-red-800">15 reports expire in 48h</div>
              <div className="text-xs text-red-600">BZSt deadline approaching</div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
            <div className="w-4 h-4 mt-0.5 flex-shrink-0">
              <svg viewBox="0 0 24 24" fill="currentColor" className="text-yellow-600">
                <path d="M11.99 2C6.47 2 2 6.48 2 12s4.47 10 9.99 10C17.52 22 22 17.52 22 12S17.52 2 11.99 2zM12 20c-4.42 0-8-3.58-8-8s3.58-8 8-8 8 3.58 8 8-3.58 8-8 8z" />
                <path d="M12.5 7H11v6l5.25 3.15.75-1.23-4.5-2.67z" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-medium text-yellow-800">8 reports at SLA risk</div>
              <div className="text-xs text-yellow-600">Deutsche Bank submissions</div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-blue-50 border border-blue-200 rounded-lg">
            <div className="w-4 h-4 mt-0.5 flex-shrink-0">
              <svg viewBox="0 0 24 24" fill="currentColor" className="text-blue-600">
                <path d="M16 6l2.29 2.29-4.88 4.88-4-4L2 16.59 3.41 18l6-6 4 4 6.3-6.29L22 12V6z" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-medium text-blue-800">Report amounts spiked by 40%</div>
              <div className="text-xs text-blue-600">Compared to the previous month</div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-green-50 border border-green-200 rounded-lg">
            <div className="w-4 h-4 mt-0.5 flex-shrink-0">
              <svg viewBox="0 0 24 24" fill="currentColor" className="text-green-600">
                <path d="M9 16.17L4.83 12l-1.42 1.41L9 19 21 7l-1.41-1.41z" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-medium text-green-800">100% of Liechtenstein reports approved</div>
              <div className="text-xs text-green-600">All client reports automatically approved</div>
            </div>
          </div>
          <div className="flex items-start gap-3 p-3 bg-amber-50 border border-amber-200 rounded-lg">
            <div className="w-4 h-4 mt-0.5 flex-shrink-0">
              <svg viewBox="0 0 24 24" fill="currentColor" className="text-amber-600">
                <path d="M1 21h22L12 2 1 21zm12-3h-2v-2h2v2zm0-4h-2v-4h2v4z" />
              </svg>
            </div>
            <div>
              <div className="text-sm font-medium text-amber-800">Different Bank SE reports</div>
              <div className="text-xs text-amber-600">More often faulty than other banks</div>
            </div>
          </div>
        </div>
      </div>
    </>
  )
}
