"use client"
import { StatCard } from "../molecules/StatCard"
import { RequestDividendsTable } from "../organisms/RequestDividendsTable"

interface RequestDetailsProps {
  requestId?: string
  onBack: () => void
  onViewSingleReport: (dividend: any) => void
  className?: string
}

export function RequestDetails({
  requestId = "REQ-2027-FR-001",
  onBack,
  onViewSingleReport,
  className = "",
}: RequestDetailsProps) {
  // Mock data for the request
  const requestData = {
    id: requestId,
    foreignBankName: "Foreign Bank AT",
    submissionDate: "2027-06-15",
    totalDividends: "€42,567,890",
    securitiesCount: 7, // Updated to match the actual number of rows in the table
    totalTaxWithheld: "€6,385,184",
    overclaimPercentage: 4,
    deadline: "2027-07-30",
  }

  const handleRequestDocumentation = () => {
    console.log("Request additional documentation")
  }

  const handleExportOverclaimReport = () => {
    // Create a link element and trigger download
    const link = document.createElement("a")
    link.href = "/reports/ForeignBank-service-report.csv"
    link.download = "ForeignBank-service-report.csv"
    document.body.appendChild(link)
    link.click()
    document.body.removeChild(link)
    console.log("Export overclaim report")
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Total Dividends" value={requestData.totalDividends} icon="dollar-sign" variant="info" />
        <StatCard title="Dividends Count" value={requestData.securitiesCount} icon="trending-up" variant="default" />
        <StatCard title="Tax Withheld" value={requestData.totalTaxWithheld} icon="shield" variant="warning" />
        <StatCard
          title="Overclaim Detected"
          value={`${requestData.overclaimPercentage}`}
          icon="alert-triangle"
          variant="danger"
        />
      </div>

      {/* Individual Dividends Table */}
      <RequestDividendsTable onViewSingleReport={onViewSingleReport} />

      {/* Action Buttons */}
      <div className="flex flex-wrap gap-3">
        <button
          onClick={handleRequestDocumentation}
          className="inline-flex items-center px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-lg border border-slate-300 transition-colors"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          Request Documentation
        </button>
        <button
          onClick={handleExportOverclaimReport}
          className="inline-flex items-center px-4 py-2 bg-white hover:bg-slate-50 text-slate-700 text-sm font-medium rounded-lg border border-slate-300 transition-colors"
        >
          <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
            />
          </svg>
          Export Service Report
        </button>
      </div>
    </div>
  )
}
