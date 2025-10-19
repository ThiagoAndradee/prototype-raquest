"use client"
import { type ReactNode, useState } from "react"
import { Sidebar } from "../organisms/Sidebar"
import { Header } from "../organisms/Header"
import { useMediaQuery } from "../../hooks/useMediaQuery"

interface DashboardLayoutProps {
  children: ReactNode
  title: string
  subtitle: string
  className?: string
  activePage?: string
  onNavigate?: (page: string) => void
  // Novas props para header variant
  headerVariant?: "default" | "detail"
  backButtonText?: string
  onBackClick?: () => void
}

export function DashboardLayout({
  children,
  title,
  subtitle,
  className = "",
  activePage = "dashboard",
  onNavigate,
  headerVariant = "default",
  backButtonText,
  onBackClick,
}: DashboardLayoutProps) {
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const isMobile = useMediaQuery("(max-width: 768px)")

  return (
    <div
      className={`bg-white/60 rounded-xl px-0 ${className}`}
    >
      <Sidebar
        activePage={activePage}
        onNavigate={onNavigate}
        collapsed={sidebarCollapsed}
        onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
      />

      <div
        className={`flex-1 transition-all duration-300 min-w-0 ${sidebarCollapsed ? "ml-16" : "ml-64"} ${isMobile ? "!ml-0" : ""}`}
      >
        <div className="bg-[#007298] min-h-screen p-1 md:p-2 overflow-x-hidden">
          <div className="bg-white rounded-lg md:rounded-xl min-h-[calc(100vh-0.5rem)] md:min-h-[calc(100vh-1rem)] shadow-xl overflow-hidden w-full max-w-none">
            <Header
              title={title}
              subtitle={subtitle}
              variant={headerVariant}
              backButtonText={backButtonText}
              onBackClick={onBackClick}
            />
            <main className="p-2 md:p-4 w-full overflow-x-hidden">{children}</main>
          </div>
        </div>
      </div>
    </div>
  )
}
