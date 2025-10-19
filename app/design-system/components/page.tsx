"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/atoms/Button"
import { Card } from "@/components/ui/card"

export default function ComponentsPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCategory, setSelectedCategory] = useState("all")

  const categories = [
    { id: "all", name: "All Components", count: 85 },
    { id: "atoms", name: "Atoms", count: 12 },
    { id: "molecules", name: "Molecules", count: 18 },
    { id: "organisms", name: "Organisms", count: 25 },
    { id: "templates", name: "Templates", count: 3 },
    { id: "pages", name: "Pages", count: 6 },
  ]

  const components = [
    // Atoms
    {
      name: "Avatar",
      category: "atoms",
      description: "User profile pictures and initials",
      status: "stable",
      href: "/design-system/components/avatar",
    },
    {
      name: "Badge",
      category: "atoms",
      description: "Status indicators and labels",
      status: "stable",
      href: "/design-system/components/badge",
    },
    {
      name: "Button",
      category: "atoms",
      description: "Interactive buttons with variants",
      status: "stable",
      href: "/design-system/components/button",
    },
    {
      name: "Checkbox",
      category: "atoms",
      description: "Form checkboxes",
      status: "stable",
      href: "/design-system/components/checkbox",
    },
    {
      name: "Icon",
      category: "atoms",
      description: "Icon components",
      status: "stable",
      href: "/design-system/components/icon",
    },
    {
      name: "Input",
      category: "atoms",
      description: "Form input fields",
      status: "stable",
      href: "/design-system/components/input",
    },
    {
      name: "Logo",
      category: "atoms",
      description: "Brand logo component",
      status: "stable",
      href: "/design-system/components/logo",
    },
    {
      name: "ProgressRing",
      category: "atoms",
      description: "Circular progress indicators",
      status: "stable",
      href: "/design-system/components/progress-ring",
    },
    {
      name: "RaquestIcon",
      category: "atoms",
      description: "Custom RAQUEST icons",
      status: "stable",
      href: "/design-system/components/raquest-icon",
    },
    {
      name: "Select",
      category: "atoms",
      description: "Dropdown select inputs",
      status: "stable",
      href: "/design-system/components/select",
    },
    {
      name: "ValidationDot",
      category: "atoms",
      description: "Validation status indicators",
      status: "stable",
      href: "/design-system/components/validation-dot",
    },

    // Molecules
    {
      name: "BulkActionBar",
      category: "molecules",
      description: "Bulk action controls",
      status: "stable",
      href: "/design-system/components/bulk-action-bar",
    },
    {
      name: "FilterDropdown",
      category: "molecules",
      description: "Advanced filter dropdown with portal",
      status: "stable",
      href: "/design-system/components/filter-dropdown",
    },
    {
      name: "FilterGroup",
      category: "molecules",
      description: "Grouped filter controls",
      status: "stable",
      href: "/design-system/components/filter-group",
    },
    {
      name: "InfoItem",
      category: "molecules",
      description: "Information display items",
      status: "stable",
      href: "/design-system/components/info-item",
    },
    {
      name: "ModalTab",
      category: "molecules",
      description: "Modal tab navigation",
      status: "stable",
      href: "/design-system/components/modal-tab",
    },
    {
      name: "PeriodSelector",
      category: "molecules",
      description: "Time period selection",
      status: "stable",
      href: "/design-system/components/period-selector",
    },
    {
      name: "ProgressBar",
      category: "molecules",
      description: "Linear progress indicators",
      status: "stable",
      href: "/design-system/components/progress-bar",
    },
    {
      name: "SearchInput",
      category: "molecules",
      description: "Search input with icon",
      status: "stable",
      href: "/design-system/components/search-input",
    },
    {
      name: "StatCard",
      category: "molecules",
      description: "Statistics display cards",
      status: "stable",
      href: "/design-system/components/stat-card",
    },
    {
      name: "TableRow",
      category: "molecules",
      description: "Expandable table row with actions",
      status: "stable",
      href: "/design-system/components/table-row",
    },
    {
      name: "UserProfile",
      category: "molecules",
      description: "User profile display",
      status: "stable",
      href: "/design-system/components/user-profile",
    },

    // Organisms
    {
      name: "ControlsSection",
      category: "organisms",
      description: "Page control sections",
      status: "stable",
      href: "/design-system/components/controls-section",
    },
    {
      name: "DetailHeader",
      category: "organisms",
      description: "Detail page headers",
      status: "stable",
      href: "/design-system/components/detail-header",
    },
    {
      name: "FiltersCard",
      category: "organisms",
      description: "Filter control cards",
      status: "stable",
      href: "/design-system/components/filters-card",
    },
    {
      name: "Header",
      category: "organisms",
      description: "Application header with search",
      status: "stable",
      href: "/design-system/components/header",
    },
    {
      name: "Modal",
      category: "organisms",
      description: "Modal dialog with tabs and variants",
      status: "stable",
      href: "/design-system/components/modal",
    },
    {
      name: "ReportsTable",
      category: "organisms",
      description: "Reports data table",
      status: "stable",
      href: "/design-system/components/reports-table",
    },
    {
      name: "RequestsTable",
      category: "organisms",
      description: "Requests data table",
      status: "stable",
      href: "/design-system/components/requests-table",
    },
    {
      name: "Sidebar",
      category: "organisms",
      description: "Collapsible navigation sidebar",
      status: "stable",
      href: "/design-system/components/sidebar",
    },
    {
      name: "StatsGrid",
      category: "organisms",
      description: "Statistics grid layout",
      status: "stable",
      href: "/design-system/components/stats-grid",
    },

    // Templates
    {
      name: "DashboardLayout",
      category: "templates",
      description: "Main dashboard layout",
      status: "stable",
      href: "/design-system/components/dashboard-layout",
    },

    // Pages
    {
      name: "Dashboard",
      category: "pages",
      description: "Main dashboard page",
      status: "stable",
      href: "/design-system/components/dashboard-page",
    },
    {
      name: "ManageClients",
      category: "pages",
      description: "Client management page",
      status: "stable",
      href: "/design-system/components/manage-clients-page",
    },
    {
      name: "ManageReports",
      category: "pages",
      description: "Report management page",
      status: "stable",
      href: "/design-system/components/manage-reports-page",
    },
    {
      name: "ManageRequests",
      category: "pages",
      description: "Request management page",
      status: "stable",
      href: "/design-system/components/manage-requests-page",
    },
    {
      name: "RequestDetails",
      category: "pages",
      description: "Request details page",
      status: "stable",
      href: "/design-system/components/request-details-page",
    },
    {
      name: "SingleReport",
      category: "pages",
      description: "Single report view page",
      status: "stable",
      href: "/design-system/components/single-report-page",
    },
  ]

  const filteredComponents = components.filter((component) => {
    const matchesSearch =
      component.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      component.description.toLowerCase().includes(searchTerm.toLowerCase())
    const matchesCategory = selectedCategory === "all" || component.category === selectedCategory
    return matchesSearch && matchesCategory
  })

  const getStatusColor = (status: string) => {
    switch (status) {
      case "stable":
        return "bg-success-color-default/10 text-success-color-default border border-success-color-default/20"
      case "beta":
        return "bg-warning-color-default/10 text-warning-color-default border border-warning-color-default/20"
      case "deprecated":
        return "bg-alarm-color/10 text-alarm-color border border-alarm-color/20"
      default:
        return "bg-background-secondary text-font-secondary border border-border-default-default"
    }
  }

  return (
    <div className="min-h-screen bg-background-primary">
      {/* Header */}
      <div className="bg-surface-elevated border-b border-border-default-default">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-4 mb-2">
                <Link href="/design-system">
                  <Button variant="secondary" size="small">
                    ← Back
                  </Button>
                </Link>
                <h1 className="text-4xl font-bold text-font-primary">Components</h1>
              </div>
              <p className="text-lg text-font-secondary">
                Complete library of {components.length} UI components with documentation and real usage examples
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Search and Filters */}
        <div className="flex flex-col lg:flex-row gap-6 mb-12">
          <div className="flex-1">
            <div className="relative">
              <input
                type="text"
                placeholder="Search components by name or description..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full px-4 py-3 pl-12 bg-surface-elevated border border-border-default-default rounded-xl focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent text-font-primary placeholder:text-font-secondary"
              />
              <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-icon-secondary-default">🔍</div>
              {searchTerm && (
                <button
                  onClick={() => setSearchTerm("")}
                  className="absolute right-4 top-1/2 transform -translate-y-1/2 text-icon-secondary-default hover:text-icon-primary-default"
                >
                  ✕
                </button>
              )}
            </div>
          </div>
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`px-4 py-2 rounded-lg font-medium whitespace-nowrap transition-all border ${
                  selectedCategory === category.id
                    ? "bg-primary-500 text-white border-primary-600 shadow-sm"
                    : "bg-surface-elevated text-font-secondary border-border-default-default hover:bg-background-secondary hover:border-border-default-hover"
                }`}
              >
                {category.name} <span className="opacity-70">({category.count})</span>
              </button>
            ))}
          </div>
        </div>

        {/* Results Count */}
        {searchTerm && (
          <div className="mb-6 text-font-secondary">
            Found {filteredComponents.length} component{filteredComponents.length !== 1 ? "s" : ""} matching "
            {searchTerm}"
          </div>
        )}

        {/* Components Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredComponents.map((component) => (
            <Link key={component.name} href={component.href}>
              <Card className="p-6 hover:shadow-lg transition-all duration-200 hover:-translate-y-1 cursor-pointer border border-border-default-default hover:border-border-brand-default bg-surface-elevated h-full">
                <div className="flex items-start justify-between mb-3">
                  <h3 className="text-lg font-semibold text-font-primary">{component.name}</h3>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(component.status)}`}>
                    {component.status}
                  </span>
                </div>
                <p className="text-font-secondary text-sm mb-4 line-clamp-2">{component.description}</p>
                <div className="flex items-center justify-between">
                  <span className="px-3 py-1 bg-background-secondary text-font-primary rounded-full text-sm font-medium capitalize border border-border-default-default">
                    {component.category}
                  </span>
                  <div className="text-icon-brand-default">→</div>
                </div>
              </Card>
            </Link>
          ))}
        </div>

        {/* Empty State */}
        {filteredComponents.length === 0 && (
          <div className="text-center py-16 bg-surface-elevated rounded-2xl border border-border-default-default">
            <div className="text-6xl mb-4">🔍</div>
            <h3 className="text-xl font-semibold text-font-primary mb-2">No components found</h3>
            <p className="text-font-secondary mb-6">Try adjusting your search term or selecting a different category</p>
            <Button
              variant="secondary"
              onClick={() => {
                setSearchTerm("")
                setSelectedCategory("all")
              }}
            >
              Clear filters
            </Button>
          </div>
        )}
      </div>
    </div>
  )
}
