"use client"
import { useState, useMemo } from "react"
import type React from "react"
import { Checkbox } from "../atoms/Checkbox"
import { RequestProgressBar } from "./RequestProgressBarForce"

interface RequestTableRowProps {
  request: {
    key: number
    foreignBankName: string
    totalDividends: string
    statusProgress: number
    submissionDate: string
    dividendsCount: number
    status: string
    hasOverclaim: boolean
  }
  isSelected: boolean
  onSelect: () => void
  onView: () => void
  onApprove?: () => void
  onReject?: () => void
  onViewDetails: () => void
  className?: string
  isExpanded: boolean
  onToggleExpand: () => void
}

interface TooltipProps {
  text: string
  children: React.ReactNode
}

function Tooltip({ text, children }: TooltipProps) {
  const [isVisible, setIsVisible] = useState(false)

  return (
    <div
      className="relative inline-block"
      onMouseEnter={() => setIsVisible(true)}
      onMouseLeave={() => setIsVisible(false)}
    >
      {children}
      {isVisible && (
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 text-white text-xs rounded shadow-lg whitespace-nowrap min-w-max z-[9999]">
          {text}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[4px] border-r-[4px] border-t-[4px] border-transparent border-t-slate-900"></div>
        </div>
      )}
    </div>
  )
}

