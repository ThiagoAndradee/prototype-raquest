"use client"
import { useState } from "react"
import { Icon } from "../atoms/Icon"

interface StatCardProps {
  title: string
  value: string | number
  icon: string
  variant?: "default" | "success" | "warning" | "danger" | "info"
  trend?: {
    value: number
    label: string
    direction: "up" | "down"
  }
  isActive?: boolean
  onClick?: () => void
  className?: string
}

export function StatCard({
  title,
  value,
  icon,
  variant = "default",
  trend,
  isActive = false,
  onClick,
  className = "",
}: StatCardProps) {
  const [isHovered, setIsHovered] = useState(false)

  const getVariantStyles = () => {
    switch (variant) {
      case "success":
        return "border-green-200 bg-green-50/50 hover:bg-green-50"
      case "warning":
        return "border-amber-200 bg-amber-50/50 hover:bg-amber-50"
      case "danger":
        return "border-red-200 bg-red-50/50 hover:bg-red-50"
      case "info":
        return "border-blue-200 bg-blue-50/50 hover:bg-blue-50"
      default:
        return "border-slate-200 bg-white/60 hover:bg-white/80"
    }
  }

  const getIconColor = () => {
    switch (variant) {
      case "success":
        return "text-green-600"
      case "warning":
        return "text-amber-600"
      case "danger":
        return "text-red-600"
      case "info":
        return "text-blue-600"
      default:
        return "text-slate-600"
    }
  }

  const getTrendColor = () => {
    if (!trend) return ""
    return trend.direction === "up" ? "text-green-600" : "text-red-600"
  }

  return (
    <div
      className={`
        relative p-4 rounded-xl border backdrop-blur-sm transition-all duration-300 cursor-pointer
        ${getVariantStyles()}
        ${isActive ? "ring-2 ring-blue-500 scale-105 shadow-lg" : ""}
        ${isHovered ? "scale-102 shadow-md" : ""}
        ${className}
      `}
      onClick={onClick}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <div className="flex items-center justify-between">
        <div className="flex-1">
            <p className="text-sm font-medium text-slate-600 mb-1">{title}</p>
            <div className="flex items-baseline gap-2 justify-between">
              <p className="text-2xl font-bold text-slate-900">{value}</p>
              {trend && (
                <span className={`text-xs ${getTrendColor()}`}>
                  {trend.value}% <span className="text-slate-500">{trend.label}</span>
                </span>
              )}
            </div>
          </div>
        <div className={`p-3 rounded-lg bg-white/50 ${getIconColor()}`}>
          <Icon name={icon} size={24} />
        </div>
      </div>
    </div>
  )
}
