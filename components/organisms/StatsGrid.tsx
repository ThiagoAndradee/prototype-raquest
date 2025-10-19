"use client"
import { useMemo } from "react"
import { StatCard } from "../molecules/StatCard"

interface StatsGridProps {
  reportingPeriod: string
  filteredReports: any[]
  onFilterChange: (filter: { type: string; value?: string }) => void
  activeFilter: { type: string; value?: string } | null
  progressData?: {
    total: number
    approved: number
    processing: number
    withOverclaim: number
    completed: number
  }
}

export function StatsGrid({
  reportingPeriod,
  filteredReports,
  onFilterChange,
  activeFilter,
  progressData,
}: StatsGridProps) {

const stats = useMemo(() => {
  if (progressData) {
    return {
      total: progressData.total,
      approved: progressData.approved,
      withIssues: progressData.withOverclaim,
      processing: progressData.processing,
      processingRate:
        progressData.total > 0
          ? ((progressData.processing / progressData.total) * 100).toFixed(1)
          : "0",
    }
  }

  // fallback se não tiver progressData
  return {
    total: 0,
    approved: 0,
    withIssues: 0,
    processing: 0,
    processingRate: "0",
  }
}, [filteredReports, progressData])


  const handleCardClick = (type: string) => {
    if (activeFilter?.type === type) {
      onFilterChange({ type: "clear" })
    } else {
      onFilterChange({ type })
    }
  }

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      <StatCard
  title="Total Reports"
  value={stats.total}
  icon="file-text"
  variant="default"
  isActive={activeFilter?.type === "total"}
  onClick={() => handleCardClick("total")}
  trend={{
    value: 12,
    label: "vs last month",
    direction: "up",
  }}
/>

<StatCard
  title="Reports with Issues"
  value={stats.withIssues}
  icon="alert-triangle"
  variant="danger"
  isActive={activeFilter?.type === "issues"}
  onClick={() => handleCardClick("issues")}
  trend={{
    value: 8,
    label: "vs last month",
    direction: "down",
  }}
/>

<StatCard
  title="Approved Reports"
  value={stats.approved}
  icon="check-circle"
  variant="success"
  isActive={activeFilter?.type === "approved"}
  onClick={() => handleCardClick("approved")}
  trend={{
    value: 15,
    label: "vs last month",
    direction: "up",
  }}
/>

<StatCard
  title="Processing Rate"
  value={`${stats.processingRate}%`}
  icon="clock"
  variant="info"
  isActive={activeFilter?.type === "processing"}
  onClick={() => handleCardClick("processing")}
  trend={{
    value: 5,
    label: "vs last month",
    direction: "up",
  }}
/>

    </div>
  )
}
