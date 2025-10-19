"use client"

import { Input } from "../atoms/Input"
import { Icon } from "../atoms/Icon"

interface SearchInputProps {
  placeholder?: string
  value?: string
  onChange?: (value: string) => void
  className?: string
}

export function SearchInput({ placeholder = "Search...", value, onChange, className = "" }: SearchInputProps) {
  return (
    <div className={`relative ${className}`}>
      <Input
        type="text"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        className="pl-11 bg-white/60 border-slate-200/60 focus:bg-white"
      />
      <Icon name="search" size={18} className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400" />
    </div>
  )
}
