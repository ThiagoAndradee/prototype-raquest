"use client"
import { StatCard } from "../molecules/StatCard"
import { Modal } from "../organisms/Modal"
import { Button } from "../atoms/Button"
import { BulkActionBar } from "../molecules/BulkActionBar"

// Import all modal tab components
import { OverviewTab } from "../organisms/modal-tabs/OverviewTab"
import { OwnershipTab } from "../organisms/modal-tabs/OwnershipTab"
import { IncomeTab } from "../organisms/modal-tabs/IncomeTab"
import { TransactionsTab } from "../organisms/modal-tabs/TransactionsTab"
import { Transactions } from "../organisms/modal-tabs/Transactions"
import { TaxCertificateTab } from "../organisms/modal-tabs/TaxCertificateTab"
import { HoldingsTab } from "../organisms/modal-tabs/HoldingsTab"
import { HistoryTab } from "../organisms/modal-tabs/HistoryTab"
import { TransmissionLogsTab } from "../organisms/modal-tabs/TransmissionLogsTab"
import { XmlViewTab } from "../organisms/modal-tabs/XmlViewTab"
import { ValidationTab } from "../organisms/modal-tabs/ValidationTab"
import { useState } from "react"

interface SingleReportProps {
  dividendData?: {
    key: number
    germanCompany: string
    isin: string
    paymentDate: string
    grossAmount: string
    taxRate: string
    taxWithheld: string
    netAmount: string
    reportedPosition: number
    actualPosition: number
    overclaimStatus: string
  }
  onBack: () => void
  className?: string
}

