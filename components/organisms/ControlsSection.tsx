"use client"

import { PeriodSelector } from "../molecules/PeriodSelector"
import { Button } from "../atoms/Button"
import { FilterDropdown } from "../molecules/FilterDropdown"

interface ControlsSectionProps {
  reportingPeriod: string
  onPeriodChange: (period: string) => void
  onExport: () => void
  onRefresh: () => void
  className?: string
}

export function ControlsSection({
  reportingPeriod,
  onPeriodChange,
  onExport,
  onRefresh,
  className = "",
}: ControlsSectionProps) {
  const periodOptions = [
    { value: "All months", label: "All months" },
    { value: "2027-01", label: "January 2027" },
    { value: "2027-02", label: "February 2027" },
    { value: "2027-03", label: "March 2027" },
    { value: "2027-04", label: "April 2027" },
    { value: "2027-05", label: "May 2027" },
    { value: "2027-06", label: "June 2027" },
    { value: "2027-07", label: "July 2027" },
    { value: "2027-08", label: "August 2027" },
    { value: "2027-09", label: "September 2027" },
    { value: "2027-10", label: "October 2027" },
    { value: "2027-11", label: "November 2027" },
    { value: "2027-12", label: "December 2027" },
  ]

  return (
    <div className={`${className}`}>
      <div className="bg-white/60 backdrop-blur-xl border border-white/50 rounded-xl p-3 shadow-lg">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3 items-end">
          <div className="lg:col-span-2">
            <PeriodSelector value={reportingPeriod} onChange={onPeriodChange} options={periodOptions} />
          </div>
          <div className="flex items-center gap-2 justify-end">
            <Button
              variant="primary"
              size="medium"
              onClick={onExport}
              className="bg-gradient-to-r from-blue-600 to-purple-600"
            >
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 10v6m0 0l-3-3m3 3l3-3m2 8H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                />
              </svg>
              Export
            </Button>
            <Button variant="secondary" size="medium" onClick={onRefresh}>
              <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"
                />
              </svg>
              Refresh
            </Button>
            <div className="relative">
              <Button variant="secondary" size="medium">
                <svg className="h-4 w-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.414A1 1 0 013 6.707V4z"
                  />
                </svg>
                Filter
              </Button>
              <FilterDropdown onApplyFilters={() => {}} />
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
