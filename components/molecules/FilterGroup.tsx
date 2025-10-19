"use client"

import { Select } from "../atoms/Select"

interface FilterGroupProps {
  label: string
  options: { value: string; label: string }[]
  value?: string
  onChange?: (value: string) => void
  placeholder?: string
  className?: string
}

export function FilterGroup({
  label,
  options,
  value,
  onChange,
  placeholder = "Select...",
  className = "",
}: FilterGroupProps) {
  return (
    <div className={`flex flex-col gap-2 ${className}`}>
      <label className="text-sm font-semibold text-slate-600">{label}</label>
      <Select value={value} onChange={(e) => onChange?.(e.target.value)}>
        <option value="">{placeholder}</option>
        {options.map((option) => (
          <option key={option.value} value={option.value}>
            {option.label}
          </option>
        ))}
      </Select>
    </div>
  )
}
