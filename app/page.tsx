"use client"
import { useState } from "react"
import { AuthGuard } from "../components/auth/AuthGuard"
import { DashboardLayout } from "../components/templates/DashboardLayout"
import { Dashboard } from "../components/pages/Dashboard"
import { ManageReports } from "../components/pages/ManageReports"
import { ManageRequests } from "../components/pages/ManageRequests"
import { RequestDetails } from "../components/pages/RequestDetails"
import { SingleReport } from "../components/pages/SingleReport"
import { ManageClients } from "../components/pages/ManageClients"

function AppContent() {
  const [activePage, setActivePage] = useState("dashboard")
  const [selectedRequestId, setSelectedRequestId] = useState<string | null>(null)
  const [selectedDividend, setSelectedDividend] = useState<any>(null)

  // Função para navegar para detalhes da request
  const handleViewRequestDetails = (requestId: string) => {
    setSelectedRequestId(requestId)
    setActivePage("request-details")
  }

  // Função para navegar para single report
  const handleViewSingleReport = (dividend: any) => {
    setSelectedDividend(dividend)
    setActivePage("single-report")
  }

  // Função para voltar da tela de detalhes
  const handleBackFromDetails = () => {
    setSelectedRequestId(null)
    setActivePage("manage-requests")
  }

  // Função para voltar do single report
  const handleBackFromSingleReport = () => {
    setSelectedDividend(null)
    setActivePage("request-details")
  }

  // Mock data for requests - corrigido para usar o formato "Foreign Bank"
  const mockRequestsData = {
    "1": {
      id: "REQ-2027-AT-001",
      foreignBankName: "Foreign Bank AT",
      submissionDate: "2027-01-18",
      deadline: "2027-02-28",
    },
    "2": {
      id: "REQ-2027-CH-002",
      foreignBankName: "Foreign Bank CH",
      submissionDate: "2027-01-18",
      deadline: "2027-02-28",
    },
    "3": {
      id: "REQ-2027-UK-003",
      foreignBankName: "Foreign Bank UK",
      submissionDate: "2027-01-28",
      deadline: "2027-03-10",
    },
    "4": {
      id: "REQ-2027-US-004",
      foreignBankName: "Foreign Bank US",
      submissionDate: "2027-01-28",
      deadline: "2027-03-10",
    },
    "5": {
      id: "REQ-2027-FR-005",
      foreignBankName: "Foreign Bank FR",
      submissionDate: "2027-02-18",
      deadline: "2027-03-30",
    },
    "6": {
      id: "REQ-2027-BE-006",
      foreignBankName: "Foreign Bank BE",
      submissionDate: "2027-01-28",
      deadline: "2027-03-10",
    },
    "7": {
      id: "REQ-2027-DK-007",
      foreignBankName: "Foreign Bank DK",
      submissionDate: "2027-01-18",
      deadline: "2027-02-28",
    },
    "8": {
      id: "REQ-2027-LU-008",
      foreignBankName: "Foreign Bank LU",
      submissionDate: "2027-01-18",
      deadline: "2027-02-28",
    },
  }

  // Get page title and subtitle based on active page
  const getPageInfo = () => {
    switch (activePage) {
      case "dashboard":
        return {
          title: "Dashboard",
          subtitle: "Overview of your financial reporting activities",
        }
      case "manage-reports":
        return {
          title: "Manage Reports",
          subtitle: "Monitor and manage your financial reports",
        }
      case "manage-clients":
        return {
          title: "Manage Clients",
          subtitle: "Manage your client relationships and data",
        }
      case "manage-requests":
        return {
          title: "Client Requests",
          subtitle: "Review and manage requests from foreign banks",
        }
      case "request-details":
        const requestData =
          mockRequestsData[selectedRequestId as keyof typeof mockRequestsData] || mockRequestsData["5"]
        return {
          title: `Request Details: ${requestData.foreignBankName}`,
          subtitle: `Request ID: ${requestData.id} • SLA Deadline: ${requestData.submissionDate}`,
        }
      case "single-report":
        const requestDataHeader =
          mockRequestsData[selectedRequestId as keyof typeof mockRequestsData] || mockRequestsData["5"]
        return {
          title: `${requestDataHeader.foreignBankName}: ${selectedDividend?.germanCompany || "SAP SE"}`,
          subtitle: `ISIN: ${selectedDividend?.isin || "DE0007164600"} • Payment Date: ${selectedDividend?.paymentDate || "2027-05-15"}`,
        }
      case "data-import":
        return {
          title: "Data Import",
          subtitle: "Import and process financial data",
        }
      case "analytics":
        return {
          title: "Analytics",
          subtitle: "View detailed analytics and insights",
        }
      case "settings":
        return {
          title: "Settings",
          subtitle: "Configure your account and preferences",
        }
      case "help":
        return {
          title: "Help & Support",
          subtitle: "Get help and support resources",
        }
      default:
        return {
          title: "Dashboard",
          subtitle: "Overview of your financial reporting activities",
        }
    }
  }

  const pageInfo = getPageInfo()

  // Render the appropriate page component
  const renderPageContent = () => {
    switch (activePage) {
      case "dashboard":
        return <Dashboard />
      case "manage-reports":
        return <ManageReports />
      case "manage-clients":
        return <ManageClients />
      case "manage-requests":
        return <ManageRequests onViewRequestDetails={handleViewRequestDetails} />
      case "request-details":
        return (
          <RequestDetails
            requestId={selectedRequestId || undefined}
            onBack={handleBackFromDetails}
            onViewSingleReport={handleViewSingleReport}
          />
        )
      case "single-report":
        return <SingleReport dividendData={selectedDividend} onBack={handleBackFromSingleReport} />
      case "data-import":
        return (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="text-slate-400 mb-2">🚧</div>
              <h3 className="text-lg font-semibold text-slate-600 mb-2">Coming Soon</h3>
              <p className="text-slate-500">Data Import page is under development</p>
            </div>
          </div>
        )
      case "analytics":
        return (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="text-slate-400 mb-2">🚧</div>
              <h3 className="text-lg font-semibold text-slate-600 mb-2">Coming Soon</h3>
              <p className="text-slate-500">Analytics page is under development</p>
            </div>
          </div>
        )
      case "settings":
        return (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="text-slate-400 mb-2">⚙️</div>
              <h3 className="text-lg font-semibold text-slate-600 mb-2">Coming Soon</h3>
              <p className="text-slate-500">Settings page is under development</p>
            </div>
          </div>
        )
      case "help":
        return (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="text-slate-400 mb-2">❓</div>
              <h3 className="text-lg font-semibold text-slate-600 mb-2">Coming Soon</h3>
              <p className="text-slate-500">Help & Support page is under development</p>
            </div>
          </div>
        )
      default:
        return <Dashboard />
    }
  }

  return (
    <DashboardLayout
      title={pageInfo.title}
      subtitle={pageInfo.subtitle}
      activePage={activePage}
      onNavigate={setActivePage}
      // Use detail variant for request-details and single-report pages
      headerVariant={activePage === "request-details" || activePage === "single-report" ? "detail" : "default"}
      backButtonText={
        activePage === "request-details"
          ? "Back to Requests"
          : activePage === "single-report"
            ? "Back to Request Details"
            : undefined
      }
      onBackClick={
        activePage === "request-details"
          ? handleBackFromDetails
          : activePage === "single-report"
            ? handleBackFromSingleReport
            : undefined
      }
    >
      {renderPageContent()}
    </DashboardLayout>
  )
}

export default function AppPage() {
  return (
    <AuthGuard>
      <AppContent />
    </AuthGuard>
  )
}
