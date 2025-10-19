"use client"

import { Button } from "../atoms/Button"
import { Icon } from "../atoms/Icon"

interface BulkActionBarProps {
  selectedCount: number
  onApprove: () => void
  onReject: () => void
  className?: string
}

export function BulkActionBarDividends({ selectedCount, onApprove, onReject, className = "" }: BulkActionBarProps) {
  return (
    <div
      className={`bg-gradient-to-r from-[#007298]/10 to-[#007298]/5 border border-[#007298]/20 rounded-2xl p-5 flex justify-between items-center animate-in slide-in-from-top duration-300 ${className}`}
    >
      <div className="flex items-center gap-2">
        <span className="bg-[#007298] text-white px-2 py-1 rounded-lg text-sm font-semibold">{selectedCount}</span>
        <span className="font-semibold text-[#007298]">dividends selected</span>
      </div>
      <div className="flex gap-3">
        <Button variant="success" icon={<Icon name="check" size={20} />} onClick={onApprove}>
          Approve Selected
        </Button>
        <Button variant="danger" icon={<Icon name="close" size={20} />} onClick={onReject}>
          Reject Selected
        </Button>
      </div>
    </div>
  )
}
