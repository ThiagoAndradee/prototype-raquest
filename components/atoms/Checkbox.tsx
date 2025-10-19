"use client"

import { forwardRef, useEffect, useRef } from "react"
import { cn } from "@/lib/utils"

interface CheckboxProps {
  checked?: boolean
  indeterminate?: boolean
  onChange?: (checked: boolean) => void
  className?: string
  disabled?: boolean
}

export const Checkbox = forwardRef<HTMLInputElement, CheckboxProps>(
  ({ checked = false, indeterminate = false, onChange, className, disabled = false, ...props }, ref) => {
    const internalRef = useRef<HTMLInputElement>(null)
    const inputRef = ref || internalRef

    useEffect(() => {
      if (inputRef && typeof inputRef === "object" && inputRef.current) {
        inputRef.current.indeterminate = indeterminate
      }
    }, [indeterminate, inputRef])

    return (
      <input
        ref={inputRef}
        type="checkbox"
        checked={checked}
        onChange={(e) => onChange?.(e.target.checked)}
        disabled={disabled}
        className={cn("h-4 w-4 rounded border-gray-300 text-blue-600 focus:ring-blue-500", className)}
        {...props}
      />
    )
  },
)

Checkbox.displayName = "Checkbox"
