"use client"
import { Icon } from "../atoms/Icon"

interface ModalTabProps {
  active: boolean
  icon: string
  label: string
  onClick: () => void
  className?: string
}

export function ModalTab({ active, icon, label, onClick, className = "" }: ModalTabProps) {
  return (
    <button
      onClick={onClick}
      className={`flex items-center gap-2 px-5 py-4 font-medium transition-all duration-200 whitespace-nowrap border-b-3 ${
        active
          ? "text-[#007298] border-[#007298] font-semibold"
          : "text-slate-500 border-transparent hover:text-[#007298] hover:bg-[#007298]/5"
      } ${className}`}
    >
      <Icon name={icon} size={16} />
      <span>{label}</span>
    </button>
  )
}
