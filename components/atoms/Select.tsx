import { type SelectHTMLAttributes, forwardRef } from "react"

interface SelectProps extends SelectHTMLAttributes<HTMLSelectElement> {
  error?: boolean
}

export const Select = forwardRef<HTMLSelectElement, SelectProps>(
  ({ className = "", error, children, ...props }, ref) => {
    const baseClasses =
      "w-full px-4 py-3 bg-white/80 border border-slate-200/80 rounded-xl text-sm transition-all duration-200 text-slate-900"
    const focusClasses = "focus:outline-none focus:ring-3 focus:ring-[#007298]/10 focus:border-[#007298] focus:bg-white"
    const errorClasses = error ? "border-red-300 focus:border-red-500 focus:ring-red-500/10" : ""

    return (
      <select ref={ref} className={`${baseClasses} ${focusClasses} ${errorClasses} ${className}`} {...props}>
        {children}
      </select>
    )
  },
)

Select.displayName = "Select"