export function RequestTableRow({
  request,
  isSelected,
  onSelect,
  onView,
  onApprove,
  onReject,
  onViewDetails,
  className = "",
  isExpanded,
  onToggleExpand,
}: RequestTableRowProps) {
  const getStatusColor = (status: string) => {
    if (!status) return "bg-slate-100 text-slate-800"
    switch (status.toLowerCase()) {
      case "received":
        return "bg-blue-100 text-blue-800"
      case "approved":
        return "bg-green-100 text-green-800"
      case "forwarded":
        return "bg-purple-100 text-purple-800"
      case "rejected":
        return "bg-red-100 text-red-800"
      case "completed":
        return "bg-emerald-100 text-emerald-800"
      default:
        return "bg-slate-100 text-slate-800"
    }
  }

  const rowBgColor = isSelected ? "bg-blue-50/50" : ""

  const securities = useMemo(() => {
    const allSecurities = [
      { security: "SAP SE", isin: "DE0007164600", nominal: "2,125,000", taxRate: "26.375%", progress: 75 },
      { security: "Siemens AG", isin: "DE0007236101", nominal: "1,898,500", taxRate: "26.375%", progress: 85 },
      { security: "Allianz SE", isin: "DE0008404005", nominal: "1,687,200", taxRate: "26.375%", progress: 95 },
      {
        security: "Deutsche Telekom AG",
        isin: "DE0005557508",
        nominal: "2,156,300",
        taxRate: "26.375%",
        progress: 105,
      },
      { security: "Volkswagen AG", isin: "DE0007664039", nominal: "987,450", taxRate: "26.375%", progress: 60 },
      { security: "Adidas AG", isin: "DE000A1EWWW0", nominal: "1,234,800", taxRate: "26.375%", progress: 92 },
      { security: "BASF SE", isin: "DE000BASF111", nominal: "3,456,900", taxRate: "26.375%", progress: 88 },
      { security: "Bayer AG", isin: "DE000BAY0017", nominal: "2,789,600", taxRate: "26.375%", progress: 45 },
      { security: "BMW AG", isin: "DE0005190003", nominal: "1,567,300", taxRate: "26.375%", progress: 101 },
      { security: "Deutsche Bank AG", isin: "DE0005140008", nominal: "2,345,700", taxRate: "26.375%", progress: 70 },
      { security: "Munich Re", isin: "DE0008430026", nominal: "1,876,200", taxRate: "26.375%", progress: 81 },
      { security: "Merck KGaA", isin: "DE0006599905", nominal: "2,098,400", taxRate: "26.375%", progress: 55 },
    ]
    return allSecurities.slice(0, request.dividendsCount)
  }, [request.dividendsCount])

  const overallColor = useMemo(() => {
    if (securities.some((s) => s.progress > 100)) return "bg-red-500"
    if (securities.some((s) => s.progress >= 80)) return "bg-orange-500"
    return "bg-green-500"
  }, [securities])

  const canApprove = request.status?.toLowerCase() === "received"

  const handleApprove = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onApprove && canApprove) onApprove()
  }

  const handleReject = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onReject) onReject()
  }

  const handleViewDetails = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onViewDetails) onViewDetails()
  }

  return (
    <>
      <tr className={`hover:bg-slate-50/50 transition-colors duration-150 ${rowBgColor} ${className}`}>
        <td className="w-10 px-2 py-2">
          <button
            onClick={onToggleExpand}
            className="w-6 h-6 flex items-center justify-center rounded hover:bg-slate-100 transition-colors"
          >
            {isExpanded ? (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M7.41 7.99991L12 12.5799L16.59 7.99991L18 9.40991L12 15.4099L6 9.40991L7.41 7.99991Z"
                  fill="#556071"
                />
              </svg>
            ) : (
              <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                <path
                  d="M8.29508 16.2948L12.8751 11.7048L8.29508 7.11483L9.70508 5.70483L15.7051 11.7048L9.70508 17.7048L8.29508 16.2948Z"
                  fill="#556071"
                />
              </svg>
            )}
          </button>
        </td>

        <td className="sticky left-0 z-40 bg-white w-40 px-3 py-2 border-r border-slate-200/50">
          <div className="flex items-center gap-1">
            <Checkbox checked={isSelected} onChange={onSelect} />

            <Tooltip text="Open Request Details">
              <button
                onClick={handleViewDetails}
                className="bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors duration-150 flex items-center justify-center w-7 h-7"
              >
                <svg className="h-4 w-4 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </button>
            </Tooltip>

            <Tooltip text={canApprove ? "Approve Request" : "Cannot approve - request not ready"}>
              <button
                onClick={handleApprove}
                disabled={!canApprove}
                className={`rounded-lg transition-colors duration-150 flex items-center justify-center w-7 h-7 ${
                  canApprove
                    ? "bg-green-50 hover:bg-green-100 cursor-pointer"
                    : "bg-gray-100 cursor-not-allowed opacity-50"
                }`}
              >
                <svg
                  className={`h-4 w-4 ${canApprove ? "text-green-600" : "text-gray-400"}`}
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </button>
            </Tooltip>

            <Tooltip text="Reject Request">
              <button
                onClick={handleReject}
                className="bg-red-50 hover:bg-red-100 rounded-lg transition-colors duration-150 flex items-center justify-center w-7 h-7"
              >
                <svg className="h-4 w-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </Tooltip>
          </div>
        </td>

        <td className="px-3 py-2">
          <span className="text-sm font-medium text-slate-900">{request.foreignBankName}</span>
        </td>

        <td className="px-3 py-2">
          <span className="text-sm font-bold text-slate-900">{request.totalDividends}</span>
        </td>

        <td className="px-3 py-2">
          <span className="text-sm text-slate-900">{request.submissionDate}</span>
        </td>

        <td className="px-3 py-2">
          <span className="text-sm text-slate-900">{request.dividendsCount} dividends</span>
        </td>

        <td className="px-3 py-2">
          <span
            className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${getStatusColor(request.status)}`}
          >
            {request.status}
          </span>
        </td>

        <td className="px-3 py-2">
          <RequestProgressBar progress={request.statusProgress} colorOverride={overallColor} />
        </td>
      </tr>

      {isExpanded && (
        <tr className={`${rowBgColor} border-t border-slate-200/50`}>
          <td colSpan={8} className="px-0 py-0">
            <div className="bg-slate-50/50 border-l-4 border-teal-400 mx-4 my-2 rounded-lg">
              <div className="p-4">
                <div className="flex justify-between items-center mb-3">
                  <h4 className="text-sm font-semibold text-slate-800">Dividends in the Request</h4>
                  <span className="text-xs text-slate-600">Showing {securities.length} securities</span>
                </div>
                <div className="space-y-3">
                  {securities.map((dividend, idx) => (
                    <div key={idx} className="flex justify-between items-center py-2 px-3 bg-white rounded border">
                      <div className="flex-1">
                        <span className="font-medium text-sm">{dividend.security}</span>
                        <span className="text-xs text-slate-500 ml-2">({dividend.isin})</span>
                      </div>
                      <div className="flex-shrink-0 text-right mr-4">
                        <div className="font-medium text-sm">{dividend.nominal}</div>
                        <div className="text-xs text-slate-500">Nominal</div>
                      </div>
                      <div className="w-32 flex-shrink-0">
                        <RequestProgressBar progress={dividend.progress} />
                      </div>
                    </div>
                  ))}
                </div>
                <div className="mt-3 pt-3 border-t border-slate-200">
                  <button
                    onClick={() => onViewDetails()}
                    className="text-xs text-blue-600 hover:text-blue-800 font-medium"
                  >
                    View all →
                  </button>
                </div>
              </div>
            </div>
          </td>
        </tr>
      )}
    </>
  )
}
