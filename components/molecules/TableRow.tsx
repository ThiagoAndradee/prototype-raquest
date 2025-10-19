"use client"

import type React from "react"
import { useState, memo } from "react"
import { Checkbox } from "../atoms/Checkbox"
import { Icon } from "../atoms/Icon"
import { Badge } from "../atoms/Badge"
import { InfoItem } from "./InfoItem"
import { ChevronRight, ChevronDown } from "lucide-react"

interface TableRowProps {
  report: {
    key: number
    serialNumber: string
    financialInstitution: string
    receiver: string
    client: string
    clientType: string
    boName?: string
    reportType: string
    reportingPeriod: string
    taxResidency: string
    state: string
    validationState: "Valid" | "Warning" | "Error"
    payDate: string
    isin: string
    nominal: string
    depotType: string
    claimStatus?: string
    slaStatus: "on-time" | "at-risk" | "overdue"
    processingState?: string
    taxRate?: string
    tenant?: string
  }
  index?: number
  isSelected: boolean
  onSelect: () => void
  onView: () => void
  onApprove?: () => void
  onReject?: () => void
  onEdit?: () => void
  userRole?: string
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
        <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 text-white text-xs rounded shadow-lg whitespace-nowrap min-w-max z-50">
          {text}
          <div className="absolute top-full left-1/2 transform -translate-x-1/2 w-0 h-0 border-l-[4px] border-r-[4px] border-t-[4px] border-transparent border-t-slate-900"></div>
        </div>
      )}
    </div>
  )
}

