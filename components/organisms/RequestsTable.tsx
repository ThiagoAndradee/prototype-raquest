"use client"
import { useState, useMemo } from "react"
import { RequestTableRow } from "../molecules/RequestTableRow"
import { Checkbox } from "../atoms/Checkbox"

export interface RequestsTableProps {
  requests?: any[]
  selectedRequests?: number[]
  onSelectAll: (select: boolean) => void
  onSelectRow: (key: number) => void
  onViewRequest: (request: any) => void
  onViewRequestDetails?: (request: any) => void
  onApproveRequest?: (request: any) => void
  onRejectRequest?: (request: any) => void
  className?: string
}

export function RequestsTable({
  requests = [],
  selectedRequests = [],
  onSelectAll,
  onSelectRow,
  onViewRequest,
  onViewRequestDetails,
  onApproveRequest,
  onRejectRequest,
  className = "",
}: RequestsTableProps) {
  const [expandedRows, setExpandedRows] = useState<Set<number>>(new Set())

  const headers = useMemo(
    () => [
      { key: "expand", label: "", className: "w-10" },
      { key: "actions", label: "Actions", className: "sticky left-0 z-30 bg-white border-r border-slate-200/50 w-40" },
      { key: "foreignBankName", label: "Foreign Bank Name" },
      { key: "totalDividends", label: "Total Dividends" },
      { key: "submissionDate", label: "SLA Deadline" },
      { key: "dividendsCount", label: "Number of Dividends" },
      { key: "status", label: "Status" },
      { key: "statusProgress", label: "Allocation" },
    ],
    [],
  )

  const isAllSelected = requests.length > 0 && selectedRequests.length === requests.length
  const isIndeterminate = selectedRequests.length > 0 && selectedRequests.length < requests.length

  const handleToggleExpand = (key: number) => {
    setExpandedRows((prev) => {
      const newSet = new Set(prev)
      if (newSet.has(key)) {
        newSet.delete(key)
      } else {
        newSet.add(key)
      }
      return newSet
    })
  }

  return (
    <div className={`bg-white rounded-xl border border-slate-200/50 shadow-sm overflow-hidden ${className}`}>
      <div className="overflow-x-auto">
        <table className="w-full">
          <thead className="bg-slate-50/50 border-b border-slate-200/50">
            <tr>
              {headers.map((header) => (
                <th
                  key={header.key}
                  className={`px-3 py-3 text-left text-xs font-semibold text-slate-600 uppercase tracking-wider ${
                    header.className || ""
                  }`}
                >
                  {header.key === "actions" ? (
                    <div className="flex items-center gap-2">
                      <Checkbox checked={isAllSelected} indeterminate={isIndeterminate} onChange={onSelectAll} />
                      <span>{header.label}</span>
                    </div>
                  ) : (
                    header.label
                  )}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200/50">
            {requests.map((request) => (
              <RequestTableRow
                key={request.key}
                request={request}
                isSelected={selectedRequests.includes(request.key)}
                onSelect={() => onSelectRow(request.key)}
                onView={() => onViewRequest(request)}
                onViewDetails={() => onViewRequestDetails?.(request)}
                onApprove={() => onApproveRequest?.(request)}
                onReject={() => onRejectRequest?.(request)}
                isExpanded={expandedRows.has(request.key)}
                onToggleExpand={() => handleToggleExpand(request.key)}
              />
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
