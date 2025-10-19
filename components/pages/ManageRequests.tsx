"use client"
import { useState, useMemo } from "react"
import { ControlsSection } from "../organisms/ControlsSectionManageRequests"
import { StatsGrid } from "../organisms/StatsGridClientRequests"
import { RequestsTable } from "../organisms/RequestsTable"
import { Modal } from "../organisms/Modal"
import { BulkActionBar } from "../molecules/BulkActionBarRequests"
import { RejectModal } from "../organisms/RejectModal"

interface ManageRequestsProps {
  className?: string
  onViewRequestDetails?: (requestId: string) => void
}

// Mock data for requests from foreign banks with updated statuses
const mockRequestsData = [
  {
    key: 1,
    foreignBankName: "Foreign Bank AT",
    totalDividends: "€24,500,000",
    statusProgress: 95,
    submissionDate: "2027-01-18",
    dividendsCount: 3,
    status: "Received",
    hasOverclaim: false,
  },
  {
    key: 2,
    foreignBankName: "Foreign Bank CH",
    totalDividends: "€18,900,000",
    statusProgress: 105,
    submissionDate: "2027-01-18",
    dividendsCount: 4,
    status: "Received",
    hasOverclaim: true,
  },
  {
    key: 3,
    foreignBankName: "Foreign Bank UK",
    totalDividends: "€31,200,000",
    statusProgress: 105,
    submissionDate: "2027-01-28",
    dividendsCount: 5,
    status: "Rejected",
    hasOverclaim: true,
  },
  {
    key: 4,
    foreignBankName: "Foreign Bank US",
    totalDividends: "€27,800,000",
    statusProgress: 105,
    submissionDate: "2027-01-28",
    dividendsCount: 6,
    status: "Created",
    hasOverclaim: true,
  },
  {
    key: 5,
    foreignBankName: "Foreign Bank FR",
    totalDividends: "€15,600,000",
    statusProgress: 85,
    submissionDate: "2027-02-18",
    dividendsCount: 2,
    status: "Received",
    hasOverclaim: false,
  },
  {
    key: 6,
    foreignBankName: "Foreign Bank BE",
    totalDividends: "€42,300,000",
    statusProgress: 75,
    submissionDate: "2027-01-28",
    dividendsCount: 1,
    status: "Approved",
    hasOverclaim: false,
  },
  {
    key: 7,
    foreignBankName: "Foreign Bank DK",
    totalDividends: "€19,750,000",
    statusProgress: 105,
    submissionDate: "2027-01-18",
    dividendsCount: 7,
    status: "Received",
    hasOverclaim: true,
  },
  {
    key: 8,
    foreignBankName: "Foreign Bank LU",
    totalDividends: "€33,900,000",
    statusProgress: 105,
    submissionDate: "2027-01-18",
    dividendsCount: 9,
    status: "Created",
    hasOverclaim: true,
  },
]

