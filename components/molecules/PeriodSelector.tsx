"use client"

import { Select } from "../atoms/Select"

interface PeriodSelectorProps {
  value: string
  onChange: (value: string) => void
  options: { value: string; label: string }[]
  className?: string
  label?: string
}

export function PeriodSelector({
  value,
  onChange,
  options,
  className = "",
  label = "Reporting Period",
}: PeriodSelectorProps) {
  return (
    <div className={className}>
      <div className="flex items-center gap-2 text-slate-700 font-semibold text-sm pb-4">
        <div className="p-1 bg-gradient-to-br from-blue-500 to-purple-600 rounded-md">
          <svg className="h-3 w-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
            />
          </svg>
        </div>
        <span>{label}</span>
      </div>
      <div className="relative">
        <Select
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="bg-white/80 text-sm pr-8 appearance-none w-full"
        >
          {options.map((option) => (
            <option key={option.value} value={option.value}>
              {option.label}
            </option>
          ))}
        </Select>
        <div className="absolute inset-y-0 right-2 flex items-center pointer-events-none">
          <svg className="h-4 w-4 text-slate-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
          </svg>
        </div>
      </div>
    </div>
  )
}