function TableRowComponent({
  report: data,
  index,
  isSelected,
  onSelect,
  onView,
  onApprove,
  onReject,
  onEdit,
  userRole = "",
  className = "",
  isExpanded,
  onToggleExpand,
}: TableRowProps) {
  const getStatusColor = (status: string) => {
    switch (status?.toLowerCase()) {
      case "approved":
        return "bg-emerald-100 text-emerald-700 border-emerald-200"
      case "rejected":
        return "bg-red-100 text-red-700 border-red-200"
      case "ready for approval":
      case "ready for review":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "created":
        return "bg-slate-100 text-slate-700 border-slate-200"
      case "under review":
        return "bg-amber-100 text-amber-700 border-amber-200"
      case "draft":
        return "bg-gray-100 text-gray-700 border-gray-200"
      default:
        return "bg-slate-100 text-slate-700 border-slate-200"
    }
  }

  const getSLAColor = (status: string) => {
    switch (status) {
      case "on-time":
        return "bg-emerald-100 text-emerald-700 border-emerald-200"
      case "at-risk":
        return "bg-amber-100 text-amber-700 border-amber-200"
      case "overdue":
        return "bg-red-100 text-red-700 border-red-200"
      default:
        return "bg-slate-100 text-slate-700 border-slate-200"
    }
  }

  const getSLAText = (status: string) => {
    switch (status) {
      case "on-time":
        return "OK"
      case "at-risk":
        return "Risk"
      case "overdue":
        return "Late"
      default:
        return "?"
    }
  }

  const getClientTypeEmoji = (type: string) => {
    switch (type) {
      case "Natural Person":
        return "👤"
      case "Legal Entity":
        return "🏢"
      case "Fund":
        return "💼"
      case "Trust":
        return "🏛️"
      case "Intermediary":
        return "🔄"
      case "Royalty":
        return "👑"
      case "Foreign":
        return "🌍"
      default:
        return "❓"
    }
  }

  const getReportTypeColor = (type: string) => {
    switch (type) {
      case "CRS":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "FATCA":
        return "bg-purple-100 text-purple-700 border-purple-200"
      case "DAC6":
        return "bg-green-100 text-green-700 border-green-200"
      case "QI":
        return "bg-orange-100 text-orange-700 border-orange-200"
      case "EOIR":
        return "bg-pink-100 text-pink-700 border-pink-200"
      case "MT103":
        return "bg-blue-100 text-blue-700 border-blue-200"
      case "MT202":
        return "bg-purple-100 text-purple-700 border-purple-200"
      case "MT940":
        return "bg-green-100 text-green-700 border-green-200"
      case "MT950":
        return "bg-orange-100 text-orange-700 border-orange-200"
      case "MT535":
        return "bg-pink-100 text-pink-700 border-pink-200"
      case "MT564":
        return "bg-indigo-100 text-indigo-700 border-indigo-200"
      case "MT13":
      case "MT12":
      case "MT11":
        return "bg-teal-100 text-teal-700 border-teal-200"
      default:
        return "bg-slate-100 text-slate-700 border-slate-200"
    }
  }

  const getDepotColor = (type: string) => {
    switch (type) {
      case "A-Depot":
        return "bg-emerald-100 text-emerald-700 border-emerald-200"
      case "B-Depot":
        return "bg-amber-100 text-amber-700 border-amber-200"
      default:
        return "bg-slate-100 text-slate-700 border-slate-200"
    }
  }

  const canApproveReject =
    data.state?.toLowerCase().includes("approval") || data.state?.toLowerCase().includes("review")

  const handleApprove = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onApprove && canApproveReject) onApprove()
  }

  const handleReject = (e: React.MouseEvent) => {
    e.stopPropagation()
    if (onReject && canApproveReject) onReject()
  }

  const rowBgColor =
    data?.claimStatus === "overclaiming"
      ? "bg-red-50 border-l-4 border-red-400"
      : isSelected
        ? "bg-blue-50"
        : index % 2 === 0
          ? "bg-white"
          : "bg-slate-50/30"

  const formatNominal = (nominal: string) => {
    if (!nominal) return "0"
    const number = Number.parseFloat(nominal.replace(/€\s?/, "").trim())
    return isNaN(number) ? "0" : number.toLocaleString("de-DE")
  }

  const formatPaymentDate = (payDate: string) => {
    if (!payDate) return "N/A"
    if (payDate.includes("-") && payDate.length === 10) {
      return payDate.substring(5)
    }
    return payDate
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
              <ChevronDown size={16} className="text-slate-500" />
            ) : (
              <ChevronRight size={16} className="text-slate-500" />
            )}
          </button>
        </td>

        <td className="sticky left-0 z-20 bg-white w-40 px-3 py-2 border-r border-slate-200/50">
          <div className="flex items-center gap-1">
            <Checkbox checked={isSelected} onChange={() => onSelect()} />
            <Tooltip text="View Details">
              <button
                onClick={onView}
                className="bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors duration-150 flex items-center justify-center w-7 h-7"
              >
                <Icon name="eye" size={16} className="text-blue-600" />
              </button>
            </Tooltip>
            <Tooltip text={canApproveReject ? "Approve Report" : "Cannot approve - report not ready"}>
              <button
                onClick={handleApprove}
                disabled={!canApproveReject}
                className={`rounded-lg transition-colors duration-150 flex items-center justify-center w-7 h-7 ${
                  canApproveReject
                    ? "bg-green-50 hover:bg-green-100 cursor-pointer"
                    : "bg-gray-100 cursor-not-allowed opacity-50"
                }`}
              >
                <Icon name="check" size={16} className={canApproveReject ? "text-green-600" : "text-gray-400"} />
              </button>
            </Tooltip>
            <Tooltip text={canApproveReject ? "Reject Report" : "Cannot reject - report not ready"}>
              <button
                onClick={handleReject}
                disabled={!canApproveReject}
                className={`rounded-lg transition-colors duration-150 flex items-center justify-center w-7 h-7 ${
                  canApproveReject
                    ? "bg-red-50 hover:bg-red-100 cursor-pointer"
                    : "bg-gray-100 cursor-not-allowed opacity-50"
                }`}
              >
                <Icon name="x" size={16} className={canApproveReject ? "text-red-600" : "text-gray-400"} />
              </button>
            </Tooltip>
          </div>
        </td>

        <td className="px-3 py-2">
          <div className="text-sm font-bold text-slate-900 bg-blue-50 px-2 py-1 rounded border border-blue-200 whitespace-nowrap">
            {data.reportingPeriod}
          </div>
        </td>

        <td className="px-3 py-2">
          <span className="text-xs font-mono font-medium text-slate-900">{data.serialNumber}</span>
        </td>

        <td className="px-3 py-2">
          <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200 whitespace-nowrap">
            {data.receiver}
          </span>
        </td>

        {!userRole?.includes("Foreign Bank") && (
          <td className="px-3 py-2 border-r border-slate-200/50">
            <div className="text-sm text-slate-900 font-medium truncate">{data.client}</div>
          </td>
        )}

        <td className="px-3 py-2">
          <div className="flex items-center gap-2">
            <span className="text-lg" title={data.clientType}>
              {getClientTypeEmoji(data.clientType)}
            </span>
            <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-purple-100 text-purple-700 border border-purple-200 truncate">
              {data.clientType.replace(" ", "")}
            </span>
          </div>
        </td>

        <td className="px-3 py-2">
          <div className="text-sm text-slate-900 font-medium truncate" title={data.boName}>
            {data.boName || "-"}
          </div>
        </td>

        <td className="px-3 py-2 border-r border-slate-200/50">
          <span
            className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium border ${getReportTypeColor(
              data.reportType,
            )}`}
          >
            {data.reportType}
          </span>
        </td>

        <td className="px-3 py-2">
          <span className="inline-flex items-center px-2 py-1 rounded text-xs font-medium bg-slate-100 text-slate-700 border border-slate-200">
            {data.taxResidency}
          </span>
        </td>

        <td className="px-3 py-2">
          <Tooltip text={`Report status: ${data.state}`}>
            <span
              className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium border ${getStatusColor(
                data.state,
              )} truncate`}
            >
              {data.state}
            </span>
          </Tooltip>
        </td>

        <td className="px-4 py-2 border-r border-slate-200/50">
          <span className="text-xs font-mono text-slate-900 font-medium" title={data.isin}>
            {data.isin}
          </span>
        </td>

        <td className="px-3 py-2">
          <div className="text-xs text-slate-900 font-medium">{formatPaymentDate(data.payDate)}</div>
        </td>

        <td className="px-3 py-2 text-right">
          <span className="text-xs text-slate-900 font-medium font-mono">{formatNominal(data.nominal)}</span>
        </td>

        <td className="px-3 py-2">
          <span
            className={`inline-flex items-center px-1 py-1 rounded text-xs font-medium border ${getDepotColor(
              data.depotType,
            )} w-6 h-6 justify-center`}
          >
            {data.depotType.charAt(0)}
          </span>
        </td>

        <td className="px-3 py-2">
          <Tooltip text={`SLA: ${data.slaStatus}`}>
            <span
              className={`inline-flex items-center px-1 py-1 rounded text-xs font-medium border ${getSLAColor(
                data.slaStatus,
              )} w-10 justify-center`}
            >
              {getSLAText(data.slaStatus)}
            </span>
          </Tooltip>
        </td>

        <td className="px-3 py-2">
          <div className="text-xs text-slate-600 truncate" title={data.financialInstitution}>
            {data.financialInstitution || "-"}
          </div>
        </td>
      </tr>

      {isExpanded && (
        <tr className={`${rowBgColor} border-t border-slate-200/50`}>
          <td colSpan={!userRole?.includes("Foreign Bank") ? 17 : 16} className="px-0 py-0">
            <div className="bg-slate-50/50 border-l-4 border-teal-400 mx-4 my-2 rounded-lg">
              <div className="p-4">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                      <Icon name="info" size={14} className="text-teal-600" />
                      Additional Details
                    </h4>
                    <div className="space-y-2 text-sm">
                      <InfoItem label="Tax Rate" value={data.taxRate || "N/A"} />
                      <InfoItem label="Tenant" value={data.tenant || "N/A"} />
                      <InfoItem label="Full Serial" value={data.serialNumber} />
                      <InfoItem label="BO Name" value={data.boName || "N/A"} />
                      <InfoItem
                        label="Validation State"
                        value={
                          <Badge
                            variant={
                              data.validationState === "Valid"
                                ? "success"
                                : data.validationState === "Warning"
                                  ? "warning"
                                  : "danger"
                            }
                          >
                            {data.validationState}
                          </Badge>
                        }
                      />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                      <Icon name="dollar-sign" size={14} className="text-teal-600" />
                      Financial Information
                    </h4>
                    <div className="space-y-2 text-sm">
                      <InfoItem label="Full Nominal" value={`${formatNominal(data.nominal)}`} />
                      <InfoItem label="Currency" value="EUR" />
                    </div>
                  </div>
                  <div className="space-y-3">
                    <h4 className="text-sm font-semibold text-slate-800 flex items-center gap-2">
                      <Icon name="shield" size={14} className="text-teal-600" />
                      Compliance & Risk
                    </h4>
                    <div className="space-y-2 text-sm">
                      <InfoItem
                        label="SLA Status"
                        value={
                          <Badge
                            variant={
                              data.slaStatus === "on-time"
                                ? "success"
                                : data.slaStatus === "at-risk"
                                  ? "warning"
                                  : "danger"
                            }
                          >
                            {data.slaStatus}
                          </Badge>
                        }
                      />
                      {data.claimStatus && (
                        <InfoItem label="Claim Status" value={<Badge variant="danger">Overclaiming</Badge>} />
                      )}
                      <InfoItem label="Last Updated" value="2027-06-30 14:30" />
                      <InfoItem label="Created By" value="System" />
                    </div>
                  </div>
                </div>
                <div className="mt-4 pt-4 border-t border-slate-200/50 flex gap-2">
                  <button
                    onClick={onView}
                    className="px-3 py-1.5 bg-teal-50 text-teal-700 border border-teal-200 rounded-lg text-xs font-medium hover:bg-teal-100 transition-colors flex items-center gap-1"
                  >
                    <Icon name="eye" size={12} />
                    View Full Details
                  </button>
                  <button className="px-3 py-1.5 bg-slate-50 text-slate-700 border border-slate-200 rounded-lg text-xs font-medium hover:bg-slate-100 transition-colors flex items-center gap-1">
                    <Icon name="download" size={12} />
                    Export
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

export const TableRow = memo(TableRowComponent)
