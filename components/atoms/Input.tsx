import { type InputHTMLAttributes, forwardRef } from "react"

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: boolean
}

export const Input = forwardRef<HTMLInputElement, InputProps>(({ className = "", error, ...props }, ref) => {
  const baseClasses =
    "w-full px-4 py-3 bg-white/80 border border-slate-200/80 rounded-xl text-sm transition-all duration-200 placeholder:text-slate-400"
  const focusClasses = "focus:outline-none focus:ring-3 focus:ring-[#007298]/10 focus:border-[#007298] focus:bg-white"
  const errorClasses = error ? "border-red-300 focus:border-red-500 focus:ring-red-500/10" : ""

  return <input ref={ref} className={`${baseClasses} ${focusClasses} ${errorClasses} ${className}`} {...props} />
})

Input.displayName = "Input"
