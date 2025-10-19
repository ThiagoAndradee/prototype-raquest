"use client"
import { Icon } from "../../atoms/Icon"
import { Button } from "../../atoms/Button"

interface FiltersSectionProps {
  selectedReportingPeriod: string
  selectedReportType: string
  reportingPeriods: string[]
  reportTypes: string[]
  onReportingPeriodChange: (period: string) => void
  onReportTypeChange: (type: string) => void
  onClearFilters: () => void
}

export function FiltersSection({
  selectedReportingPeriod,
  selectedReportType,
  reportingPeriods,
  reportTypes,
  onReportingPeriodChange,
  onReportTypeChange,
  onClearFilters,
}: FiltersSectionProps) {
  return (
    <div className="bg-white border border-slate-200 rounded-xl p-4">
      <div className="flex flex-wrap gap-4 items-center">
        <div className="flex items-center gap-2">
          <Icon name="filter" size={16} className="text-slate-600" />
          <span className="text-sm font-medium text-slate-700">Filters:</span>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-sm text-slate-600 whitespace-nowrap">Reporting Period:</label>
          <div className="relative">
            <select
              value={selectedReportingPeriod}
              onChange={(e) => onReportingPeriodChange(e.target.value)}
              className="appearance-none bg-white border border-slate-300 rounded-md px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-40"
            >
              {reportingPeriods.map((period) => (
                <option key={period} value={period}>
                  {period}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <label className="text-sm text-slate-600 whitespace-nowrap">Report Type:</label>
          <div className="relative">
            <select
              value={selectedReportType}
              onChange={(e) => onReportTypeChange(e.target.value)}
              className="appearance-none bg-white border border-slate-300 rounded-md px-3 py-2 pr-8 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 w-40"
            >
              {reportTypes.map((type) => (
                <option key={type} value={type}>
                  {type}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
              <svg className="w-4 h-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
        </div>

        <Button size="small" variant="secondary" onClick={onClearFilters}>
          Clear Filters
        </Button>
      </div>
    </div>
  )
}
