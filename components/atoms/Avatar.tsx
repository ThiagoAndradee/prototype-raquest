import type { ReactNode } from "react"

interface AvatarProps {
  size?: "small" | "medium" | "large"
  children: ReactNode
  className?: string
}

export function Avatar({ size = "medium", children, className = "" }: AvatarProps) {
  const sizes = {
    small: "w-8 h-8 text-sm",
    medium: "w-10 h-10 text-sm",
    large: "w-12 h-12 text-base",
  }

  return (
    <div
      className={`${sizes[size]} bg-gradient-to-br from-[#007298] to-[#0891b2] rounded-xl flex items-center justify-center text-white font-semibold ${className}`}
    >
      {children}
    </div>
  )
}
