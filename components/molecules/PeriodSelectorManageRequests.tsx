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
  label = "Foreign Banks",
}: PeriodSelectorProps) {
  return (
    <div className={className}>
      <div className="flex items-center gap-2 text-slate-700 font-semibold text-sm pb-4">
        <div className="p-1 bg-gradient-to-br from-blue-500 to-purple-600 rounded-md">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path
              d="M3 21H21M9 8H10M9 12H10M9 16H10M14 8H15M14 12H15M14 16H15M5 21V5C5 4.46957 5.21071 3.96086 5.58579 3.58579C5.96086 3.21071 6.46957 3 7 3H17C17.5304 3 18.0391 3.21071 18.4142 3.58579C18.7893 3.96086 19 4.46957 19 5V21"
              stroke="white"
              strokeWidth={2}
              strokeLinecap="round"
              strokeLinejoin="round"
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
