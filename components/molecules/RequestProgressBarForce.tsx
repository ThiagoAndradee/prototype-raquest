"use client"
import { useMemo, useState } from "react"

interface RequestProgressBarProps {
  progress: number
  className?: string
  colorOverride?: "bg-green-500" | "bg-orange-500" | "bg-red-500"
}

interface ProgressInfo {
  newRequests: number
  total: number
  barColor: string
  isOverclaim: boolean
}

export function RequestProgressBar({
  progress,
  className = "",
  colorOverride,
}: RequestProgressBarProps) {
  const [isHovered, setIsHovered] = useState(false)

  const progressInfo = useMemo((): ProgressInfo => {
    const total = progress
    const alreadyApproved = Math.min(progress, 60)
    const newRequests = Math.max(0, progress - alreadyApproved)

    let calculatedColor: "bg-green-500" | "bg-orange-500" | "bg-red-500" = "bg-green-500"
    if (total > 100) {
      calculatedColor = "bg-red-500"
    } else if (total >= 80) {
      calculatedColor = "bg-orange-500"
    }

    return {
      newRequests,
      total,
      barColor: colorOverride || calculatedColor,
      isOverclaim: total > 100,
    }
  }, [progress, colorOverride])

  const barDisplayWidth = Math.min(progressInfo.total, 100)
  const newRequestsPercentage = Math.round(progressInfo.newRequests)
  const tooltipLeftPosition = Math.min(barDisplayWidth, 85)

  const backgroundColors = {
  'bg-green-500': 'bg-green-700',
  'bg-orange-500': 'bg-orange-700',
  'bg-red-500': 'bg-red-700',
};

  return (
    <div className={className}>
      <div
        className="relative w-full pt-6" // garante espaço para o label flutuante
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
      >
        {/* Label Overclaim no canto superior esquerdo */}
        {progressInfo.isOverclaim && (
          <div className="absolute top-0 left-0 text-xs font-semibold text-red-500">
            Overclaim
          </div>
        )}

        {/* Pill flutuante no hover */}
        {isHovered && newRequestsPercentage > 0 && (
          <div
            className="absolute -top-8 bg-gray-800 text-white text-xs px-2 py-1 rounded-md whitespace-nowrap z-10 transition-opacity duration-200"
            style={{
              left: `${tooltipLeftPosition}%`,
              transform: "translateX(-90%)",
            }}
          >
            {newRequestsPercentage}% New Requests
            <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 w-0 h-0 border-x-4 border-x-transparent border-t-4 border-t-gray-800" />
          </div>
        )}

        {/* Barra de progresso */}
        <div className={`w-full rounded-full h-2.5 relative ${backgroundColors[progressInfo.barColor]}`}>
          <div
            className={`absolute top-0 left-0 h-2.5 rounded-full transition-all duration-300 ${progressInfo.barColor}`}
            style={{ width: `${barDisplayWidth}%` }}
          />
          <div
            className="absolute top-[-3px] w-0.5 h-4 bg-orange-500"
            style={{ left: "80%" }}
            title="80% Barrier"
          />
        </div>

        {/* Infos abaixo */}
        <div className="flex justify-between items-center mt-1">
          <span className="text-xs font-semibold text-gray-700">
            {Math.round(progressInfo.total)}%
          </span>
          <span className="text-xs font-semibold text-orange-500">80%</span>
        </div>
      </div>
    </div>
  )
}