export function ManageRequests({ className = "", onViewRequestDetails }: ManageRequestsProps) {
  const [selectedRowKeys, setSelectedRowKeys] = useState<number[]>([])
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [selectedRequest, setSelectedRequest] = useState<any>(null)
  const [reportingPeriod, setReportingPeriod] = useState("All")

  // State for the reject modal
  const [showRejectModal, setShowRejectModal] = useState(false)
  const [rejectingItem, setRejectingItem] = useState<any>(null)
  const [isRejectingBulk, setIsRejectingBulk] = useState(false)

  // Filter data based on selected bank
  const filteredData = useMemo(() => {
    if (reportingPeriod === "All") {
      return mockRequestsData
    }
    // Map the short codes to full bank names
    const bankMapping: { [key: string]: string } = {
      AT: "Foreign Bank AT",
      CH: "Foreign Bank CH",
      UK: "Foreign Bank UK",
      US: "Foreign Bank US",
      FR: "Foreign Bank FR",
      BE: "Foreign Bank BE",
      DK: "Foreign Bank DK",
      LU: "Foreign Bank LU",
    }

    const fullBankName = bankMapping[reportingPeriod]
    if (!fullBankName) return mockRequestsData

    return mockRequestsData.filter((request) => request.foreignBankName === fullBankName)
  }, [reportingPeriod])

  // Calculate statistics with the correct statuses
  const progressData = useMemo(() => {
    const total = filteredData.length
    const approved = filteredData.filter((req) => req.status === "Approved").length
    const received = filteredData.filter((req) => req.status === "Received").length
    const rejected = filteredData.filter((req) => req.status === "Rejected").length
    const created = filteredData.filter((req) => req.status === "Created").length
    const withOverclaim = filteredData.filter((req) => req.hasOverclaim).length

    return { total, approved, received, rejected, created, withOverclaim }
  }, [filteredData])

  const handleSelectAll = (select: boolean) => {
    setSelectedRowKeys(select ? filteredData.map((request) => request.key) : [])
  }

  const handleSelectRow = (key: number) => {
    setSelectedRowKeys((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]))
  }

  const handleViewRequest = (request: any) => {
    setSelectedRequest(request)
    setIsModalOpen(true)
  }

  const handleViewRequestDetails = (request: any) => {
    if (onViewRequestDetails) {
      onViewRequestDetails(request.key.toString())
    }
  }

  const handleBulkApprove = (request?: any) => {
    if (request) {
      console.log("Approving request:", request.foreignBankName)
    } else {
      console.log("Bulk approving requests:", selectedRowKeys)
      setSelectedRowKeys([])
    }
  }

  const handleOpenRejectModal = (request?: any) => {
    if (request) {
      // Individual reject
      setRejectingItem(request)
      setIsRejectingBulk(false)
    } else {
      // Bulk reject
      setRejectingItem(null)
      setIsRejectingBulk(true)
    }
    setShowRejectModal(true)
  }

  const handleRejectSubmit = (comment: string) => {
    if (isRejectingBulk) {
      console.log(`Bulk rejecting ${selectedRowKeys.length} requests with comment: "${comment}"`)
      setSelectedRowKeys([])
    } else if (rejectingItem) {
      console.log(`Rejecting request "${rejectingItem.foreignBankName}" with comment: "${comment}"`)
    }
    setShowRejectModal(false)
    setRejectingItem(null)
  }

  const handlePeriodChange = (period: string) => {
    setReportingPeriod(period)
  }

  const handleExport = () => {
    console.log("Exporting filtered data:", filteredData)
  }

  const handleRefresh = () => {
    console.log("Refreshing data...")
    // Reset filters or reload data
    setReportingPeriod("All")
  }

  return (
    <div className={`space-y-6 ${className}`}>
      {/* Stats Overview */}
      <StatsGrid progressData={progressData} />

      {/* Controls Section */}
      <ControlsSection
        reportingPeriod={reportingPeriod}
        onPeriodChange={handlePeriodChange}
        onExport={handleExport}
        onRefresh={handleRefresh}
      />

      {/* Bulk Action Bar */}
      {selectedRowKeys.length > 0 && (
        <BulkActionBar
          selectedCount={selectedRowKeys.length}
          onApprove={() => handleBulkApprove()}
          onReject={() => handleOpenRejectModal()}
          onClear={() => setSelectedRowKeys([])}
        />
      )}

      {/* Requests Table */}
      <RequestsTable
        requests={filteredData}
        selectedRequests={selectedRowKeys}
        onSelectAll={handleSelectAll}
        onSelectRow={handleSelectRow}
        onViewRequest={handleViewRequest}
        onViewRequestDetails={handleViewRequestDetails}
        onApproveRequest={handleBulkApprove}
        onRejectRequest={handleOpenRejectModal}
      />

      {/* Modal */}
      {isModalOpen && selectedRequest && (
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
          title={`Request Details - ${selectedRequest.foreignBankName}`}
          data={selectedRequest}
        />
      )}

      {/* Reject Modal */}
      <RejectModal
        isOpen={showRejectModal}
        onClose={() => setShowRejectModal(false)}
        onSubmit={handleRejectSubmit}
        selectedCount={isRejectingBulk ? selectedRowKeys.length : undefined}
        itemName="request"
        title={rejectingItem ? `Reject Request - ${rejectingItem.foreignBankName}` : undefined}
      />
    </div>
  )
}
