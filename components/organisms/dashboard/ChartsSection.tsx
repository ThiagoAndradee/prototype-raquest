"use client"

import { useEffect, useState } from "react"
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
} from "chart.js"
import { Line, Bar, Doughnut } from "react-chartjs-2"

// Register Chart.js components
ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  ArcElement,
  Title,
  Tooltip,
  Legend,
  Filler,
)

interface ChartsSectionProps {
  selectedTimeRange: string
  onTimeRangeChange: (range: string) => void
  trendData: Array<{
    date: string
    Volume: number
  }>
  clientTypeData: Array<{
    name: string
    value: number
  }>
  errorTypesData: Array<{
    name: string
    "Number of Errors": number
  }>
}

const currencyFormatter = (value: number) => {
  return "€" + new Intl.NumberFormat("de-DE").format(value)
}

export function ChartsSection({
  selectedTimeRange,
  onTimeRangeChange,
  trendData,
  clientTypeData,
  errorTypesData,
}: ChartsSectionProps) {
  const [isClient, setIsClient] = useState(false)

  useEffect(() => {
    setIsClient(true)
  }, [])

  // Volume Trend Chart Data
  const volumeChartData = {
    labels: trendData.map((item) => item.date),
    datasets: [
      {
        label: "Volume",
        data: trendData.map((item) => item.Volume),
        borderColor: "#3b82f6",
        backgroundColor: "rgba(59, 130, 246, 0.1)",
        fill: true,
        tension: 0.4,
        pointRadius: 3,
        pointHoverRadius: 5,
      },
    ],
  }

  const volumeChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context: any) => `Volume: ${currencyFormatter(context.parsed.y)}`,
        },
      },
    },
    scales: {
      x: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 10,
          },
        },
      },
      y: {
        grid: {
          color: "#f1f5f9",
        },
        ticks: {
          font: {
            size: 10,
          },
          callback: (value: any) => currencyFormatter(value),
        },
      },
    },
  }

  // Client Type Distribution Chart Data
  const clientTypeChartData = {
    labels: clientTypeData.map((item) => item.name),
    datasets: [
      {
        data: clientTypeData.map((item) => item.value),
        backgroundColor: [
          "#3b82f6", // blue
          "#06b6d4", // cyan
          "#6366f1", // indigo
          "#8b5cf6", // violet
          "#d946ef", // fuchsia
        ],
        borderWidth: 0,
      },
    ],
  }

  const clientTypeChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: {
        position: "bottom" as const,
        labels: {
          font: {
            size: 10,
          },
          padding: 15,
        },
      },
      tooltip: {
        callbacks: {
          label: (context: any) => `${context.label}: ${context.parsed} reports`,
        },
      },
    },
  }

  // Error Types Chart Data
  const errorTypesChartData = {
    labels: errorTypesData.map((item) => item.name),
    datasets: [
      {
        label: "Number of Errors",
        data: errorTypesData.map((item) => item["Number of Errors"]),
        backgroundColor: "#3b82f6",
        borderColor: "#3b82f6",
        borderWidth: 1,
      },
    ],
  }

  const errorTypesChartOptions = {
    responsive: true,
    maintainAspectRatio: false,
    indexAxis: "y" as const,
    plugins: {
      legend: {
        display: false,
      },
      tooltip: {
        callbacks: {
          label: (context: any) => `Errors: ${context.parsed.x}`,
        },
      },
    },
    scales: {
      x: {
        grid: {
          color: "#f1f5f9",
        },
        ticks: {
          font: {
            size: 10,
          },
        },
      },
      y: {
        grid: {
          display: false,
        },
        ticks: {
          font: {
            size: 10,
          },
        },
      },
    },
  }

  if (!isClient) {
    return (
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
        {[1, 2, 3].map((i) => (
          <div
            key={i}
            className="bg-white border border-slate-200 rounded-xl p-4 md:p-6 h-[352px] flex items-center justify-center"
          >
            <div className="animate-pulse text-slate-400">Loading chart...</div>
          </div>
        ))}
      </div>
    )
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 md:gap-6">
      {/* Volume Trend Chart */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 md:p-6 h-[352px] flex flex-col text-sm">
        <div className="flex items-center justify-between mb-4 shrink-0">
          <h3 className="font-semibold text-slate-800">Volume Trend</h3>
          <div className="flex gap-2">
            {["7d", "30d", "90d"].map((range) => (
              <button
                key={range}
                onClick={() => onTimeRangeChange(range)}
                className={`px-2 py-1 text-xs rounded-lg ${
                  selectedTimeRange === range
                    ? "bg-blue-100 text-blue-700 font-medium"
                    : "bg-slate-100 text-slate-600 hover:bg-slate-200"
                }`}
              >
                {range}
              </button>
            ))}
          </div>
        </div>
        <div className="flex-grow">
          <Line data={volumeChartData} options={volumeChartOptions} />
        </div>
      </div>

      {/* Client Type Distribution */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 md:p-6 h-[352px] flex flex-col text-sm">
        <h3 className="font-semibold text-slate-800 mb-4 shrink-0">Client Type Distribution</h3>
        <div className="flex-grow flex items-center justify-center">
          {clientTypeData.length > 0 ? (
            <Doughnut data={clientTypeChartData} options={clientTypeChartOptions} />
          ) : (
            <div className="text-slate-500">No client data available.</div>
          )}
        </div>
      </div>

      {/* Most Common Error Types */}
      <div className="bg-white border border-slate-200 rounded-xl p-4 md:p-6 h-[352px] flex flex-col text-sm">
        <h3 className="font-semibold text-slate-800 mb-4 shrink-0">Most Common Error Types</h3>
        <div className="flex-grow">
          <Bar data={errorTypesChartData} options={errorTypesChartOptions} />
        </div>
      </div>
    </div>
  )
}
