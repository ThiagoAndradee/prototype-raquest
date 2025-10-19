"use client"

import type { ReactNode } from "react"
import { Button } from "../atoms/Button"
import { Icon } from "../atoms/Icon"

interface ModalProps {
  visible: boolean
  title: string
  subtitle?: string
  activeTab: string
  tabs: { key: string; label: string }[]
  onTabChange: (tab: string) => void
  onClose: () => void
  children: ReactNode
  footer?: ReactNode
  className?: string
  slideOut?: boolean
  onPreviousReport?: () => void
  onNextReport?: () => void
  isFirstReport?: boolean
  isLastReport?: boolean
}

export function Modal({
  visible,
  title,
  subtitle,
  activeTab,
  tabs,
  onTabChange,
  onClose,
  children,
  footer,
  className = "",
  slideOut = false,
  onPreviousReport,
  onNextReport,
  isFirstReport = false,
  isLastReport = false,
}: ModalProps) {
  if (!visible) return null

  if (slideOut) {
    return (
      <div className="fixed bottom-0 right-0 w-2/3 h-[95vh] bg-white/95 backdrop-blur-xl shadow-2xl border border-slate-200 rounded-tl-2xl z-50 animate-in slide-in-from-right duration-300 flex flex-col">
        <div className="px-4 py-3 border-b border-slate-200/50 flex justify-between items-center">
          <div>
            <h2 className="text-lg font-bold text-slate-800 m-0">{title}</h2>
            {subtitle && <p className="text-sm text-slate-500 mt-1 m-0">{subtitle}</p>}
          </div>
          <Button
            size="small"
            variant="secondary"
            onClick={onClose}
            className="!w-8 !h-8 !p-0 hover:!bg-red-50 hover:!text-red-600"
          >
            ✕
          </Button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Vertical Sidebar with Tabs */}
          <div className="w-48 border-r border-slate-200/50 bg-slate-50/30 flex flex-col">
            <div className="flex-1 overflow-y-auto py-2">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => onTabChange(tab.key)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                    activeTab === tab.key
                      ? "bg-blue-50 text-blue-700 border-r-2 border-blue-600"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 overflow-y-auto p-4">{children}</div>
        </div>

        {footer && (
          <div className="px-4 py-3 border-t border-slate-200/50 bg-slate-50/50 flex justify-between items-center">
            <div className="flex gap-2">
              <Button
                size="small"
                variant="secondary"
                onClick={onPreviousReport}
                disabled={isFirstReport}
                icon={<Icon name="chevron-left" size={14} />}
              >
                Previous Report
              </Button>
              <Button size="small" variant="secondary" onClick={onNextReport} disabled={isLastReport}>
                Next Report
                <Icon name="chevron-right" size={14} />
              </Button>
            </div>
            <div className="flex gap-2">{footer}</div>
          </div>
        )}
      </div>
    )
  }

  return (
    <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-50 animate-in fade-in duration-300 p-2">
      <div
        className={`bg-white/95 backdrop-blur-xl rounded-2xl w-[95vw] max-w-4xl max-h-[90vh] flex flex-col shadow-2xl animate-in slide-in-from-bottom-4 duration-300 ${className}`}
      >
        <div className="px-4 py-3 border-b border-slate-200/50 flex justify-between items-center">
          <div>
            <h2 className="text-lg font-bold text-slate-800 m-0">{title}</h2>
            {subtitle && <p className="text-sm text-slate-500 mt-1 m-0">{subtitle}</p>}
          </div>
          <Button
            size="small"
            variant="secondary"
            onClick={onClose}
            className="!w-8 !h-8 !p-0 hover:!bg-red-50 hover:!text-red-600"
          >
            ✕
          </Button>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Vertical Sidebar with Tabs */}
          <div className="w-48 border-r border-slate-200/50 bg-slate-50/30 flex flex-col">
            <div className="flex-1 overflow-y-auto py-2">
              {tabs.map((tab) => (
                <button
                  key={tab.key}
                  onClick={() => onTabChange(tab.key)}
                  className={`w-full flex items-center gap-3 px-4 py-2.5 text-left text-sm font-medium transition-colors ${
                    activeTab === tab.key
                      ? "bg-blue-50 text-blue-700 border-r-2 border-blue-600"
                      : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                  }`}
                >
                  <span>{tab.label}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Main Content Area */}
          <div className="flex-1 overflow-y-auto p-4">{children}</div>
        </div>

        {footer && (
          <div className="px-4 py-3 border-t border-slate-200/50 bg-slate-50/50 flex justify-end gap-2">{footer}</div>
        )}
      </div>
    </div>
  )
}
