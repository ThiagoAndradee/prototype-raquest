import { StatCard } from "../molecules/StatCard"

interface StatsGridClientRequestsProps {
  progressData: {
    total: number
    approved: number
    received: number
    rejected: number
    created: number
    withOverclaim: number
  }
}

export function StatsGrid({ progressData }: StatsGridClientRequestsProps) {
  const { total, approved, received, rejected, created, withOverclaim } = progressData

  const stats = [
    {
      key: "total",
      title: "Total Requests",
      value: total,
      description: "All incoming requests",
      variant: "neutral",
    },
    {
      key: "created",
      title: "Created",
      value: created,
      description: `${total > 0 ? ((created / total) * 100).toFixed(1) : 0}% of total`,
      variant: "info",
    },
    {
      key: "received",
      title: "Received",
      value: received,
      description: `${total > 0 ? ((received / total) * 100).toFixed(1) : 0}% of total`,
      variant: "warning",
    },
    {
      key: "approved",
      title: "Approved",
      value: approved,
      description: `${total > 0 ? ((approved / total) * 100).toFixed(1) : 0}% of total`,
      variant: "success",
    },
    {
      key: "rejected",
      title: "Rejected",
      value: rejected,
      description: `${total > 0 ? ((rejected / total) * 100).toFixed(1) : 0}% of total`,
      variant: "danger",
    },
    {
      key: "withOverclaim",
      title: "With Overclaim",
      value: withOverclaim,
      description: `${total > 0 ? ((withOverclaim / total) * 100).toFixed(1) : 0}% have an overclaim`,
      variant: "purple",
    },
  ]

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {stats.map((stat) => (
        <StatCard
          key={stat.key}
          title={stat.title}
          value={stat.value.toString()}
          description={stat.description}
          variant={stat.variant}
        />
      ))}
    </div>
  )
}
