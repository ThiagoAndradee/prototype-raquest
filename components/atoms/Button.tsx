import type { ButtonHTMLAttributes, ReactNode } from "react"

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "success" | "danger"
  size?: "small" | "medium" | "large"
  icon?: ReactNode
  children: ReactNode
}

export function Button({
  variant = "primary",
  size = "medium",
  icon,
  children,
  className = "",
  ...props
}: ButtonProps) {
  const baseClasses =
    "inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-200 cursor-pointer whitespace-nowrap"

  const variants = {
    primary:
      "bg-primary-500 hover:bg-primary-600 active:bg-primary-700 text-font-light shadow-lg hover:shadow-xl hover:-translate-y-0.5",
    secondary:
      "bg-background-primary hover:bg-background-primary-hover active:bg-background-primary-active text-font-secondary border border-border-default-default hover:border-border-default-hover hover:shadow-md hover:-translate-y-0.5",
    success:
      "bg-success-color-default hover:bg-success-color-hover active:bg-success-color-active text-font-light shadow-lg hover:shadow-xl hover:-translate-y-0.5",
    danger:
      "bg-alarm-color hover:bg-font-destructive-hover text-font-light shadow-lg hover:shadow-xl hover:-translate-y-0.5",
  }

  const sizes = {
    small: "px-3 py-2 text-sm",
    medium: "px-4 py-2.5 text-sm",
    large: "px-6 py-3 text-base",
  }

  return (
    <button className={`${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`} {...props}>
      {icon}
      {children}
    </button>
  )
}
