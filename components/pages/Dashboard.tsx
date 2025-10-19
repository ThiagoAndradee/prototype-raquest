"use client"
import { useState, useEffect, useMemo } from "react"
import { fetchCSVData, type ProcessedReportData } from "../../utils/csvParser"

// Dashboard Components
import { WelcomeSection } from "../organisms/dashboard/WelcomeSection"
import { FiltersSection } from "../organisms/dashboard/FiltersSection"
import { KPIsGrid } from "../organisms/dashboard/KPIsGrid"
import { ChartsSection } from "../organisms/dashboard/ChartsSection"
import { ComplianceSection } from "../organisms/dashboard/ComplianceSection"
import { QuickActionsSection } from "../organisms/dashboard/QuickActionsSection"
import { ReportsProgressBar } from "../molecules/ReportsProgressBar"

interface DashboardProps {
  className?: string
}

export function Dashboard({ className = "" }: DashboardProps) {
  const [reportsData, setReportsData] = useState<ProcessedReportData[]>([])
  const [isLoading, setIsLoading] = useState(true)
  const [userTenant, setUserTenant] = useState("RAQUEST Reporting Bank")
  const [selectedTimeRange, setSelectedTimeRange] = useState("30d")
  const [selectedReportingPeriod, setSelectedReportingPeriod] = useState("All months")
  const [selectedReportType, setSelectedReportType] = useState("All types")

  // Load user data and fetch reports on component mount
  useEffect(() => {
    const loadUserAndReports = async () => {
      setIsLoading(true)

      // Get user data from localStorage
      const userData = localStorage.getItem("user")
      if (userData) {
        const user = JSON.parse(userData)
        setUserTenant(user.tenant || "RAQUEST Reporting Bank")

        // Fetch CSV data for the user's tenant
        try {
          const data = await fetchCSVData(user.tenant || "RAQUEST Reporting Bank")

          // Update some reports to be "Approved" for demo
          const updatedData = data.map((report, index) => {
            if (index % 3 === 0) {
              return {
                ...report,
                state: "Approved",
                processingState: "Completed",
                validationState: "Valid" as const,
                slaStatus: "on-time" as const,
              }
            }
            return report
          })

          setReportsData(updatedData)
        } catch (error) {
          console.error("Error loading reports data:", error)
          setReportsData([])
        }
      }

      setIsLoading(false)
    }

    loadUserAndReports()
  }, [])

  // Filter reports based on selected filters
  const filteredReports = useMemo(() => {
    let filtered = reportsData

    // Filter by reporting period
    if (selectedReportingPeriod !== "All months") {
      filtered = filtered.filter((report) => report.reportingPeriod === selectedReportingPeriod)
    }

    // Filter by report type
    if (selectedReportType !== "All types") {
      filtered = filtered.filter((report) => report.reportType === selectedReportType)
    }

    return filtered
  }, [reportsData, selectedReportingPeriod, selectedReportType])

  // Get unique values for filters
  const reportingPeriods = useMemo(() => {
    const periods = [...new Set(reportsData.map((report) => report.reportingPeriod).filter(Boolean))]
    return ["All months", ...periods]
  }, [reportsData])

  const reportTypes = useMemo(() => {
    const types = [...new Set(reportsData.map((report) => report.reportType).filter(Boolean))]
    return ["All types", ...types]
  }, [reportsData])

  // Calculate enhanced KPIs with mutually exclusive categories
  const kpis = useMemo(() => {
    const total = filteredReports.length

    // Create mutually exclusive categories (priority order: Issues > Processing > Pending > Approved)
    const reportsWithIssues = filteredReports.filter(
      (report) =>
        report.validationState === "Error" ||
        report.validationState === "Warning" ||
        report.slaStatus === "overdue" ||
        report.claimStatus === "overclaiming",
    )

    const remainingAfterIssues = filteredReports.filter(
      (report) =>
        !(
          report.validationState === "Error" ||
          report.validationState === "Warning" ||
          report.slaStatus === "overdue" ||
          report.claimStatus === "overclaiming"
        ),
    )

    const reportsProcessing = remainingAfterIssues.filter((report) => report.processingState === "Processing")

    const remainingAfterProcessing = remainingAfterIssues.filter((report) => report.processingState !== "Processing")

    const reportsPending = remainingAfterProcessing.filter((report) => report.processingState === "Pending")

    const reportsApproved = remainingAfterProcessing.filter(
      (report) => report.state === "Approved" && report.processingState !== "Pending",
    )

    const issues = reportsWithIssues.length
    const processing = reportsProcessing.length
    const pending = reportsPending.length
    const approved = reportsApproved.length

    // Calculate financial volume (mock data based on reports)
    const totalVolume = filteredReports.reduce((sum, report) => {
      const mockAmount = Number.parseFloat(report.nominal?.replace(/[€,]/g, "") || "0") || Math.random() * 100000
      return sum + mockAmount
    }, 0)

    // Calculate compliance metrics
    const slaCompliant = filteredReports.filter((report) => report.slaStatus === "on-time").length
    const slaComplianceRate = total > 0 ? ((slaCompliant / total) * 100).toFixed(1) : "0"

    const validReports = filteredReports.filter((report) => report.validationState === "Valid").length
    const validationScore = total > 0 ? ((validReports / total) * 100).toFixed(1) : "0"

    const approvalRate = total > 0 ? ((approved / total) * 100).toFixed(1) : "0"

    return {
      total,
      approved,
      pending,
      processing,
      issues,
      totalVolume,
      slaComplianceRate,
      validationScore,
      approvalRate,
    }
  }, [filteredReports])

  // Generate trend data for charts
  const trendData = useMemo(() => {
    const getDaysForRange = (range: string) => {
      switch (range) {
        case "7d":
          return 7
        case "90d":
          return 90
        case "30d":
        default:
          return 30
      }
    }

    const days = getDaysForRange(selectedTimeRange)
    return Array.from({ length: days }, (_, i) => {
      const date = new Date()
      date.setDate(date.getDate() - (days - 1 - i))
      return {
        date: date.toLocaleDateString("en-US", { month: "short", day: "numeric" }),
        Volume: Math.floor(Math.random() * 500000) + 100000,
      }
    })
  }, [selectedTimeRange])

  // Client type distribution
  const clientTypeData = useMemo(() => {
    const types = filteredReports.reduce(
      (acc, report) => {
        const type = report.clientType || "Unknown"
        acc[type] = (acc[type] || 0) + 1
        return acc
      },
      {} as Record<string, number>,
    )

    return Object.entries(types)
      .map(([name, value]) => ({ name, value }))
      .filter((item) => item.value > 0)
  }, [filteredReports])

  // Error Types Pareto Data
  const errorTypesData = useMemo(() => {
    const errorTypes = [
      { name: "Missing Tax ID", "Number of Errors": 45 },
      { name: "Invalid Date Format", "Number of Errors": 32 },
      { name: "Incorrect Amount", "Number of Errors": 18 },
      { name: "Wrong Currency", "Number of Errors": 8 },
      { name: "Invalid ISIN", "Number of Errors": 6 },
    ]
    // Sort descending
    return errorTypes.sort((a, b) => b["Number of Errors"] - a["Number of Errors"])
  }, [])

  // Handler functions
  const handleClearFilters = () => {
    setSelectedReportingPeriod("All months")
    setSelectedReportType("All types")
  }

  if (isLoading) {
    return (
      <div className={`space-y-3 md:space-y-4 ${className}`}>
        <div className="flex items-center justify-center h-64">
          <div className="flex items-center gap-3">
            <div className="w-6 h-6 border-2 border-teal-600/30 border-t-teal-600 rounded-full animate-spin" />
            <span className="text-slate-600">Loading dashboard data...</span>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className={`space-y-4 md:space-y-6 ${className}`}>
      {/* Welcome Section */}
      <WelcomeSection userTenant={userTenant} />

      {/* Filters Section */}
      <FiltersSection
        selectedReportingPeriod={selectedReportingPeriod}
        selectedReportType={selectedReportType}
        reportingPeriods={reportingPeriods}
        reportTypes={reportTypes}
        onReportingPeriodChange={setSelectedReportingPeriod}
        onReportTypeChange={setSelectedReportType}
        onClearFilters={handleClearFilters}
      />

      {/* Enhanced KPIs Grid */}
      <KPIsGrid kpis={kpis} />

      {/* Reports Status Overview - Full width above KPIs */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 md:p-6">
        <h3 className="text-lg font-semibold text-slate-800 mb-4">Reports Status Overview</h3>
        <ReportsProgressBar
            total={100}
            created={25}
            readyForReview={25}
            underReview={25}
            rejected={25}
        />
      </div>

      {/* Main Charts Section */}
      <ChartsSection
        selectedTimeRange={selectedTimeRange}
        onTimeRangeChange={setSelectedTimeRange}
        trendData={trendData}
        clientTypeData={clientTypeData}
        errorTypesData={errorTypesData}
      />

      {/* Compliance & Recent Activity Section - Recent Activity replaces Reports Status */}
      <ComplianceSection kpis={kpis} />

      {/* Quick Actions */}
      <QuickActionsSection />
    </div>
  )
}
