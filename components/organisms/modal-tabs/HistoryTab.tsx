"use client"

import { Icon } from "../../atoms/Icon"

interface HistoryTabProps {
  selectedReport: any
}

export function HistoryTab({ selectedReport }: HistoryTabProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Icon name="clock" size={16} className="text-slate-600" />
        <h3 className="text-sm font-bold text-slate-800">Audit Trail</h3>
      </div>
      <div className="bg-slate-50/50 border border-slate-200/50 rounded-xl overflow-hidden">
        <div className="divide-y divide-slate-200/50">
          {[
            {
              user: "System",
              timestamp: "2027-06-30 14:30:00",
              action: "Report Created",
              comment: "Initial report generation",
            },
            {
              user: "System",
              timestamp: "2027-06-30 14:31:15",
              action: "Validation Started",
              comment: "Automated validation process initiated",
            },
            {
              user: "System",
              timestamp: "2027-06-30 14:32:45",
              action: "Validation Completed",
              comment: "No errors found - Ready for Approval",
            },
            {
              user: "Priya Sharma",
              timestamp: "2027-06-30 15:15:30",
              action: "Review Started",
              comment: "Manual review initiated",
            },
          ].map((entry, index) => (
            <div key={index} className="p-3 flex items-start gap-3">
              <div className="w-6 h-6 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <Icon name="clock" size={12} className="text-blue-600" />
              </div>
              <div className="flex-1 min-w-0 text-sm">
                <div className="flex items-center gap-2 mb-1">
                  <span className="font-medium text-slate-900">{entry.user}</span>
                  <span className="text-xs text-slate-500">{entry.timestamp}</span>
                </div>
                <div className="text-sm font-medium text-slate-700 mb-1">{entry.action}</div>
                <div className="text-xs text-slate-600">{entry.comment}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
