"use client"
import { Logo } from "../atoms/Logo"
import { Icon } from "../atoms/Icon"
import { useAuth } from "../../hooks/useAuth"

interface SidebarProps {
  className?: string
  collapsed: boolean
  onToggleCollapse: () => void
  activePage?: string
  onNavigate?: (page: string) => void
}

export function Sidebar({
  className = "",
  collapsed,
  onToggleCollapse,
  activePage = "manage-reports",
  onNavigate,
}: SidebarProps) {
  const { logout } = useAuth()

  const navSections = [
    {
      label: "GENERAL",
      items: [
        { icon: "dashboard", label: "Dashboard", key: "dashboard", active: activePage === "dashboard" },
        { icon: "users", label: "Manage Clients", key: "manage-clients", active: activePage === "manage-clients" },
        { icon: "reports", label: "Manage Reports", key: "manage-reports", active: activePage === "manage-reports" },
        { icon: "approve", label: "Client Requests", key: "manage-requests", active: activePage === "manage-requests" },
      ],
    },
    {
      label: "TOOLS",
      items: [
        { icon: "import", label: "Data Import", key: "data-import", active: activePage === "data-import" },
        { icon: "analytics", label: "Analytics", key: "analytics", active: activePage === "analytics" },
      ],
    },
    {
      label: "SUPPORT",
      items: [
        { icon: "settings", label: "Settings", key: "settings", active: activePage === "settings" },
        { icon: "help", label: "Help", key: "help", active: activePage === "help" },
        { icon: "sign-out", label: "Sign Out", key: "sign-out", active: false, isLogout: true },
      ],
    },
  ]

  const handleItemClick = (item: any) => {
    if (item.isLogout) {
      logout()
    } else if (onNavigate) {
      onNavigate(item.key)
    }
  }

  const SignOutIcon = ({ className }: { className?: string }) => (
    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" className={className}>
      <path
        d="M19 21C19.55 21 20.0207 20.8043 20.412 20.413C20.8033 20.0217 20.9993 19.5507 21 19V5C21 4.45 20.804 3.97933 20.412 3.588C20.02 3.19667 19.5493 3.00067 19 3H12V5H19V19H12V21H19ZM8 17L9.375 15.55L6.825 13H15V11H6.825L9.375 8.45L8 7L3 12L8 17Z"
        fill="currentColor"
      />
    </svg>
  )

  return (
    <div
      className={`${
        collapsed ? "w-16" : "w-64"
      } bg-[#007298] fixed h-screen left-0 top-0 transition-all duration-300 z-50 ${className}`}
    >
      {/* Header */}
      <div className="p-6 border-b border-white/10">
        <Logo collapsed={collapsed} variant="white" />
      </div>

      {/* Navigation */}
      <nav className="p-4 space-y-4">
        {navSections.map((section, sectionIndex) => (
          <div key={section.label}>
            {!collapsed && (
              <div className="text-xs font-semibold text-white/50 uppercase tracking-wider mb-2 px-3">
                {section.label}
              </div>
            )}
            <div className="space-y-1">
              {section.items.map((item) => (
                <div
                  key={item.key}
                  onClick={() => handleItemClick(item)}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl cursor-pointer transition-all duration-200 group ${
                    item.active
                      ? "bg-[#005a73] text-white font-semibold"
                      : "text-white/80 hover:text-white hover:bg-white/10"
                  }`}
                >
                  {item.icon === "sign-out" ? (
                    <SignOutIcon
                      className={`${
                        item.active ? "text-white" : "text-white/80 group-hover:text-white"
                      } transition-colors flex-shrink-0`}
                    />
                  ) : (
                    <Icon
                      name={item.icon}
                      size={18}
                      className={`${
                        item.active ? "text-white" : "text-white/80 group-hover:text-white"
                      } transition-colors flex-shrink-0`}
                    />
                  )}
                  {!collapsed && <span className="font-semibold text-sm transition-colors truncate">{item.label}</span>}
                </div>
              ))}
            </div>
            {/* Borda separadora quando colapsada */}
            {collapsed && sectionIndex < navSections.length - 1 && (
              <div className="border-b border-white/10 mx-2 mt-3 mb-2"></div>
            )}
          </div>
        ))}
      </nav>

      {/* Bottom Section - User + Collapse Button */}
      <div className="absolute bottom-4 left-4 right-4 space-y-2">
        {/* User Section */}
        <div
          className={`flex items-center rounded-xl bg-white/10 backdrop-blur-sm ${collapsed ? "justify-center p-2" : "gap-3 p-3"}`}
        >
          <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center text-white font-semibold text-sm flex-shrink-0">
            AR
          </div>
          {!collapsed && (
            <div className="flex-1 min-w-0">
              <div className="text-white font-medium text-sm truncate">Arjun Reddy</div>
              <div className="text-white/70 text-xs truncate">Operational User</div>
            </div>
          )}
        </div>

        {/* Collapse Button */}
        <button
          onClick={() => onToggleCollapse()}
          className="w-full p-3 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all duration-200 flex items-center justify-start gap-2"
        >
          <Icon name={collapsed ? "chevronRight" : "chevronLeft"} size={20} />
          {!collapsed && <span className="text-sm font-medium uppercase">Collapse</span>}
        </button>
      </div>
    </div>
  )
}
