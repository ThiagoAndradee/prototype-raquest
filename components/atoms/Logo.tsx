import { RaquestIcon } from "./RaquestIcon"

interface LogoProps {
  collapsed?: boolean
  variant?: "default" | "white"
  className?: string
}

export function Logo({ collapsed = false, variant = "default", className = "" }: LogoProps) {
  const isWhite = variant === "white"

  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div
        className={`w-10 h-10 ${
          isWhite ? "bg-white/20 backdrop-blur-sm" : "bg-gradient-to-br from-[#007298] to-[#0891b2]"
        } rounded-xl flex items-center justify-center ${isWhite ? "text-white" : "text-white"}`}
      >
        <RaquestIcon size={24} className={isWhite ? "text-white" : "text-white"} />
      </div>
      {!collapsed && (
        <div className="min-w-0 flex-1">
          <h3 className={`text-base font-bold ${isWhite ? "text-white" : "text-slate-800"} m-0 truncate`}>RAQUEST</h3>
          <p className={`text-xs ${isWhite ? "text-white/80" : "text-slate-500"} m-0 truncate`}>MiKaDiv Reporting</p>
        </div>
      )}
    </div>
  )
}
