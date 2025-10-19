"use client"
import { StatCard } from "../molecules/StatCard"
import { Icon } from "../atoms/Icon"

interface StatsGridProps {
  stats: {
    total: number
    institutional: number
    nonInstitutional: number
    selfServiceOptIn: number
  }
}

export function StatsGridManageClients({ stats }: StatsGridProps) {
  const statItems = [
    {
      title: "Total Clients",
      value: stats.total.toString(),
      icon: <Icon name="users" size={24} className="text-blue-500" />,
      color: "blue",
    },
    {
      title: "Institutional Clients",
      value: stats.institutional.toString(),
      icon: <Icon name="users" size={24} className="text-purple-500" />,
      color: "purple",
    },
    {
      title: "Non-Institutional Clients",
      value: stats.nonInstitutional.toString(),
      icon: <Icon name="users" size={24} className="text-green-500" />,
      color: "green",
    },
    {
      title: "Self-Service WHT Opt-In",
      value: stats.selfServiceOptIn.toString(),
      icon: <Icon name="approve" size={24} className="text-teal-500" />,
      color: "teal",
    },
  ]

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {statItems.map((item, index) => (
        <StatCard key={index} title={item.title} value={item.value} icon={item.icon} color={item.color as any} />
      ))}
    </div>
  )
}
