"use client"

import { useState } from "react"
import Link from "next/link"

export default function DesignSystemPage() {
  const [searchTerm, setSearchTerm] = useState("")

  const sections = [
    {
      title: "Foundations",
      description: "Core design tokens, colors, typography, and spacing",
      href: "/design-system/foundations",
      icon: "🎨",
      items: ["Colors", "Typography", "Spacing", "Shadows", "Border Radius"],
    },
    {
      title: "Components",
      description: "All UI components with documentation and examples",
      href: "/design-system/components",
      icon: "🧩",
      items: ["Atoms", "Molecules", "Organisms", "Templates", "Pages"],
    },
  ]

  const recentComponents = [
    { name: "Button", category: "Atoms", href: "/design-system/components/button" },
    { name: "Modal", category: "Organisms", href: "/design-system/components/modal" },
    { name: "Sidebar", category: "Organisms", href: "/design-system/components/sidebar" },
    { name: "StatCard", category: "Molecules", href: "/design-system/components/stat-card" },
    { name: "Badge", category: "Atoms", href: "/design-system/components/badge" },
    { name: "Header", category: "Organisms", href: "/design-system/components/header" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold text-slate-900 mb-2">Design System</h1>
              <p className="text-lg text-slate-600">
                Comprehensive documentation of RAQUEST's design language and components
              </p>
            </div>
            <Link href="/">
              <button className="inline-flex items-center justify-center gap-2 font-medium rounded-xl transition-all duration-200 cursor-pointer whitespace-nowrap bg-white text-slate-600 border border-slate-200 hover:bg-slate-50 hover:shadow-md hover:-translate-y-0.5 px-4 py-2.5 text-sm">
                ← Back to App
              </button>
            </Link>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Search */}
        <div className="mb-12">
          <div className="relative max-w-md">
            <input
              type="text"
              placeholder="Search components..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-4 py-3 pl-12 border border-slate-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-[#007298] focus:border-transparent"
            />
            <div className="absolute left-4 top-1/2 transform -translate-y-1/2 text-slate-400">🔍</div>
          </div>
        </div>

        {/* Main Sections */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-16">
          {sections.map((section) => (
            <Link key={section.title} href={section.href}>
              <div className="rounded-lg border bg-white text-slate-900 shadow-sm p-8 hover:shadow-lg transition-all duration-200 hover:-translate-y-1 cursor-pointer">
                <div className="flex items-start gap-4">
                  <div className="text-4xl">{section.icon}</div>
                  <div className="flex-1">
                    <h2 className="text-2xl font-bold text-slate-900 mb-2">{section.title}</h2>
                    <p className="text-slate-600 mb-4">{section.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {section.items.map((item) => (
                        <span
                          key={item}
                          className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium"
                        >
                          {item}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </Link>
          ))}
        </div>

        {/* Recent Components */}
        <div className="mb-16">
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Recently Updated Components</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {recentComponents.map((component) => (
              <Link key={component.name} href={component.href}>
                <div className="rounded-lg border bg-white text-slate-900 shadow-sm p-6 hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 cursor-pointer">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="font-semibold text-slate-900">{component.name}</h3>
                      <p className="text-sm text-slate-500">{component.category}</p>
                    </div>
                    <div className="text-slate-400">→</div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="rounded-lg border bg-white text-slate-900 shadow-sm p-6 text-center">
            <div className="text-3xl font-bold text-[#007298] mb-2">85+</div>
            <div className="text-slate-600">Components</div>
          </div>
          <div className="rounded-lg border bg-white text-slate-900 shadow-sm p-6 text-center">
            <div className="text-3xl font-bold text-[#007298] mb-2">12</div>
            <div className="text-slate-600">Design Tokens</div>
          </div>
          <div className="rounded-lg border bg-white text-slate-900 shadow-sm p-6 text-center">
            <div className="text-3xl font-bold text-[#007298] mb-2">5</div>
            <div className="text-slate-600">Page Templates</div>
          </div>
          <div className="rounded-lg border bg-white text-slate-900 shadow-sm p-6 text-center">
            <div className="text-3xl font-bold text-[#007298] mb-2">100%</div>
            <div className="text-slate-600">Documented</div>
          </div>
        </div>
      </div>
    </div>
  )
}
