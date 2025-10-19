"use client"

import { PeriodSelector } from "../molecules/PeriodSelectorManageRequests"
import { Button } from "../atoms/Button"
import { SearchInput } from "../molecules/SearchInput"
import { Icon } from "../atoms/Icon" // Import Icon component

interface ControlsSectionManageClientsProps {
  clientTypeFilter: string
  onClientTypeChange: (type: string) => void
  onSearch: (query: string) => void
  className?: string
}

export function ControlsSectionManageClients({
  clientTypeFilter,
  onClientTypeChange,
  onSearch,
  className = "",
}: ControlsSectionManageClientsProps) {
  const clientTypeOptions = [
    { value: "All", label: "All Client Types" },
    { value: "Institutional", label: "Institutional" },
    { value: "Non-Institutional", label: "Non-Institutional" },
  ]

  return (
    <div className={`${className}`}>
      <div className="bg-white/60 backdrop-blur-xl border border-white/50 rounded-xl p-3 shadow-lg">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">
          <div>
            <PeriodSelector
              value={clientTypeFilter}
              onChange={onClientTypeChange}
              options={clientTypeOptions}
              label="Filter by Client Type"
            />
          </div>
          <div className="flex items-center gap-2 justify-end">
            <div className="w-full max-w-xs">
              <SearchInput onSearch={onSearch} placeholder="Search clients..." />
            </div>
            <Button variant="secondary" size="medium" onClick={() => alert("Exporting clients...")}>
              <Icon name="import" size={16} className="mr-2" />
              Export
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
