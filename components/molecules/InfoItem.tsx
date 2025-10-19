import type { ReactNode } from "react"

interface InfoItemProps {
  label: string
  value: ReactNode
  className?: string
}

export function InfoItem({ label, value, className = "" }: InfoItemProps) {
  return (
    <div
      className={`flex justify-between items-center py-3 border-b border-slate-200/30 last:border-b-0 last:pb-0 ${className}`}
    >
      <span className="font-medium text-slate-500">{label}</span>
      <div className="font-semibold text-slate-800">{value}</div>
    </div>
  )
}
