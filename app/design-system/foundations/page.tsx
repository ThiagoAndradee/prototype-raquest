"use client"

import Link from "next/link"
import { Button } from "@/components/atoms/Button"
import { Card } from "@/components/ui/card"

export default function FoundationsPage() {
  // Extract color values from CSS variables
  const brandColors = [
    {
      name: "Primary",
      description: "Main brand color with full tonal range",
      baseHex: "#007298",
      tones: {
        50: "#f0f9ff",
        100: "#e0f2fe",
        200: "#bae6fd",
        300: "#7dd3fc",
        400: "#38bdf8",
        500: "#007298",
        600: "#0284c7",
        700: "#0369a1",
        800: "#075985",
        900: "#0c4a6e",
      },
    },
    {
      name: "Secondary",
      description: "Secondary brand color with full tonal range",
      baseHex: "#64748b",
      tones: {
        50: "#f8fafc",
        100: "#f1f5f9",
        200: "#e2e8f0",
        300: "#cbd5e1",
        400: "#94a3b8",
        500: "#64748b",
        600: "#475569",
        700: "#334155",
        800: "#1e293b",
        900: "#0f172a",
      },
    },
    {
      name: "Accent",
      description: "Accent color for highlights and special elements",
      baseHex: "#10b981",
      tones: {
        50: "#ecfdf5",
        100: "#d1fae5",
        200: "#a7f3d0",
        300: "#6ee7b7",
        400: "#34d399",
        500: "#10b981",
        600: "#059669",
        700: "#047857",
        800: "#065f46",
        900: "#064e3b",
      },
    },
  ]

  const semanticColors = {
    background: [
      { name: "background-primary", value: "#ffffff", description: "Main background color" },
      { name: "background-primary-hover", value: "#f8fafc", description: "Primary background hover state" },
      { name: "background-primary-active", value: "#f1f5f9", description: "Primary background active state" },
      { name: "background-secondary", value: "#f1f5f9", description: "Secondary background color" },
      {
        name: "background-secondary-hover",
        value: "#e2e8f0",
        description: "Secondary background hover state",
      },
      {
        name: "background-secondary-active",
        value: "#cbd5e1",
        description: "Secondary background active state",
      },
      { name: "background-dark", value: "#0f172a", description: "Dark background color" },
      { name: "background-disabled", value: "#f8fafc", description: "Disabled background color" },
    ],
    surface: [
      { name: "surface-dark", value: "#1e293b", description: "Dark surface color" },
      { name: "surface-secondary", value: "#f1f5f9", description: "Secondary surface color" },
      { name: "surface-brand", value: "#007298", description: "Brand surface color" },
      { name: "surface-elevated", value: "#ffffff", description: "Elevated surface with shadow" },
      { name: "surface-overlay", value: "#00000080", description: "Overlay surface for modals" },
    ],
    feedback: [
      { name: "alarm-color", value: "#ef4444", description: "Critical alarm color" },
      { name: "success-color-default", value: "#10b981", description: "Success state color" },
      { name: "success-color-hover", value: "#059669", description: "Success hover state" },
      { name: "success-color-active", value: "#047857", description: "Success active state" },
      { name: "warning-color-default", value: "#f59e0b", description: "Warning state color" },
      { name: "warning-color-hover", value: "#d97706", description: "Warning hover state" },
      { name: "warning-color-active", value: "#b45309", description: "Warning active state" },
      { name: "info-color-default", value: "#3b82f6", description: "Info state color" },
      { name: "info-color-hover", value: "#2563eb", description: "Info hover state" },
      { name: "info-color-active", value: "#1d4ed8", description: "Info active state" },
    ],
    border: [
      { name: "border-default-default", value: "#e2e8f0", description: "Default border color" },
      { name: "border-default-hover", value: "#cbd5e1", description: "Default border hover" },
      { name: "border-dark-default", value: "#1e293b", description: "Dark border color" },
      { name: "border-dark-hover", value: "#334155", description: "Dark border hover" },
      { name: "border-brand-default", value: "#007298", description: "Brand border color" },
      { name: "border-brand-hover", value: "#0369a1", description: "Brand border hover" },
      { name: "border-success-default", value: "#10b981", description: "Success border color" },
      { name: "border-success-hover", value: "#059669", description: "Success border hover" },
      { name: "border-error-default", value: "#ef4444", description: "Error border color" },
      { name: "border-error-hover", value: "#dc2626", description: "Error border hover" },
      { name: "border-warning-default", value: "#f59e0b", description: "Warning border color" },
      { name: "border-warning-hover", value: "#d97706", description: "Warning border hover" },
    ],
    icon: [
      { name: "icon-primary-default", value: "#0f172a", description: "Primary icon color" },
      { name: "icon-primary-hover", value: "#1e293b", description: "Primary icon hover" },
      { name: "icon-secondary-default", value: "#64748b", description: "Secondary icon color" },
      { name: "icon-secondary-hover", value: "#475569", description: "Secondary icon hover" },
      { name: "icon-light-default", value: "#f8fafc", description: "Light icon color" },
      { name: "icon-light-hover", value: "#ffffff", description: "Light icon hover" },
      { name: "icon-destructive-default", value: "#ef4444", description: "Destructive icon color" },
      { name: "icon-destructive-hover", value: "#dc2626", description: "Destructive icon hover" },
      { name: "icon-success-default", value: "#10b981", description: "Success icon color" },
      { name: "icon-success-hover", value: "#059669", description: "Success icon hover" },
    ],
    font: [
      { name: "font-primary", value: "#0f172a", description: "Primary text color" },
      { name: "font-primary-hover", value: "#1e293b", description: "Primary text hover" },
      { name: "font-secondary", value: "#64748b", description: "Secondary text color" },
      { name: "font-secondary-hover", value: "#475569", description: "Secondary text hover" },
      { name: "font-light", value: "#f8fafc", description: "Light text color" },
      { name: "font-light-hover", value: "#ffffff", description: "Light text hover" },
      { name: "font-disabled", value: "#94a3b8", description: "Disabled text color" },
      { name: "font-brand", value: "#007298", description: "Brand text color" },
      { name: "font-brand-hover", value: "#0369a1", description: "Brand text hover" },
      { name: "font-destructive", value: "#ef4444", description: "Destructive text color" },
      { name: "font-destructive-hover", value: "#dc2626", description: "Destructive text hover" },
    ],
  }

  const globalColors = [
    {
      name: "Red",
      description: "Tailwind Red color palette",
      tones: {
        50: "#fef2f2",
        100: "#fee2e2",
        200: "#fecaca",
        300: "#fca5a5",
        400: "#f87171",
        500: "#ef4444",
        600: "#dc2626",
        700: "#b91c1c",
        800: "#991b1b",
        900: "#7f1d1d",
      },
    },
    {
      name: "Gray",
      description: "Tailwind Gray color palette",
      tones: {
        50: "#f9fafb",
        100: "#f3f4f6",
        200: "#e5e7eb",
        300: "#d1d5db",
        400: "#9ca3af",
        500: "#6b7280",
        600: "#4b5563",
        700: "#374151",
        800: "#1f2937",
        900: "#111827",
      },
    },
    {
      name: "Yellow",
      description: "Tailwind Yellow color palette",
      tones: {
        50: "#fffbeb",
        100: "#fef3c7",
        200: "#fde68a",
        300: "#fcd34d",
        400: "#fbbf24",
        500: "#f59e0b",
        600: "#d97706",
        700: "#b45309",
        800: "#92400e",
        900: "#78350f",
      },
    },
    {
      name: "Green",
      description: "Tailwind Green color palette",
      tones: {
        50: "#ecfdf5",
        100: "#d1fae5",
        200: "#a7f3d0",
        300: "#6ee7b7",
        400: "#34d399",
        500: "#10b981",
        600: "#059669",
        700: "#047857",
        800: "#065f46",
        900: "#064e3b",
      },
    },
    {
      name: "Blue",
      description: "Tailwind Blue color palette",
      tones: {
        50: "#eff6ff",
        100: "#dbeafe",
        200: "#bfdbfe",
        300: "#93c5fd",
        400: "#60a5fa",
        500: "#3b82f6",
        600: "#2563eb",
        700: "#1d4ed8",
        800: "#1e40af",
        900: "#1e3a8a",
      },
    },
    {
      name: "Indigo",
      description: "Tailwind Indigo color palette",
      tones: {
        50: "#eef2ff",
        100: "#e0e7ff",
        200: "#c7d2fe",
        300: "#a5b4fc",
        400: "#818cf8",
        500: "#6366f1",
        600: "#4f46e5",
        700: "#4338ca",
        800: "#3730a3",
        900: "#312e81",
      },
    },
    {
      name: "Purple",
      description: "Tailwind Purple color palette",
      tones: {
        50: "#fdf2f8",
        100: "#fce7f3",
        200: "#fbcfe8",
        300: "#f9a8d4",
        400: "#f472b6",
        500: "#ec4899",
        600: "#db2777",
        700: "#be185d",
        800: "#9d174d",
        900: "#831843",
      },
    },
    {
      name: "Pink",
      description: "Tailwind Pink color palette",
      tones: {
        50: "#fdf2f8",
        100: "#fce7f3",
        200: "#fbcfe8",
        300: "#f9a8d4",
        400: "#f472b6",
        500: "#ec4899",
        600: "#db2777",
        700: "#be185d",
        800: "#9d174d",
        900: "#831843",
      },
    },
  ]

  const typography = [
    {
      name: "Font Family",
      value: "Inter, system-ui, sans-serif",
      description: "Primary font family for all text",
      cssClass: "font-sans",
      example: "The quick brown fox jumps over the lazy dog",
      details: {
        fontFamily: "Inter",
        fallback: "system-ui, sans-serif",
      },
    },
    {
      name: "Heading 1",
      value: "text-4xl font-bold",
      description: "Main page titles",
      cssClass: "text-4xl font-bold",
      example: "Dashboard",
      details: {
        fontSize: "36px / 2.25rem",
        lineHeight: "40px / 2.5rem",
        fontWeight: "700",
        letterSpacing: "-0.025em",
        fontFamily: "Inter",
      },
    },
    {
      name: "Heading 2",
      value: "text-2xl font-bold",
      description: "Section headings",
      cssClass: "text-2xl font-bold",
      example: "Manage Reports",
      details: {
        fontSize: "24px / 1.5rem",
        lineHeight: "32px / 2rem",
        fontWeight: "700",
        letterSpacing: "-0.025em",
        fontFamily: "Inter",
      },
    },
    {
      name: "Heading 3",
      value: "text-xl font-semibold",
      description: "Subsection headings",
      cssClass: "text-xl font-semibold",
      example: "Recent Activity",
      details: {
        fontSize: "20px / 1.25rem",
        lineHeight: "28px / 1.75rem",
        fontWeight: "600",
        letterSpacing: "-0.025em",
        fontFamily: "Inter",
      },
    },
    {
      name: "Body Text",
      value: "text-base",
      description: "Regular body text",
      cssClass: "text-base",
      example: "This is regular body text used throughout the application.",
      details: {
        fontSize: "16px / 1rem",
        lineHeight: "24px / 1.5rem",
        fontWeight: "400",
        letterSpacing: "0em",
        fontFamily: "Inter",
      },
    },
    {
      name: "Small Text",
      value: "text-sm",
      description: "Secondary information, captions",
      cssClass: "text-sm text-slate-600",
      example: "Last updated 2 hours ago",
      details: {
        fontSize: "14px / 0.875rem",
        lineHeight: "20px / 1.25rem",
        fontWeight: "400",
        letterSpacing: "0em",
        fontFamily: "Inter",
      },
    },
  ]

  const spacing = [
    { name: "xs", value: "0.25rem", pixels: "4px", tailwind: "p-1", rem: "0.25rem" },
    { name: "sm", value: "0.5rem", pixels: "8px", tailwind: "p-2", rem: "0.5rem" },
    { name: "md", value: "0.75rem", pixels: "12px", tailwind: "p-3", rem: "0.75rem" },
    { name: "lg", value: "1rem", pixels: "16px", tailwind: "p-4", rem: "1rem" },
    { name: "xl", value: "1.25rem", pixels: "20px", tailwind: "p-5", rem: "1.25rem" },
    { name: "2xl", value: "1.5rem", pixels: "24px", tailwind: "p-6", rem: "1.5rem" },
    { name: "3xl", value: "2rem", pixels: "32px", tailwind: "p-8", rem: "2rem" },
    { name: "4xl", value: "2.5rem", pixels: "40px", tailwind: "p-10", rem: "2.5rem" },
    { name: "5xl", value: "3rem", pixels: "48px", tailwind: "p-12", rem: "3rem" },
    { name: "6xl", value: "4rem", pixels: "64px", tailwind: "p-16", rem: "4rem" },
  ]

  const shadows = [
    {
      name: "sm",
      value: "0 1px 2px 0 #0000000d",
      tailwind: "shadow-sm",
      details: {
        x: "0px",
        y: "1px",
        blur: "2px",
        spread: "0px",
        color: "#0000000d",
      },
    },
    {
      name: "md",
      value: "0 4px 6px -1px #0000001a",
      tailwind: "shadow-md",
      details: {
        x: "0px",
        y: "4px",
        blur: "6px",
        spread: "-1px",
        color: "#0000001a",
      },
    },
    {
      name: "lg",
      value: "0 10px 15px -3px #0000001a",
      tailwind: "shadow-lg",
      details: {
        x: "0px",
        y: "10px",
        blur: "15px",
        spread: "-3px",
        color: "#0000001a",
      },
    },
    {
      name: "xl",
      value: "0 20px 25px -5px #0000001a",
      tailwind: "shadow-xl",
      details: {
        x: "0px",
        y: "20px",
        blur: "25px",
        spread: "-5px",
        color: "#0000001a",
      },
    },
  ]

  const borderRadius = [
    { name: "sm", value: "4px", pixels: "4px", tailwind: "rounded-sm", rem: "0.25rem" },
    { name: "md", value: "6px", pixels: "6px", tailwind: "rounded-md", rem: "0.375rem" },
    { name: "lg", value: "8px", pixels: "8px", tailwind: "rounded-lg", rem: "0.5rem" },
    { name: "xl", value: "12px", pixels: "12px", tailwind: "rounded-xl", rem: "0.75rem" },
    { name: "2xl", value: "16px", pixels: "16px", tailwind: "rounded-2xl", rem: "1rem" },
    { name: "3xl", value: "24px", pixels: "24px", tailwind: "rounded-3xl", rem: "1.5rem" },
    { name: "full", value: "9999px", pixels: "∞", tailwind: "rounded-full", rem: "∞" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-4 mb-2">
                <Link href="/design-system">
                  <Button variant="secondary" size="small">
                    ← Back
                  </Button>
                </Link>
                <h1 className="text-4xl font-bold text-slate-900">Foundations</h1>
              </div>
              <p className="text-lg text-slate-600">Core design tokens that form the foundation of our design system</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 space-y-16">
        {/* Brand Colors */}
        <section>
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Brand Colors</h2>
          <p className="text-slate-600 mb-8">Primary brand colors with complete tonal ranges from 50 to 900</p>
          <div className="space-y-8">
            {brandColors.map((brand) => (
              <Card key={brand.name} className="p-6 border-0 bg-white">
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">{brand.name}</h3>
                  <p className="text-slate-600">{brand.description}</p>
                </div>
                <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
                  {Object.entries(brand.tones).map(([tone, hex]) => (
                    <div key={tone} className="text-center">
                      <div
                        className="w-full h-16 rounded-lg border border-slate-200 mb-2"
                        style={{ backgroundColor: hex }}
                      />
                      <div className="text-xs font-medium text-slate-700">{tone}</div>
                      <div className="text-xs text-slate-500 font-mono">{hex}</div>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Semantic Colors */}
        <section>
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Semantic Colors</h2>
          <p className="text-slate-600 mb-8">
            Semantic color tokens organized by usage category with hover and active states
          </p>

          {Object.entries(semanticColors).map(([category, colors]) => (
            <div key={category} className="mb-12">
              <h3 className="text-2xl font-semibold text-slate-900 mb-6 capitalize">{category}</h3>
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                {colors.map((color) => (
                  <Card key={color.name} className="p-4 border-0 bg-white">
                    <div className="flex items-center gap-4">
                      <div
                        className="w-12 h-12 rounded-lg border border-slate-200 flex-shrink-0"
                        style={{ backgroundColor: color.value }}
                      />
                      <div className="flex-1 min-w-0">
                        <h4 className="text-sm font-semibold text-slate-900 mb-1">{color.name}</h4>
                        <p className="text-xs text-slate-600 mb-2">{color.description}</p>
                        <code className="text-xs bg-slate-100 px-2 py-1 rounded text-slate-800 block">
                          {color.value}
                        </code>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            </div>
          ))}
        </section>

        {/* Global Colors */}
        <section>
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Global Colors</h2>
          <p className="text-slate-600 mb-8">Standard Tailwind CSS color palettes available throughout the system</p>
          <div className="space-y-8">
            {globalColors.map((colorFamily) => (
              <Card key={colorFamily.name} className="p-6 border-0 bg-white">
                <div className="mb-6">
                  <h3 className="text-xl font-semibold text-slate-900 mb-2">{colorFamily.name}</h3>
                  <p className="text-slate-600">{colorFamily.description}</p>
                </div>
                <div className="grid grid-cols-5 md:grid-cols-10 gap-2">
                  {Object.entries(colorFamily.tones).map(([tone, hex]) => (
                    <div key={tone} className="text-center">
                      <div
                        className="w-full h-16 rounded-lg border border-slate-200 mb-2"
                        style={{ backgroundColor: hex }}
                      />
                      <div className="text-xs font-medium text-slate-700">{tone}</div>
                      <div className="text-xs text-slate-500 font-mono">{hex}</div>
                      <div className="text-xs text-slate-400 mt-1">
                        {colorFamily.name.toLowerCase()}-{tone}
                      </div>
                    </div>
                  ))}
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Typography */}
        <section>
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Typography</h2>
          <div className="space-y-6">
            {typography.map((type) => (
              <Card key={type.name} className="p-6 border-0 bg-white">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900 mb-2">{type.name}</h3>
                    <p className="text-slate-600 text-sm mb-3">{type.description}</p>
                    <div className="space-y-2 text-sm">
                      <div className="flex justify-between">
                        <span className="text-slate-500">Tailwind:</span>
                        <code className="bg-slate-100 px-2 py-1 rounded text-slate-800">{type.cssClass}</code>
                      </div>
                      {type.details && (
                        <div className="space-y-1 text-xs text-slate-600 bg-slate-50 p-3 rounded">
                          <div>
                            <strong>Font Size:</strong> {type.details.fontSize}
                          </div>
                          <div>
                            <strong>Line Height:</strong> {type.details.lineHeight}
                          </div>
                          <div>
                            <strong>Font Weight:</strong> {type.details.fontWeight}
                          </div>
                          <div>
                            <strong>Letter Spacing:</strong> {type.details.letterSpacing}
                          </div>
                          <div>
                            <strong>Font Family:</strong> {type.details.fontFamily}
                          </div>
                        </div>
                      )}
                    </div>
                  </div>
                  <div className="flex items-center">
                    <div className={type.cssClass}>{type.example}</div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Spacing */}
        <section>
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Spacing Scale</h2>
          <Card className="p-6 border-0 bg-white">
            <div className="space-y-4">
              {spacing.map((space) => (
                <div key={space.name} className="flex items-center gap-6">
                  <div className="w-16 text-sm font-medium text-slate-700">{space.name}</div>
                  <div className="w-24 text-sm text-slate-500">{space.pixels}</div>
                  <div className="w-24 text-sm text-slate-500">{space.rem}</div>
                  <div className="w-32">
                    <code className="bg-slate-100 px-2 py-1 rounded text-slate-800 text-sm">{space.tailwind}</code>
                  </div>
                  <div className="flex-1">
                    <div className="bg-[#007298] h-4" style={{ width: space.value }} />
                  </div>
                </div>
              ))}
            </div>
          </Card>
        </section>

        {/* Shadows */}
        <section>
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Shadows</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {shadows.map((shadow) => (
              <Card key={shadow.name} className="p-6 border-0 bg-white">
                <div className={`w-full h-20 bg-white rounded-xl ${shadow.tailwind} mb-4 border border-slate-100`} />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{shadow.name}</h3>
                <code className="bg-slate-100 px-2 py-1 rounded text-slate-800 text-sm block mb-2">
                  {shadow.tailwind}
                </code>
                <div className="text-xs text-slate-600 bg-slate-50 p-2 rounded space-y-1">
                  <div>
                    <strong>X:</strong> {shadow.details.x}
                  </div>
                  <div>
                    <strong>Y:</strong> {shadow.details.y}
                  </div>
                  <div>
                    <strong>Blur:</strong> {shadow.details.blur}
                  </div>
                  <div>
                    <strong>Spread:</strong> {shadow.details.spread}
                  </div>
                  <div>
                    <strong>Color:</strong> {shadow.details.color}
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Border Radius */}
        <section>
          <h2 className="text-3xl font-bold text-slate-900 mb-8">Border Radius</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {borderRadius.map((radius) => (
              <Card key={radius.name} className="p-6 border-0 bg-white">
                <div className={`w-20 h-20 bg-[#007298] ${radius.tailwind} mb-4`} />
                <h3 className="text-lg font-semibold text-slate-900 mb-2">{radius.name}</h3>
                <div className="space-y-1 text-sm">
                  <code className="bg-slate-100 px-2 py-1 rounded text-slate-800 block">{radius.tailwind}</code>
                  <div className="text-xs text-slate-600 bg-slate-50 p-2 rounded">
                    <div>
                      <strong>Pixels:</strong> {radius.pixels}
                    </div>
                    <div>
                      <strong>Rem:</strong> {radius.rem}
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  )
}
