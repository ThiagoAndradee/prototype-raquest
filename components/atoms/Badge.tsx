import type { ReactNode } from "react"

interface BadgeProps {
  variant?: "default" | "primary" | "success" | "warning" | "danger" | "info"
  size?: "small" | "medium"
  children: ReactNode
  className?: string
}

export function Badge({ variant = "default", size = "medium", children, className = "" }: BadgeProps) {
  const baseClasses = "inline-flex items-center justify-center font-medium rounded-full border"

  const variants = {
    default: "bg-background-secondary text-font-secondary border-border-default-default",
    primary: "bg-primary-100 text-primary-700 border-primary-200",
    success: "bg-accent-100 text-accent-700 border-accent-200",
    warning: "bg-yellow-100 text-yellow-700 border-yellow-200",
    danger: "bg-red-100 text-red-700 border-red-200",
    info: "bg-blue-100 text-blue-700 border-blue-200",
  }

  const sizes = {
    small: "px-2 py-0.5 text-xs",
    medium: "px-2.5 py-0.5 text-xs",
  }

  return <span className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`}>{children}</span>
}
