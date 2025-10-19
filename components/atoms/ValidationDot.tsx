interface ValidationDotProps {
  status: "Valid" | "Warning" | "Error"
  className?: string
}

export function ValidationDot({ status, className = "" }: ValidationDotProps) {
  const colors = {
    Valid: "#10b981",
    Warning: "#f59e0b",
    Error: "#ef4444",
  }

  return <div className={`w-2 h-2 rounded-full ${className}`} style={{ backgroundColor: colors[status] }} />
}
