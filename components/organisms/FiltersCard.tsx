"use client"

import { useState, useEffect, useRef } from "react"
import { Card, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Badge } from "@/components/ui/badge"
import { X, Filter, RotateCcw } from "lucide-react"

interface FilterOptions {
  [key: string]: string[]
}

interface FiltersCardProps {
  userType?: "intermediary" | "foreign" | "reporting"
  activeFilters: Record<string, string>
  onFiltersChange: (filters: Record<string, string>) => void
  filterOptions: FilterOptions
}

export function FiltersCard({
  userType = "intermediary",
  activeFilters,
  onFiltersChange,
  filterOptions,
}: FiltersCardProps) {
  const [isPopoverOpen, setIsPopoverOpen] = useState(false)
  const [internalInputValues, setInternalInputValues] = useState<Record<string, string>>({})
  const popoverRef = useRef<HTMLDivElement>(null)
  const triggerRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const newValues: Record<string, string> = {}
    Object.keys(activeFilters).forEach((key) => {
      if (["Serial Number", "Client Name", "ISIN Code", "Nominal", "Payment Date"].includes(key)) {
        newValues[key] = activeFilters[key]
      }
    })
    setInternalInputValues(newValues)
  }, [activeFilters])

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      const target = event.target as Element

      // Don't close if clicking on select dropdowns or their content
      if (target.closest('[role="listbox"]') || target.closest("[data-radix-select-content]")) {
        return
      }

      if (
        popoverRef.current &&
        !popoverRef.current.contains(event.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(event.target as Node)
      ) {
        setIsPopoverOpen(false)
      }
    }

    if (isPopoverOpen) {
      document.addEventListener("mousedown", handleClickOutside)
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside)
    }
  }, [isPopoverOpen])

  const handleFilterChange = (key: string, value: string) => {
    const newFilters = { ...activeFilters }
    if (value && value !== "default") {
      newFilters[key] = value
    } else {
      delete newFilters[key]
    }
    onFiltersChange(newFilters)
  }

  const handleInputChange = (key: string, value: string) => {
    setInternalInputValues((prev) => ({ ...prev, [key]: value }))
    handleFilterChange(key, value)
  }

  const clearFilter = (key: string) => {
    const newFilters = { ...activeFilters }
    delete newFilters[key]
    onFiltersChange(newFilters)

    // Clear internal input value if it's an input field
    if (["Serial Number", "Client Name", "ISIN Code", "Nominal", "Payment Date"].includes(key)) {
      setInternalInputValues((prev) => ({ ...prev, [key]: "" }))
    }
  }

  const clearAllFilters = () => {
    onFiltersChange({})
    setInternalInputValues({})
  }

  const showFinancialInstitution = userType !== "foreign"

  const renderSelectOptions = (filterKey: string, placeholder: string) => {
    const options = filterOptions[filterKey] || []
    return (
      <Select
        onValueChange={(value) => handleFilterChange(filterKey, value)}
        value={activeFilters[filterKey] || "default"}
      >
        <SelectTrigger className="w-[200px]">
          <SelectValue placeholder={placeholder} />
        </SelectTrigger>
        <SelectContent>
          <SelectItem value="default">{placeholder}</SelectItem>
          {options.map((option) => (
            <SelectItem key={option} value={option}>
              {option}
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    )
  }

  return (
    <>
      <Card className="mb-6 border border-gray-300 rounded-md px-4 text-gray-700 shadow-sm">
        <CardHeader className="pb-3 px-0">
          <div className="flex items-center justify-between">
            <CardTitle className="text-base font-medium flex items-center gap-2">
              <Filter className="h-4 w-4" />
              Advanced Filters
            </CardTitle>
            <Button
              ref={triggerRef}
              variant="ghost"
              size="sm"
              className="text-blue-600 hover:text-blue-700"
              onClick={() => setIsPopoverOpen(!isPopoverOpen)}
            >
              Open Filters
            </Button>
          </div>

          {Object.keys(activeFilters).length > 0 && (
            <div className="flex flex-wrap gap-2 mt-3">
              {Object.entries(activeFilters).map(([key, value]) => (
                <Badge key={key} variant="secondary" className="flex items-center gap-1">
                  <span className="text-xs font-normal">
                    <span className="font-semibold">{key}:</span> {value}
                  </span>
                  <X className="h-3 w-3 cursor-pointer hover:text-red-600" onClick={() => clearFilter(key)} />
                </Badge>
              ))}
              <Button
                variant="ghost"
                size="sm"
                onClick={clearAllFilters}
                className="h-6 px-2 text-xs text-red-600 hover:text-red-700"
              >
                <RotateCcw className="h-3 w-3 mr-1" />
                Clear All
              </Button>
            </div>
          )}
        </CardHeader>
      </Card>

      {isPopoverOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-50">
          <div
            ref={popoverRef}
            className="bg-white rounded-lg shadow-xl border w-[800px] max-h-[80vh] overflow-y-auto p-6"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <h3 className="text-lg font-semibold">Filter Options</h3>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={clearAllFilters}
                    className="text-red-600 hover:text-red-700"
                  >
                    <RotateCcw className="h-4 w-4 mr-1" />
                    Clear All
                  </Button>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => setIsPopoverOpen(false)}
                    className="text-gray-600 hover:text-gray-700"
                  >
                    <X className="h-4 w-4" />
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-3 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Reporting Period</label>
                  {renderSelectOptions("Reporting Period", "All Periods")}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Serial Number</label>
                  <Input
                    className="w-[200px]"
                    placeholder="Search serial number..."
                    value={internalInputValues["Serial Number"] || ""}
                    onChange={(e) => handleInputChange("Serial Number", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Report Recipient</label>
                  {renderSelectOptions("Report Recipient", "All Recipients")}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Client Name</label>
                  <Input
                    className="w-[200px]"
                    placeholder="Search client name..."
                    value={internalInputValues["Client Name"] || ""}
                    onChange={(e) => handleInputChange("Client Name", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Client Type</label>
                  {renderSelectOptions("Client Type", "All Client Types")}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Report Type</label>
                  {renderSelectOptions("Report Type", "All Types")}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Tax Residency</label>
                  {renderSelectOptions("Tax Residency", "All Countries")}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Processing State</label>
                  {renderSelectOptions("Processing State", "All States")}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">ISIN Code</label>
                  <Input
                    className="w-[200px]"
                    placeholder="Search ISIN..."
                    value={internalInputValues["ISIN Code"] || ""}
                    onChange={(e) => handleInputChange("ISIN Code", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Payment Date</label>
                  <Input
                    className="w-[200px]"
                    type="date"
                    value={internalInputValues["Payment Date"] || ""}
                    onChange={(e) => handleInputChange("Payment Date", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Nominal</label>
                  <Input
                    className="w-[200px]"
                    placeholder="Search nominal amount..."
                    value={internalInputValues["Nominal"] || ""}
                    onChange={(e) => handleInputChange("Nominal", e.target.value)}
                  />
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">Depot Type</label>
                  {renderSelectOptions("Depot Type", "All Depot Types")}
                </div>

                <div className="space-y-2">
                  <label className="text-sm font-medium text-gray-700">SLA Status</label>
                  {renderSelectOptions("SLA Status", "All SLA Status")}
                </div>

                {showFinancialInstitution && (
                  <div className="space-y-2">
                    <label className="text-sm font-medium text-gray-700">Financial Institution</label>
                    {renderSelectOptions("Financial Institution", "All Institutions")}
                  </div>
                )}
              </div>

              <div className="flex justify-end pt-4 border-t">
                <Button onClick={() => setIsPopoverOpen(false)} className="bg-blue-600 hover:bg-blue-700">
                  Apply Filters
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
