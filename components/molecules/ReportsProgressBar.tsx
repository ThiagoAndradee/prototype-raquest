"use client"
import { useState } from "react"

interface ReportsProgressBarProps {
  total: number
  created: number
  readyForReview: number
  underReview: number
  rejected: number
}

export function ReportsProgressBar({
  total,
  created,
  readyForReview,
  underReview,
  rejected,
}: ReportsProgressBarProps) {
  const [hoveredSegment, setHoveredSegment] = useState<string | null>(null)

  const createdPercentage = total > 0 ? (created / total) * 100 : 0
  const readyForReviewPercentage = total > 0 ? (readyForReview / total) * 100 : 0
  const underReviewPercentage = total > 0 ? (underReview / total) * 100 : 0
  const rejectedPercentage = total > 0 ? (rejected / total) * 100 : 0

  const segments = [
    {
      key: "created",
      label: "Created",
      value: created,
      percentage: createdPercentage,
      color: "bg-blue-400",
      hoverColor: "bg-blue-500",
    },
    {
      key: "readyForReview",
      label: "Ready for Review",
      value: readyForReview,
      percentage: readyForReviewPercentage,
      color: "bg-amber-400",
      hoverColor: "bg-amber-500",
    },
    {
      key: "underReview",
      label: "Under Review",
      value: underReview,
      percentage: underReviewPercentage,
      color: "bg-purple-400",
      hoverColor: "bg-purple-500",
    },
    {
      key: "rejected",
      label: "Rejected",
      value: rejected,
      percentage: rejectedPercentage,
      color: "bg-red-400",
      hoverColor: "bg-red-500",
    },
  ]

  return (
    <div className="bg-white/60 border border-white/50 rounded-xl px-0">
      <div className="flex items-center justify-between mb-4">
        <span className="text-sm text-slate-600">{total} total reports</span>
      </div>

      {/* Progress Bar */}
      <div className="relative h-3 bg-slate-200 rounded-full overflow-hidden mb-6">
        {segments.map((segment, index) => {
          const leftOffset = segments.slice(0, index).reduce((acc, seg) => acc + seg.percentage, 0)
          return (
            <div
              key={segment.key}
              className={`absolute top-0 h-full transition-all duration-300 cursor-pointer ${
                hoveredSegment === segment.key ? segment.hoverColor : segment.color
              }`}
              style={{
                left: `${leftOffset}%`,
                width: `${segment.percentage}%`,
              }}
              onMouseEnter={() => setHoveredSegment(segment.key)}
              onMouseLeave={() => setHoveredSegment(null)}
              title={`${segment.label}: ${segment.value} (${segment.percentage.toFixed(1)}%)`}
            />
          )
        })}
      </div>

      {/* Legend */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {segments.map((segment) => (
          <div
            key={segment.key}
            className={`flex items-center gap-2 p-2 rounded-lg transition-all duration-200 cursor-pointer px-0 ${
              hoveredSegment === segment.key ? "bg-slate-50 scale-105" : ""
            }`}
            onMouseEnter={() => setHoveredSegment(segment.key)}
            onMouseLeave={() => setHoveredSegment(null)}
          >
            <div className={`w-3 h-3 rounded-full ${segment.color}`} />
            <div className="flex flex-wrap items-center gap-1 text-sm font-medium text-slate-900 truncate">
              <span>{segment.label}</span>
              <span className="text-slate-600 font-normal">
                {segment.value} ({segment.percentage.toFixed(1)}%)
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
