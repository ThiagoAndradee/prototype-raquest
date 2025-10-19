"use client"

import { useState, useMemo, memo } from "react" // Import memo
import { TableRow } from "../molecules/TableRow"

export interface ReportsTableProps {
  reports?: any[]
  selectedReports?: number[]
  data?: any[]
  selectedKeys?: number[]
  onSelectAll: (select: boolean) => void
  onSelectRow: (key: number) => void
  onViewReport: (report: any) => void
  onApproveReport?: (report: any) => void
  onRejectReport?: (report: any) => void
  onEditReport?: (report: any) => void
  userRole?: string
  className?: string
}

function ReportsTableComponent({
  reports,
  selectedReports,
  data,
  selectedKeys,
  onSelectAll,
  onSelectRow,
  onViewReport,
  onApproveReport,
  onRejectReport,
  onEditReport,
  userRole = "",
  className = "",
}: ReportsTableProps) {
  const rows = reports ?? data ?? []
  const selected = selectedReports ?? selectedKeys ?? []

  const [expandedRow, setExpandedRow] = useState<number | null>(null)
  const toggleExpand = (key: number) => setExpandedRow(expandedRow === key ? null : key)

  const allSelected = rows.length > 0 && selected.length === rows.length
  const someSelected = selected.length > 0 && selected.length < rows.length

  const headers = useMemo(() => {
    const baseHeaders = [
      { key: "expand", label: "", className: "w-10" },
      { key: "actions", label: "Actions", className: "sticky left-0 z-30 bg-white border-r border-slate-200/50" },
      { key: "reportingPeriod", label: "Reporting Period" },
      { key: "serialNumber", label: "Serial Number" },
      { key: "receiver", label: "Receiver" },
    ]

    if (!userRole?.includes("Foreign Bank")) {
      baseHeaders.push({ key: "client", label: "Client Name" })
    }

    baseHeaders.push(
      { key: "clientType", label: "BO Type" },
      { key: "boName", label: "BO Name" },
      { key: "reportType", label: "Report Type" },
      {
        key: "taxResidency",
        label:
          userRole?.toLowerCase().includes("foreign") || userRole?.toLowerCase().includes("intermediary")
            ? "Residency"
            : "Country",
      },
      { key: "state", label: "Processing State" },
      { key: "isin", label: "ISIN Code" },
      { key: "payDate", label: "Payment Date" },
      { key: "nominal", label: "Nominal" },
      { key: "depotType", label: "Depot Type" },
      { key: "slaStatus", label: "SLA Status" },
      { key: "financialInstitution", label: "Financial Institution" },
    )

    return baseHeaders
  }, [userRole])

  return (
    <div className={`bg-white border border-slate-200 rounded-xl overflow-hidden shadow-sm ${className}`}>
      <div className="overflow-x-auto max-h-[70vh]">
        <table className="w-full text-sm">
          <thead className="bg-slate-50/90 backdrop-blur-sm border-b border-slate-200/50 sticky top-0 z-40">
            <tr className="text-xs font-medium text-slate-600 uppercase">
              {headers.map((h) => (
                <th key={h.key} className={`px-3 py-3 text-left bg-slate-50/90 backdrop-blur-sm ${h.className ?? ""}`}>
                  {h.key === "actions" ? (
                    <div className="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={allSelected}
                        ref={(el) => {
                          if (el) el.indeterminate = someSelected
                        }}
                        onChange={(e) => onSelectAll(e.target.checked)}
                        className="h-4 w-4 rounded border-slate-300 text-slate-600 focus:ring-0"
                      />
                      {h.label}
                    </div>
                  ) : (
                    h.label
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/50">
            {rows.map((report, index) => (
              <TableRow
                key={report.key}
                report={report}
                index={index}
                isSelected={selected.includes(report.key)}
                onSelect={() => onSelectRow(report.key)}
                onView={() => onViewReport(report)}
                onApprove={onApproveReport && (() => onApproveReport(report))}
                onReject={onRejectReport && (() => onRejectReport(report))}
                onEdit={onEditReport && (() => onEditReport(report))}
                isExpanded={expandedRow === report.key}
                onToggleExpand={() => toggleExpand(report.key)}
                userRole={userRole}
              />
            ))}
          </tbody>
        </table>
      </div>
      {rows.length === 0 && <div className="py-12 text-center text-slate-500">No reports found</div>}
    </div>
  )
}

export const ReportsTable = memo(ReportsTableComponent)