export function SingleReport({ dividendData, onBack, className = "" }: SingleReportProps) {
  // Mock data for individual investors with business rules applied
  const mockInvestors = [
    {
      id: "INV-001",
      name: "Jean-Pierre Dubois",
      nationality: "French",
      taxId: "FR1234567890",
      position: 150,
      grossDividend: "€36,840",
      taxWithheld: "€9,717",
      netDividend: "€27,123",
      status: "Pending",
      hasOverclaim: true,
      reportType: "MT-11",
      reportingPeriod: "2027-Q2",
      serialNumber: "RPT-2027-001",
    },
    {
      id: "INV-002",
      name: "Marie Leclerc",
      nationality: "French",
      taxId: "FR2345678901",
      position: 200,
      grossDividend: "€49,120",
      taxWithheld: "€12,956",
      netDividend: "€36,164",
      status: "Valid",
      hasOverclaim: false,
      reportType: "MT-12",
      reportingPeriod: "2027-Q2",
      serialNumber: "RPT-2027-002",
    },
    {
      id: "INV-003",
      name: "Antoine Moreau",
      nationality: "French",
      taxId: "FR3456789012",
      position: 300,
      grossDividend: "€73,680",
      taxWithheld: "€19,434",
      netDividend: "€54,246",
      status: "Pending",
      hasOverclaim: true,
      reportType: "MT-13",
      reportingPeriod: "2027-Q2",
      serialNumber: "RPT-2027-003",
    },
    {
      id: "INV-004",
      name: "Sophie Bernard",
      nationality: "French",
      taxId: "FR4567890123",
      position: 100,
      grossDividend: "€24,560",
      taxWithheld: "€6,478",
      netDividend: "€18,082",
      status: "Pending",
      hasOverclaim: true,
      reportType: "MT-11",
      reportingPeriod: "2027-Q2",
      serialNumber: "RPT-2027-004",
    },
    {
      id: "INV-005",
      name: "Pierre Rousseau",
      nationality: "French",
      taxId: "FR5678901234",
      position: 250,
      grossDividend: "€61,400",
      taxWithheld: "€16,195",
      netDividend: "€45,205",
      status: "Valid",
      hasOverclaim: false,
      reportType: "MT-12",
      reportingPeriod: "2027-Q2",
      serialNumber: "RPT-2027-005",
    },
    {
      id: "INV-006",
      name: "Isabelle Martin",
      nationality: "French",
      taxId: "FR6789012345",
      position: 180,
      grossDividend: "€44,208",
      taxWithheld: "€11,660",
      netDividend: "€32,548",
      status: "Pending",
      hasOverclaim: true,
      reportType: "MT-13",
      reportingPeriod: "2027-Q2",
      serialNumber: "RPT-2027-006",
    },
  ]

  const [reportDetailVisible, setReportDetailVisible] = useState(false)
  const [selectedReport, setSelectedReport] = useState<any>(null)
  const [activeTab, setActiveTab] = useState("overview")
  const [expandedRows, setExpandedRows] = useState<Set<string>>(new Set())
  const [selectedInvestors, setSelectedInvestors] = useState<Set<string>>(new Set())
  const [showRejectModal, setShowRejectModal] = useState(false)
  const [rejectComment, setRejectComment] = useState("")
  const [isRejectingBulk, setIsRejectingBulk] = useState(false)

  const modalTabs = [
    { key: "overview", label: "Overview" },
    { key: "ownership", label: "Ownership" },
    { key: "income", label: "Income" },
    { key: "transactions", label: "Transactions" },
    { key: "payment-chain", label: "Payment Chain" },
    { key: "tax-certificate", label: "Tax Certificate" },
    { key: "holdings", label: "Holdings" },
    { key: "history", label: "History" },
    { key: "transmission-logs", label: "Transmission Logs" },
    { key: "xml-view", label: "XML View" },
    { key: "validation", label: "Validation" },
  ]

  const handleViewInvestorReport = (investor: any) => {
    const reportData = {
      key: investor.id,
      serialNumber: investor.serialNumber,
      financialInstitution: "Foreign Bank FR",
      receiver: "German Tax Authority",
      client: investor.name,
      clientType: "Natural Person",
      reportType: investor.reportType,
      reportingPeriod: investor.reportingPeriod,
      taxResidency: investor.nationality,
      state: investor.hasOverclaim ? "Pending" : "Approved",
      validationState: "Valid" as const,
      payDate: dividend.paymentDate,
      isin: dividend.isin,
      nominal: `${investor.position} shares`,
      depotType: "A-Depot",
      claimStatus: investor.hasOverclaim ? "overclaiming" : undefined,
      slaStatus: "on-time" as const,
      processingState: investor.hasOverclaim ? "Pending" : "Completed",
      taxRate: dividend.taxRate,
      tenant: "Foreign Bank FR",
    }

    setSelectedReport(reportData)
    setReportDetailVisible(true)
  }

  const toggleRowExpansion = (investorId: string) => {
    const newExpandedRows = new Set(expandedRows)
    if (newExpandedRows.has(investorId)) {
      newExpandedRows.delete(investorId)
    } else {
      newExpandedRows.add(investorId)
    }
    setExpandedRows(newExpandedRows)
  }

  const toggleInvestorSelection = (investorId: string) => {
    const newSelectedInvestors = new Set(selectedInvestors)
    if (newSelectedInvestors.has(investorId)) {
      newSelectedInvestors.delete(investorId)
    } else {
      newSelectedInvestors.add(investorId)
    }
    setSelectedInvestors(newSelectedInvestors)
  }

  const toggleAllInvestors = () => {
    if (selectedInvestors.size === mockInvestors.length) {
      setSelectedInvestors(new Set())
    } else {
      setSelectedInvestors(new Set(mockInvestors.map((inv) => inv.id)))
    }
  }

  const handleBulkApprove = () => {
    console.log("Bulk approve investors:", selectedInvestors)
    setSelectedInvestors(new Set())
  }

  const handleBulkReject = () => {
    setIsRejectingBulk(true)
    setShowRejectModal(true)
  }

  const handleSubmitReject = () => {
    console.log("Bulk reject investors:", selectedInvestors, "with comment:", rejectComment)
    setSelectedInvestors(new Set())
    setShowRejectModal(false)
    setRejectComment("")
    setIsRejectingBulk(false)
  }

  const handleCloseModal = () => {
    setShowRejectModal(false)
    setRejectComment("")
    setIsRejectingBulk(false)
  }

  const renderTabContent = () => {
    if (!selectedReport) return null

    switch (activeTab) {
      case "overview":
        return <OverviewTab selectedReport={selectedReport} />
      case "ownership":
        return <OwnershipTab selectedReport={selectedReport} />
      case "income":
        return <IncomeTab selectedReport={selectedReport} />
      case "transactions":
        return <Transactions selectedReport={selectedReport} />
      case "payment-chain":
        return <TransactionsTab selectedReport={selectedReport} />
      case "tax-certificate":
        return <TaxCertificateTab selectedReport={selectedReport} />
      case "holdings":
        return <HoldingsTab selectedReport={selectedReport} />
      case "history":
        return <HistoryTab selectedReport={selectedReport} />
      case "transmission-logs":
        return <TransmissionLogsTab selectedReport={selectedReport} />
      case "xml-view":
        return <XmlViewTab selectedReport={selectedReport} />
      case "validation":
        return (
          <ValidationTab selectedReport={selectedReport} getValidationIssues={() => ({ issues: [], missing: [] })} />
        )
      default:
        return <OverviewTab selectedReport={selectedReport} />
    }
  }

  const defaultDividendData = {
    key: 1,
    germanCompany: "SAP SE",
    isin: "DE0007164600",
    paymentDate: "2027-05-15",
    grossAmount: "€2,456,780",
    taxRate: "26.375%",
    taxWithheld: "€648,231",
    netAmount: "€1,808,549",
    reportedPosition: 1000,
    actualPosition: 1000,
    overclaimStatus: "Valid",
  }

  const dividend = dividendData || defaultDividendData

  const getStatusColor = (status: string) => {
    switch (status) {
      case "Valid":
        return "bg-green-100 text-green-800 border-green-200"
      case "Pending":
        return "bg-orange-100 text-orange-800 border-orange-200"
      case "Under Review":
        return "bg-blue-100 text-blue-800 border-blue-200"
      default:
        return "bg-slate-100 text-slate-800 border-slate-200"
    }
  }

  // Calculate totals and completion stats
  const totalInvestors = mockInvestors.length
  const totalPosition = mockInvestors.reduce((sum, inv) => sum + inv.position, 0)
  const validInvestors = mockInvestors.filter((inv) => inv.status === "Valid").length
  const pendingInvestors = mockInvestors.filter((inv) => inv.status === "Pending").length
  const completionPercentage = Math.round((validInvestors / totalInvestors) * 100)

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Security Overview */}
      <div className="bg-white rounded-xl border border-slate-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h2 className="text-xl font-bold text-slate-900">{dividend.germanCompany}</h2>
            <p className="text-sm text-slate-600">
              ISIN: {dividend.isin} • Payment Date: {dividend.paymentDate}
            </p>
          </div>
          <span
            className={`inline-flex items-center px-3 py-1 rounded-full text-sm font-medium border ${getStatusColor(dividend.overclaimStatus)}`}
          >
            {dividend.overclaimStatus}
          </span>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          <div>
            <p className="text-sm text-slate-600">Gross Amount</p>
            <p className="text-lg font-bold text-slate-900">{dividend.grossAmount}</p>
          </div>
          <div>
            <p className="text-sm text-slate-600">Tax Withheld</p>
            <p className="text-lg font-bold text-slate-900">{dividend.taxWithheld}</p>
          </div>
          <div>
            <p className="text-sm text-slate-600">Net Amount</p>
            <p className="text-lg font-bold text-slate-900">{dividend.netAmount}</p>
          </div>
          <div>
            <p className="text-sm text-slate-600">Tax Rate</p>
            <p className="text-lg font-bold text-slate-900">{dividend.taxRate}</p>
          </div>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <StatCard title="Total Investors" value={totalInvestors} icon="users" variant="info" />
        <StatCard title="Total Nominal" value={totalPosition.toLocaleString()} icon="trending-up" variant="default" />

        {/* Completion Progress Bar */}
        <div className="bg-white rounded-xl border border-slate-200 p-6">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-slate-600">Completion Status</h3>
            <span className="text-sm font-bold text-slate-900">{completionPercentage}%</span>
          </div>
          <div className="w-full bg-gray-200 rounded-full h-3 mb-2">
            <div
              className="bg-green-500 h-3 rounded-full transition-all duration-300"
              style={{ width: `${completionPercentage}%` }}
            ></div>
          </div>
          <div className="flex justify-between text-xs text-slate-500">
            <span>{validInvestors} Valid</span>
            <span>{pendingInvestors} Pending</span>
          </div>
        </div>
      </div>

      {/* Bulk Action Bar */}
      {selectedInvestors.size > 0 && (
        <BulkActionBar
          selectedCount={selectedInvestors.size}
          onApprove={handleBulkApprove}
          onReject={handleBulkReject}
          onClear={() => setSelectedInvestors(new Set())}
        />
      )}

      {/* Individual Investors Table */}
      <div className="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
        <div className="px-6 py-4 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">Individual Investors</h3>
          <p className="text-sm text-slate-600">
            {totalInvestors} investors holding {dividend.germanCompany} shares
          </p>
        </div>

        <div className="overflow-x-auto max-h-[70vh]">
          <table className="w-full text-sm">
            <thead className="bg-slate-50/90 backdrop-blur-sm border-b border-slate-200/50 sticky top-0 z-40">
              <tr className="text-xs font-medium text-slate-600 uppercase">
                {/* Expand Column */}
                <th className="px-3 py-3 text-left bg-slate-50/90 backdrop-blur-sm w-10">
                  <span className="sr-only">Expand</span>
                </th>
                {/* Actions Column */}
                <th className="sticky left-0 z-30 bg-slate-50/90 backdrop-blur-sm border-r border-slate-200/50 px-3 py-3 text-left">
                  <div className="flex items-center gap-2">
                    <input
                      type="checkbox"
                      checked={selectedInvestors.size === mockInvestors.length}
                      onChange={toggleAllInvestors}
                      className="h-4 w-4 rounded border-slate-300 text-slate-600 focus:ring-0"
                    />
                    Actions
                  </div>
                </th>
                <th className="px-3 py-3 text-left bg-slate-50/90 backdrop-blur-sm">Investor</th>
                <th className="px-3 py-3 text-left bg-slate-50/90 backdrop-blur-sm">Tax ID</th>
                <th className="px-3 py-3 text-left bg-slate-50/90 backdrop-blur-sm">Nominal</th>
                <th className="px-3 py-3 text-left bg-slate-50/90 backdrop-blur-sm">Gross Dividend</th>
                <th className="px-3 py-3 text-left bg-slate-50/90 backdrop-blur-sm">Tax Withheld</th>
                <th className="px-3 py-3 text-left bg-slate-50/90 backdrop-blur-sm">Net Dividend</th>
                <th className="px-3 py-3 text-left bg-slate-50/90 backdrop-blur-sm">Status</th>
              </tr>
            </thead>

            <tbody className="divide-y divide-slate-200/50">
              {mockInvestors.map((investor) => (
                <>
                  <tr key={investor.id} className="hover:bg-slate-50/50 transition-colors duration-150">
                    {/* Expand Column */}
                    <td className="px-3 py-2 w-10">
                      <button
                        onClick={() => toggleRowExpansion(investor.id)}
                        className="p-1 hover:bg-slate-100 rounded transition-colors"
                      >
                        <svg
                          className={`h-5 w-5 text-slate-600 transition-transform ${
                            expandedRows.has(investor.id) ? "rotate-90" : ""
                          }`}
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                        </svg>
                      </button>
                    </td>

                    {/* Actions Column */}
                    <td className="sticky left-0 z-20 bg-white border-r border-slate-200/50 px-3 py-2">
                      <div className="flex items-center gap-2">
                        <input
                          type="checkbox"
                          checked={selectedInvestors.has(investor.id)}
                          onChange={() => toggleInvestorSelection(investor.id)}
                          className="h-4 w-4 rounded border-slate-300 text-slate-600 focus:ring-0"
                        />

                        <div className="flex items-center gap-1">
                          {/* View button */}
                          <div className="relative group">
                            <button
                              onClick={() => handleViewInvestorReport(investor)}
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
                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 text-white text-xs rounded shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-50">
                              View Details
                            </div>
                          </div>

                          {/* Approve button */}
                          <div className="relative group">
                            <button className="bg-green-50 hover:bg-green-100 rounded-lg transition-colors duration-150 flex items-center justify-center w-7 h-7">
                              <svg
                                className="h-4 w-4 text-green-600"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                              </svg>
                            </button>
                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 text-white text-xs rounded shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-50">
                              Approve Report
                            </div>
                          </div>

                          {/* Reject button */}
                          <div className="relative group">
                            <button className="bg-red-50 hover:bg-red-100 rounded-lg transition-colors duration-150 flex items-center justify-center w-7 h-7">
                              <svg
                                className="h-4 w-4 text-red-600"
                                fill="none"
                                stroke="currentColor"
                                viewBox="0 0 24 24"
                              >
                                <path
                                  strokeLinecap="round"
                                  strokeLinejoin="round"
                                  strokeWidth={2}
                                  d="M6 18L18 6M6 6l12 12"
                                />
                              </svg>
                            </button>
                            <div className="absolute bottom-full left-1/2 transform -translate-x-1/2 mb-2 px-2 py-1 bg-slate-900 text-white text-xs rounded shadow-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity z-50">
                              Reject Report
                            </div>
                          </div>
                        </div>
                      </div>
                    </td>

                    {/* Data Columns */}
                    <td className="px-3 py-2">
                      <div>
                        <div className="text-sm font-medium text-slate-900">{investor.name}</div>
                        <div className="text-xs text-slate-500">
                          {investor.nationality} • {investor.id}
                        </div>
                      </div>
                    </td>
                    <td className="px-3 py-2">
                      <span className="text-xs font-mono text-slate-900">{investor.taxId}</span>
                    </td>
                    <td className="px-3 py-2">
                      <span className="text-sm font-medium text-slate-900">{investor.position.toLocaleString()}</span>
                    </td>
                    <td className="px-3 py-2">
                      <span className="text-sm font-bold text-slate-900">{investor.grossDividend}</span>
                    </td>
                    <td className="px-3 py-2">
                      <span className="text-sm text-slate-900">{investor.taxWithheld}</span>
                    </td>
                    <td className="px-3 py-2">
                      <span className="text-sm text-slate-900">{investor.netDividend}</span>
                    </td>
                    <td className="px-3 py-2">
                      <span
                        className={`inline-flex items-center px-2 py-1 rounded text-xs font-medium border ${getStatusColor(investor.status)}`}
                      >
                        {investor.status}
                      </span>
                    </td>
                  </tr>

                  {/* Expanded Row Content */}
                  {expandedRows.has(investor.id) && (
                    <tr className="bg-slate-50/30">
                      <td colSpan={9} className="px-6 py-6">
                        <div className="bg-white rounded-lg border border-slate-200/60 shadow-sm">
                          <div className="p-6">
                            {/* Header */}
                            <div className="flex items-center justify-between mb-6">
                              <div>
                                <h3 className="text-lg font-semibold text-slate-900">{investor.name}</h3>
                                <p className="text-sm text-slate-600">
                                  {investor.serialNumber} • {investor.reportType} • {investor.reportingPeriod}
                                </p>
                              </div>
                              <div className="flex items-center gap-2">
                                <button
                                  onClick={() => handleViewInvestorReport(investor)}
                                  className="inline-flex items-center px-3 py-1.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
                                >
                                  <svg className="w-4 h-4 mr-1.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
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
                                  View Full Details
                                </button>
                              </div>
                            </div>

                            {/* Content Grid */}
                            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                              {/* Investor Information */}
                              <div className="space-y-4">
                                <div>
                                  <h4 className="text-sm font-semibold text-slate-900 mb-3">Investor Information</h4>
                                  <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                      <span className="text-xs text-slate-600">Tax ID:</span>
                                      <span className="text-xs font-mono text-slate-900">{investor.taxId}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-xs text-slate-600">Nationality:</span>
                                      <span className="text-xs text-slate-900">{investor.nationality}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-xs text-slate-600">Serial Number:</span>
                                      <span className="text-xs text-slate-900">{investor.serialNumber}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-xs text-slate-600">Report Type:</span>
                                      <span className="text-xs text-slate-900">{investor.reportType}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Position & Dividends */}
                              <div className="space-y-4">
                                <div>
                                  <h4 className="text-sm font-semibold text-slate-900 mb-3">Position & Dividends</h4>
                                  <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                      <span className="text-xs text-slate-600">Position:</span>
                                      <span className="text-xs font-medium text-slate-900">
                                        {investor.position.toLocaleString()} shares
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-xs text-slate-600">Gross Dividend:</span>
                                      <span className="text-xs font-bold text-slate-900">{investor.grossDividend}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-xs text-slate-600">Tax Withheld:</span>
                                      <span className="text-xs text-slate-900">{investor.taxWithheld}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-xs text-slate-600">Net Dividend:</span>
                                      <span className="text-xs text-slate-900">{investor.netDividend}</span>
                                    </div>
                                  </div>
                                </div>
                              </div>

                              {/* Tax & Compliance */}
                              <div className="space-y-4">
                                <div>
                                  <h4 className="text-sm font-semibold text-slate-900 mb-3">Tax & Status</h4>
                                  <div className="space-y-2 text-sm">
                                    <div className="flex justify-between">
                                      <span className="text-xs text-slate-600">Tax Rate:</span>
                                      <span className="text-xs text-slate-900">{dividend.taxRate}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-xs text-slate-600">Status:</span>
                                      <span
                                        className={`text-xs font-medium ${investor.status === "Valid" ? "text-green-600" : "text-orange-600"}`}
                                      >
                                        {investor.status}
                                      </span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-xs text-slate-600">Reporting Period:</span>
                                      <span className="text-xs text-slate-900">{investor.reportingPeriod}</span>
                                    </div>
                                    <div className="flex justify-between">
                                      <span className="text-xs text-slate-600">Last Updated:</span>
                                      <span className="text-xs text-slate-900">2027-06-30 14:30</span>
                                    </div>
                                  </div>
                                </div>
                              </div>
                            </div>
                          </div>
                        </div>
                      </td>
                    </tr>
                  )}
                </>
              ))}
            </tbody>
          </table>
        </div>

        {/* Table Footer */}
        <div className="bg-slate-50 px-6 py-3 border-t border-slate-200">
          <div className="flex items-center justify-between">
            <div className="text-sm text-slate-700">
              Showing {totalInvestors} investors • {selectedInvestors.size} selected
            </div>
            <div className="text-sm text-slate-500">Total Position: {totalPosition.toLocaleString()} shares</div>
          </div>
        </div>
      </div>

      {/* Reject Modal */}
      {showRejectModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 w-full max-w-md">
            <h3 className="text-lg font-semibold mb-4">Reject {selectedInvestors.size} Reports</h3>
            <p className="text-sm text-slate-600 mb-4">
              Please provide a reason for rejecting these reports. This will be sent to the foreign bank.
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
                Reject {selectedInvestors.size} Reports
              </button>
            </div>
          </div>
        </div>
      )}

      <Modal
        visible={reportDetailVisible}
        title="Investor Report Details"
        subtitle={selectedReport?.serialNumber}
        activeTab={activeTab}
        tabs={modalTabs}
        onTabChange={setActiveTab}
        onClose={() => setReportDetailVisible(false)}
        slideOut={true}
        footer={
          <Button variant="secondary" onClick={() => setReportDetailVisible(false)}>
            Close
          </Button>
        }
      >
        {renderTabContent()}
      </Modal>
    </div>
  )
}
