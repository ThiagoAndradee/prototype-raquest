"use client"
import { useState, useMemo, useEffect, useCallback } from "react"
import { StatsGrid } from "../organisms/StatsGrid"
import { ReportsProgressBar } from "../molecules/ReportsProgressBar"
import { ControlsSection } from "../organisms/ControlsSection"
import { BulkActionBar } from "../molecules/BulkActionBar"
import { ReportsTable } from "../organisms/ReportsTable"
import { Modal } from "../organisms/Modal"
import { RejectModal } from "../organisms/RejectModal"
import { Button } from "../atoms/Button"
import { Icon } from "../atoms/Icon"
import { fetchCSVData, type ProcessedReportData } from "../../utils/csvParser"
import { FiltersCard } from "../organisms/FiltersCard" // Import FiltersCard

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

interface ManageReportsProps {
  className?: string
}

// Helper function to get unique, sorted values from data
const getUniqueOptions = (data: ProcessedReportData[], key: keyof ProcessedReportData): string[] => {
  if (!data || data.length === 0) return []
  const uniqueValues = new Set(data.map((item) => item[key]).filter(Boolean) as string[])
  return Array.from(uniqueValues).sort()
}

export function ManageReports({ className = "" }: ManageReportsProps) {
  const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([])
  const [reportDetailVisible, setReportDetailVisible] = useState(false)
  const [selectedReport, setSelectedReport] = useState<any>(null)
  const [reportingPeriod, setReportingPeriod] = useState("All months")
  const [activeTab, setActiveTab] = useState("overview")
  const [activeFilter, setActiveFilter] = useState<{ type: string; value?: string } | null>(null)
  const [reportsData, setReportsData] = useState<ProcessedReportData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [userRole, setUserRole] = useState("Reporting Bank")
  const [userTenant, setUserTenant] = useState("RAQUEST Reporting Bank")
  const [advancedFilters, setAdvancedFilters] = useState<Record<string, string>>({})
  // State for Reject Modal
  const [isRejectModalOpen, setIsRejectModalOpen] = useState(false)
  const [rejectingItems, setRejectingItems] = useState<number[]>([])

  // Load user data and fetch reports on component mount
  useEffect(() => {
    const loadUserAndReports = async () => {
      setIsLoading(true)

      // Get user data from localStorage
      const userData = localStorage.getItem("user")
      if (userData) {
        const user = JSON.parse(userData)
        setUserTenant(user.tenant || "RAQUEST Reporting Bank")

        // Set user role based on tenant
        if (user.tenant?.includes("Intermediary")) {
          setUserRole("Intermediary")
        } else if (user.tenant?.includes("Foreign")) {
          setUserRole("Foreign Bank")
        } else {
          setUserRole("Reporting Bank")
        }

        // Fetch CSV data for the user's tenant
        try {
          const data = await fetchCSVData(user.tenant || "RAQUEST Reporting Bank")
          setReportsData(data)
        } catch (error) {
          console.error("Error loading reports data:", error)
          setReportsData([])
        }
      }

      setIsLoading(false)
    }

    loadUserAndReports()
  }, [])

  // Generate dynamic filter options from the data
  const filterOptions = useMemo(() => {
    if (isLoading || reportsData.length === 0) {
      return {}
    }
    return {
      "Reporting Period": getUniqueOptions(reportsData, "reportingPeriod"),
      "Report Recipient": getUniqueOptions(reportsData, "reportRecipient"),
      "Client Type": getUniqueOptions(reportsData, "clientType"),
      "Report Type": getUniqueOptions(reportsData, "reportType"),
      "Tax Residency": getUniqueOptions(reportsData, "taxResidency"),
      "Processing State": getUniqueOptions(reportsData, "processingState"),
      "Depot Type": getUniqueOptions(reportsData, "depotType"),
      "SLA Status": getUniqueOptions(reportsData, "slaStatus"),
      "Financial Institution": getUniqueOptions(reportsData, "financialInstitution"),
    }
  }, [reportsData, isLoading])

  // Filter reports based on all active filters
  const filteredReports = useMemo(() => {
    let filtered = reportsData

    // 1. Filter by reporting period (from ControlsSection)
    if (reportingPeriod !== "All months") {
      filtered = filtered.filter((report) => report.reportingPeriod === reportingPeriod)
    }

    // 2. Filter by stat cards (activeFilter)
    if (activeFilter) {
      switch (activeFilter.type) {
        case "issues":
          filtered = filtered.filter(
            (report) =>
              report.validationState === "Error" ||
              report.validationState === "Warning" ||
              report.slaStatus === "overdue" ||
              report.claimStatus === "overclaiming",
          )
          break
        case "approved":
          filtered = filtered.filter((report) => report.state === "Approved")
          break
        case "processing":
          filtered = filtered.filter(
            (report) => report.processingState === "Processing" || report.processingState === "Pending",
          )
          break
        case "total":
        default:
          // No additional filtering for total
          break
      }
    }

    // 3. Filter by advanced filters (from FiltersCard)
    if (Object.keys(advancedFilters).length > 0) {
      filtered = filtered.filter((report) => {
        return Object.entries(advancedFilters).every(([key, value]) => {
          if (!value) return true // Ignore empty filter values

          // Map filter key to report data key
          const reportKeyMapping: { [key: string]: keyof ProcessedReportData } = {
            "Serial Number": "serialNumber",
            "Client Name": "clientName",
            "ISIN Code": "isin",
            Nominal: "nominal",
            "Payment Date": "payDate",
            "Reporting Period": "reportingPeriod",
            "Report Recipient": "reportRecipient",
            "Client Type": "clientType",
            "Report Type": "reportType",
            "Tax Residency": "taxResidency",
            "Processing State": "processingState",
            "Depot Type": "depotType",
            "SLA Status": "slaStatus",
            "Financial Institution": "financialInstitution",
          }

          const reportKey = reportKeyMapping[key]
          if (!reportKey) return true

          const reportValue = report[reportKey] as string | undefined
          if (reportValue === undefined || reportValue === null) return false

          // Handle different filter types
          switch (key) {
            case "Serial Number":
            case "Client Name":
            case "ISIN Code":
            case "Nominal":
              return reportValue.toLowerCase().includes(value.toLowerCase())
            case "Payment Date":
              return reportValue === value
            default:
              return reportValue === value
          }
        })
      })
    }

    return filtered
  }, [reportsData, reportingPeriod, activeFilter, advancedFilters])

  // Calculate progress bar data
  const progressData = useMemo(() => {
    const total = filteredReports.length
    const approved = filteredReports.filter((report) => report.state === "Approved").length
    const pending = filteredReports.filter((report) => report.processingState === "Pending").length
    const processing = filteredReports.filter((report) => report.processingState === "Processing").length
    const issues = filteredReports.filter(
      (report) =>
        report.validationState === "Error" ||
        report.validationState === "Warning" ||
        report.slaStatus === "overdue" ||
        report.claimStatus === "overclaiming",
    ).length

    return { total, approved, pending, processing, issues }
  }, [filteredReports])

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

  const handleSelectAll = useCallback(
    (selected: boolean) => {
      setSelectedRowKeys(selected ? filteredReports.map((r) => r.key) : [])
    },
    [filteredReports],
  )

  const handleSelectRow = useCallback((key: number) => {
    setSelectedRowKeys((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]))
  }, [])

  const handleViewReport = useCallback((report: any) => {
    setSelectedReport(report)
    setReportDetailVisible(true)
  }, [])

  const handleBulkApprove = useCallback(() => {
    alert(`${selectedRowKeys.length} reports approved successfully`)
    setSelectedRowKeys([])
  }, [selectedRowKeys])

  const handleFilterChange = useCallback((filter: { type: string; value?: string }) => {
    if (filter.type === "clear") {
      setActiveFilter(null)
    } else {
      setActiveFilter(filter)
    }
    // Clear selected rows when filter changes
    setSelectedRowKeys([])
  }, [])

  const handleAdvancedFiltersChange = useCallback((filters: Record<string, string>) => {
    setAdvancedFilters(filters)
    // Clear selected rows when filter changes
    setSelectedRowKeys([])
  }, [])

  // Reject Modal Handlers
  const handleOpenRejectModal = useCallback((keys: number[]) => {
    setRejectingItems(keys)
    setIsRejectModalOpen(true)
  }, [])

  const handleCloseRejectModal = useCallback(() => {
    setIsRejectModalOpen(false)
    setRejectingItems([])
  }, [])

  const handleSubmitReject = useCallback(
    (comment: string) => {
      alert(`Rejected ${rejectingItems.length} report(s) with comment: ${comment}`)
      handleCloseRejectModal()
      // Also clear selection if it was a bulk action
      if (rejectingItems.length > 1) {
        setSelectedRowKeys([])
      }
    },
    [rejectingItems, handleCloseRejectModal],
  )

  // Navigation functions for previous/next report
  const handlePreviousReport = useCallback(() => {
    if (!selectedReport) return

    const currentIndex = filteredReports.findIndex((report) => report.key === selectedReport.key)
    if (currentIndex > 0) {
      const previousReport = filteredReports[currentIndex - 1]
      setSelectedReport(previousReport)
      setActiveTab("overview") // Reset to overview tab
    }
  }, [selectedReport, filteredReports])

  const handleNextReport = useCallback(() => {
    if (!selectedReport) return

    const currentIndex = filteredReports.findIndex((report) => report.key === selectedReport.key)
    if (currentIndex < filteredReports.length - 1) {
      const nextReport = filteredReports[currentIndex + 1]
      setSelectedReport(nextReport)
      setActiveTab("overview") // Reset to overview tab
    }
  }, [selectedReport, filteredReports])

  // Check if navigation buttons should be disabled
  const isFirstReport = selectedReport
    ? filteredReports.findIndex((report) => report.key === selectedReport.key) === 0
    : true
  const isLastReport = selectedReport
    ? filteredReports.findIndex((report) => report.key === selectedReport.key) === filteredReports.length - 1
    : true

  // Validation logic for missing fields - removed data quality warnings
  const getValidationIssues = (report: any) => {
    const issues = []
    const missing = []

    // Required fields for report creation
    const requiredFields = [
      { field: "creditorName", label: "Creditor Full Name", value: null },
      { field: "creditorAddress", label: "Creditor Address", value: null },
      { field: "creditorTaxId", label: "Creditor Tax ID", value: null },
      { field: "creditorCountryOfResidence", label: "Creditor Country of Residence", value: null },
      { field: "creditorDateOfBirth", label: "Creditor Date of Birth", value: null },
      { field: "securityName", label: "Security Name", value: "Apple Inc. Common Stock" },
      { field: "securityType", label: "Security Type", value: null },
      { field: "issuerName", label: "Issuer Name", value: null },
      { field: "issuerCountry", label: "Issuer Country", value: null },
      { field: "paymentDate", label: "Payment Date", value: report?.payDate },
      { field: "grossAmount", label: "Gross Payment Amount", value: null },
      { field: "taxWithheld", label: "Tax Withheld Amount", value: null },
      { field: "taxRate", label: "Tax Rate", value: report?.taxRate },
      { field: "incomeType", label: "Income Type", value: "Dividend" },
      { field: "acquisitionDate", label: "Acquisition Date", value: null },
      { field: "acquisitionPrice", label: "Acquisition Price", value: null },
      { field: "quantity", label: "Quantity/Nominal", value: report?.nominal },
      { field: "marketValue", label: "Market Value at Payment Date", value: null },
      { field: "custodianName", label: "Custodian Name", value: report?.financialInstitution },
      { field: "custodianAddress", label: "Custodian Address", value: null },
      { field: "custodianTaxId", label: "Custodian Tax ID", value: null },
      { field: "reportingPeriod", label: "Reporting Period", value: report?.reportingPeriod },
      { field: "submissionDeadline", label: "Submission Deadline", value: null },
      { field: "treatyBenefits", label: "Treaty Benefits Applied", value: null },
      { field: "withholdingCertificate", label: "Withholding Certificate", value: null },
      { field: "pooledReportingFlag", label: "Pooled Reporting Flag", value: null },
    ]

    // Check for missing required fields
    requiredFields.forEach((field) => {
      if (!field.value || field.value === "N/A" || field.value === "") {
        missing.push(field)
      }
    })

    // Business logic validations - only critical issues
    if (report?.validationState === "Error") {
      issues.push({
        type: "error",
        field: "Data Validation",
        message: "Critical data validation errors detected",
        description: "Report contains data that fails mandatory validation rules",
      })
    }

    if (report?.slaStatus === "overdue") {
      issues.push({
        type: "error",
        field: "SLA Compliance",
        message: "Report submission is overdue",
        description: "This report has exceeded the regulatory submission deadline",
      })
    }

    if (report?.claimStatus === "overclaiming") {
      issues.push({
        type: "error",
        field: "Tax Claim",
        message: "Overclaiming detected",
        description: "Tax relief claimed exceeds the maximum allowable amount",
      })
    }

    return { issues, missing }
  }

  // Render the appropriate tab component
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
        return <ValidationTab selectedReport={selectedReport} getValidationIssues={getValidationIssues} />
      default:
        return <OverviewTab selectedReport={selectedReport} />
    }
  }

  if (isLoading) {
    return (
      <div className={`space-y-3 md:space-y-4 ${className}`}>
        <div className="flex items-center justify-center h-64">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 border-2 border-teal-600/30 border-t-teal-600 rounded-full animate-spin" />
            <span className="text-slate-600">Loading reports data...</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`space-y-3 md:space-y-4 ${className}`}>
      <StatsGrid
        reportingPeriod="2027-06"
        filteredReports={[]} // ignorado
        onFilterChange={(filter) => console.log("Filtro:", filter)}
        activeFilter={{ type: "total" }}
        progressData={{
          total: 100,
          approved: 40,
          processing: 20,
          withOverclaim: 10,
          completed: 30,
        }}
      />

      <ReportsProgressBar total={100} created={25} readyForReview={25} underReview={25} rejected={25} />

      <ControlsSection
        reportingPeriod={reportingPeriod}
        onPeriodChange={setReportingPeriod}
        onExport={() => console.log("Export")}
        onRefresh={() => console.log("Refresh")}
      />

      <FiltersCard
        userType={userRole.toLowerCase() as "intermediary" | "foreign" | "reporting"}
        activeFilters={advancedFilters}
        onFiltersChange={handleAdvancedFiltersChange}
        filterOptions={filterOptions}
      />

      {selectedRowKeys.length > 0 && (
        <BulkActionBar
          selectedCount={selectedRowKeys.length}
          onApprove={handleBulkApprove}
          onReject={() => handleOpenRejectModal(selectedRowKeys)}
        />
      )}

      <ReportsTable
        data={filteredReports}
        selectedKeys={selectedRowKeys}
        onSelectAll={handleSelectAll}
        onSelectRow={handleSelectRow}
        onViewReport={handleViewReport}
        onRejectReport={(report) => handleOpenRejectModal([report.key])}
        userRole={userRole}
      />

      <Modal
        visible={reportDetailVisible}
        title="Report Details"
        subtitle={selectedReport?.serialNumber}
        activeTab={activeTab}
        tabs={modalTabs}
        onTabChange={setActiveTab}
        onClose={() => setReportDetailVisible(false)}
        slideOut={true}
        onPreviousReport={handlePreviousReport}
        onNextReport={handleNextReport}
        isFirstReport={isFirstReport}
        isLastReport={isLastReport}
        footer={
          <>
            {selectedReport &&
              (selectedReport.state.toLowerCase().includes("approval") ||
                selectedReport.state.toLowerCase() === "ready for approval") && (
                <>
                  <Button variant="secondary" onClick={() => setReportDetailVisible(false)}>
                    Cancel
                  </Button>
                  <Button
                    variant="danger"
                    icon={<Icon name="x" size={16} />}
                    onClick={() => handleOpenRejectModal([selectedReport.key])}
                  >
                    Reject with Comment
                  </Button>
                  <Button variant="success" icon={<Icon name="check" size={16} />}>
                    Approve Report
                  </Button>
                </>
              )}
            {selectedReport &&
              !(
                selectedReport.state.toLowerCase().includes("approval") ||
                selectedReport.state.toLowerCase() === "ready for approval"
              ) && (
                <Button variant="secondary" onClick={() => setReportDetailVisible(false)}>
                  Cancel
                </Button>
              )}
          </>
        }
      >
        {renderTabContent()}
      </Modal>

      <RejectModal
        isOpen={isRejectModalOpen}
        onClose={handleCloseRejectModal}
        onSubmit={handleSubmitReject}
        selectedCount={rejectingItems.length > 1 ? rejectingItems.length : undefined}
        itemName="report"
      />
    </div>
  )
}
