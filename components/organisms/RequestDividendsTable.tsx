"use client"
import { useState, useMemo } from "react"
import type React from "react"

import { Checkbox } from "../atoms/Checkbox"
import { BulkActionBarDividends } from "../molecules/BulkActionBarDividends"

interface DividendRow {
  key: number
  security: string
  isin: string
  paymentDate: string
  grossAmount: string
  taxRate: string
  taxWithheld: string
  netAmount: string
  reportedPosition: string
  overclaimStatus: string
}

interface RequestDividendsTableProps {
  onViewSingleReport: (dividend: DividendRow) => void
  className?: string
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

export function RequestDividendsTable({ onViewSingleReport, className = "" }: RequestDividendsTableProps) {
  const [selectedDividends, setSelectedDividends] = useState<number[]>([])
  const [showRejectModal, setShowRejectModal] = useState(false)
  const [rejectComment, setRejectComment] = useState("")
  const [rejectingDividend, setRejectingDividend] = useState<DividendRow | null>(null)
  const [isRejectingBulk, setIsRejectingBulk] = useState(false)

  const mockDividends: DividendRow[] = useMemo(
    () => [
      {
        key: 1,
        security: "SAP SE",
        isin: "DE0007164600",
        paymentDate: "2027-05-15",
        grossAmount: "€2,456,780",
        taxRate: "26.375%",
        taxWithheld: "€648,231",
        netAmount: "€1,808,549",
        reportedPosition: "1,000 / 1,000\nReported / Actual",
        overclaimStatus: "Valid",
      },
      {
        key: 2,
        security: "Siemens AG",
        isin: "DE0007236101",
        paymentDate: "2027-05-20",
        grossAmount: "€3,234,567",
        taxRate: "26.375%",
        taxWithheld: "€853,124",
        netAmount: "€2,381,443",
        reportedPosition: "1,500 / 900\nReported / Actual",
        overclaimStatus: "Overclaim",
      },
      {
        key: 3,
        security: "Volkswagen AG",
        isin: "DE0007664039",
        paymentDate: "2027-05-25",
        grossAmount: "€1,876,543",
        taxRate: "26.375%",
        taxWithheld: "€494,938",
        netAmount: "€1,381,605",
        reportedPosition: "2,000 / 800\nReported / Actual",
        overclaimStatus: "Overclaim",
      },
      {
        key: 4,
        security: "BMW AG",
        isin: "DE0005190003",
        paymentDate: "2027-06-01",
        grossAmount: "€2,987,654",
        taxRate: "26.375%",
        taxWithheld: "€788,394",
        netAmount: "€2,199,260",
        reportedPosition: "1,200 / 800\nReported / Actual",
        overclaimStatus: "Overclaim",
      },
      {
        key: 5,
        security: "Deutsche Bank AG",
        isin: "DE0005140008",
        paymentDate: "2027-06-05",
        grossAmount: "€4,123,890",
        taxRate: "26.375%",
        taxWithheld: "€1,087,676",
        netAmount: "€3,036,214",
        reportedPosition: "700 / 800\nReported / Actual",
        overclaimStatus: "Valid",
      },
      {
        key: 6,
        security: "Allianz SE",
        isin: "DE0008404005",
        paymentDate: "2027-06-10",
        grossAmount: "€3,567,234",
        taxRate: "26.375%",
        taxWithheld: "€941,484",
        netAmount: "€2,625,750",
        reportedPosition: "1,800 / 1,200\nReported / Actual",
        overclaimStatus: "Overclaim",
      },
      {
        key: 7,
        security: "BASF SE",
        isin: "DE000BASF111",
        paymentDate: "2027-06-12",
        grossAmount: "€2,234,567",
        taxRate: "26.375%",
        taxWithheld: "€589,622",
        netAmount: "€1,644,945",
        reportedPosition: "600 / 600\nReported / Actual",
        overclaimStatus: "Valid",
      },
    ],
    [],
  )

  const headers = useMemo(
    () => [
      { key: "actions", label: "Actions", className: "sticky left-0 z-30 bg-white border-r border-slate-200/50 w-40" },
      { key: "security", label: "Security" },
      { key: "isin", label: "ISIN" },
      { key: "paymentDate", label: "Payment Date" },
      { key: "grossAmount", label: "Gross Amount" },
      { key: "taxRate", label: "Tax Rate" },
      { key: "taxWithheld", label: "Tax Withheld" },
      { key: "netAmount", label: "Net Amount" },
      { key: "reportedPosition", label: "Reported Position" },
      { key: "overclaimStatus", label: "Overclaim Status" },
    ],
    [],
  )

  const isAllSelected = mockDividends.length > 0 && selectedDividends.length === mockDividends.length
  const isIndeterminate = selectedDividends.length > 0 && selectedDividends.length < mockDividends.length

  const handleSelectAll = (select: boolean) => {
    if (select) {
      setSelectedDividends(mockDividends.map((d) => d.key))
    } else {
      setSelectedDividends([])
    }
  }

  const handleSelectRow = (key: number) => {
    setSelectedDividends((prev) => {
      if (prev.includes(key)) {
        return prev.filter((k) => k !== key)
      } else {
        return [...prev, key]
      }
    })
  }

  const handleApproveIndividual = (dividend: DividendRow) => {
    console.log("Approve individual dividend:", dividend)
  }

  const handleRejectIndividual = (dividend: DividendRow) => {
    setRejectingDividend(dividend)
    setIsRejectingBulk(false)
    setShowRejectModal(true)
  }

  const handleBulkApprove = () => {
    console.log("Bulk approve dividends:", selectedDividends)
    setSelectedDividends([])
  }

  const handleBulkReject = () => {
    setIsRejectingBulk(true)
    setRejectingDividend(null)
    setShowRejectModal(true)
  }

  const handleSubmitReject = () => {
    if (isRejectingBulk) {
      console.log("Bulk reject dividends:", selectedDividends, "with comment:", rejectComment)
      setSelectedDividends([])
    } else if (rejectingDividend) {
      console.log("Reject individual dividend:", rejectingDividend, "with comment:", rejectComment)
    }
    setShowRejectModal(false)
    setRejectComment("")
    setRejectingDividend(null)
    setIsRejectingBulk(false)
  }

  const handleCloseModal = () => {
    setShowRejectModal(false)
    setRejectComment("")
    setRejectingDividend(null)
    setIsRejectingBulk(false)
  }

  const getStatusColor = (status: string) => {
    switch (status.toLowerCase()) {
      case "valid":
        return "bg-green-100 text-green-800"
      case "overclaim":
        return "bg-red-100 text-red-800"
      default:
        return "bg-slate-100 text-slate-800"
    }
  }

  return (
    <div className={`space-y-4 ${className}`}>
      {/* Bulk Action Bar */}
      {selectedDividends.length > 0 && (
        <BulkActionBarDividends
          selectedCount={selectedDividends.length}
          onApprove={handleBulkApprove}
          onReject={handleBulkReject}
        />
      )}

      {/* Table */}
      <div className="bg-white rounded-xl border border-slate-200/50 shadow-sm overflow-hidden">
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
                        <Checkbox checked={isAllSelected} indeterminate={isIndeterminate} onChange={handleSelectAll} />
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
              {mockDividends.map((dividend) => {
                const isSelected = selectedDividends.includes(dividend.key)
                const rowBgColor = isSelected ? "bg-blue-50/50" : ""

                return (
                  <tr
                    key={dividend.key}
                    className={`hover:bg-slate-50/50 transition-colors duration-150 ${rowBgColor}`}
                  >
                    <td className="sticky left-0 z-40 bg-white w-40 px-3 py-2 border-r border-slate-200/50">
                      <div className="flex items-center gap-1">
                        <Checkbox checked={isSelected} onChange={() => handleSelectRow(dividend.key)} />

                        <Tooltip text="View report">
                          <button
                            onClick={() => onViewSingleReport(dividend)}
                            className="bg-blue-50 hover:bg-blue-100 rounded-lg transition-colors duration-150 flex items-center justify-center w-7 h-7"
                          >
                            <svg
                              className="h-4 w-4 text-blue-600"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                              />
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"
                              />
                            </svg>
                          </button>
                        </Tooltip>

                        <Tooltip text="Approve report">
                          <button
                            onClick={() => handleApproveIndividual(dividend)}
                            className="bg-green-50 hover:bg-green-100 rounded-lg transition-colors duration-150 flex items-center justify-center w-7 h-7"
                          >
                            <svg
                              className="h-4 w-4 text-green-600"
                              fill="none"
                              stroke="currentColor"
                              viewBox="0 0 24 24"
                            >
                              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                            </svg>
                          </button>
                        </Tooltip>

                        <Tooltip text="Reject report">
                          <button
                            onClick={() => handleRejectIndividual(dividend)}
                            className="bg-red-50 hover:bg-red-100 rounded-lg transition-colors duration-150 flex items-center justify-center w-7 h-7"
                          >
                            <svg className="h-4 w-4 text-red-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M6 18L18 6M6 6l12 12"
                              />
                            </svg>
                          </button>
                        </Tooltip>
                      </div>
                    </td>

                    <td className="px-3 py-2">
                      <span className="text-sm font-medium text-slate-900">{dividend.security}</span>
                    </td>

                    <td className="px-3 py-2">
                      <span className="text-sm text-slate-600">{dividend.isin}</span>
                    </td>

                    <td className="px-3 py-2">
                      <span className="text-sm text-slate-600">{dividend.paymentDate}</span>
                    </td>

                    <td className="px-3 py-2">
                      <span className="text-sm font-bold text-slate-900">{dividend.grossAmount}</span>
                    </td>

                    <td className="px-3 py-2">
                      <span className="text-sm text-slate-600">{dividend.taxRate}</span>
                    </td>

                    <td className="px-3 py-2">
                      <span className="text-sm text-slate-600">{dividend.taxWithheld}</span>
                    </td>

                    <td className="px-3 py-2">
                      <span className="text-sm font-bold text-slate-900">{dividend.netAmount}</span>
                    </td>

                    <td className="px-3 py-2">
                      <div className="text-sm text-slate-600">
                        {dividend.reportedPosition.split("\n").map((line, index) => (
                          <div key={index} className={index === 1 ? "text-xs text-slate-500" : ""}>
                            {line}
                          </div>
                        ))}
                      </div>
                    </td>

                    <td className="px-3 py-2">
                      <span
                        className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium ${getStatusColor(dividend.overclaimStatus)}`}
                      >
                        {dividend.overclaimStatus}
                      </span>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </div>

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">
              {isRejectingBulk
                ? `Reject ${selectedDividends.length} Reports`
                : `Reject Report - ${rejectingDividend?.security}`}
            </h3>
            <p className="text-sm text-slate-600 mb-4">
              Please provide a reason for rejecting {isRejectingBulk ? "these reports" : "this report"}. This will be
              sent to the foreign bank.
            </p>
            <textarea
              className="w-full border border-slate-300 rounded-lg p-3 mb-4 h-32 focus:outline-none focus:ring-2 focus:ring-blue-500"
              placeholder="Enter your comment here..."
              value={rejectComment}
              onChange={(e) => setRejectComment(e.target.value)}
            ></textarea>
            <div className="flex justify-end gap-3">
              <button
                onClick={handleCloseModal}
                className="px-4 py-2 bg-white border border-slate-300 text-slate-700 rounded-lg hover:bg-slate-50"
              >
                Cancel
              </button>
              <button
                onClick={handleSubmitReject}
                className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700"
                disabled={!rejectComment.trim()}
              >
                {isRejectingBulk ? `Reject ${selectedDividends.length} Reports` : "Reject Report"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
