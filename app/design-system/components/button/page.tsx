"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/atoms/Button"
import { Card } from "@/components/ui/card"
import { Icon } from "@/components/atoms/Icon"

export default function ButtonComponentPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  const copyToClipboard = (code: string, id: string) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(id)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const variants = [
    { name: "Primary", variant: "primary" as const, description: "Main call-to-action buttons" },
    { name: "Secondary", variant: "secondary" as const, description: "Secondary actions" },
    { name: "Success", variant: "success" as const, description: "Positive actions like approve" },
    { name: "Danger", variant: "danger" as const, description: "Destructive actions like delete" },
  ]

  const sizes = [
    { name: "Small", size: "small" as const, description: "Compact buttons for tight spaces" },
    { name: "Medium", size: "medium" as const, description: "Default button size" },
    { name: "Large", size: "large" as const, description: "Prominent buttons for main actions" },
  ]

  const contextualExamples = [
    {
      title: "Bulk Actions - Approve/Reject",
      description: "Used in bulk action bars for approving or rejecting multiple items",
      context: "Data management workflows",
      location: "BulkActionBar.tsx, ManageReports page",
      component: (
        <div className="flex gap-3 p-4 bg-slate-50 rounded-lg">
          <Button variant="success" icon={<Icon name="check" size={20} />}>
            Approve Selected
          </Button>
          <Button variant="danger" icon={<Icon name="close" size={20} />}>
            Reject Selected
          </Button>
        </div>
      ),
      code: `<Button variant="success" icon={<Icon name="check" size={20} />} onClick={onApprove}>
  Approve Selected
</Button>
<Button variant="danger" icon={<Icon name="close" size={20} />} onClick={onReject}>
  Reject Selected
</Button>`,
    },
    {
      title: "Page Controls - Refresh & Export",
      description: "Secondary actions in page control sections",
      context: "Page-level actions",
      location: "ControlsSection.tsx, Dashboard pages",
      component: (
        <div className="flex gap-3 p-4 bg-slate-50 rounded-lg">
          <Button variant="secondary" size="medium">
            Refresh Data
          </Button>
          <Button variant="secondary" size="medium">
            Export CSV
          </Button>
        </div>
      ),
      code: `<Button variant="secondary" size="medium" onClick={onRefresh}>
  Refresh Data
</Button>
<Button variant="secondary" size="medium">
  Export CSV
</Button>`,
    },
    {
      title: "Modal Actions - Download & Print",
      description: "Small action buttons in modal dialogs and detail views",
      context: "Modal dialogs and detailed views",
      location: "TaxCertificateTab.tsx, Modal components",
      component: (
        <div className="flex gap-2 p-4 bg-slate-50 rounded-lg">
          <Button size="small" variant="secondary" icon={<Icon name="download" size={14} />}>
            Download
          </Button>
          <Button size="small" variant="secondary" icon={<Icon name="printer" size={14} />}>
            Print
          </Button>
          <Button size="small" variant="secondary" icon={<Icon name="copy" size={14} />}>
            Copy XML
          </Button>
        </div>
      ),
      code: `<Button size="small" variant="secondary" icon={<Icon name="download" size={14} />}>
  Download
</Button>
<Button size="small" variant="secondary" icon={<Icon name="printer" size={14} />}>
  Print
</Button>`,
    },
    {
      title: "Dashboard Quick Actions",
      description: "Full-width secondary buttons in dashboard cards",
      context: "Dashboard quick action cards",
      location: "QuickActionsSection.tsx, Dashboard page",
      component: (
        <div className="space-y-2 p-4 bg-slate-50 rounded-lg max-w-xs">
          <Button size="small" variant="secondary" className="w-full">
            Generate Report
          </Button>
          <Button size="small" variant="secondary" className="w-full">
            Import Data
          </Button>
          <Button size="small" variant="secondary" className="w-full">
            View Analytics
          </Button>
        </div>
      ),
      code: `<Button size="small" variant="secondary" className="w-full">
  Generate Report
</Button>
<Button size="small" variant="secondary" className="w-full">
  Import Data
</Button>`,
    },
    {
      title: "Filter Controls",
      description: "Clear filters and close actions in filter components",
      context: "Filter and search interfaces",
      location: "FilterDropdown.tsx, FiltersSection.tsx",
      component: (
        <div className="flex gap-2 p-4 bg-slate-50 rounded-lg">
          <Button variant="secondary" size="small" className="h-9 px-6 text-sm">
            Close
          </Button>
          <Button size="small" variant="secondary">
            Clear Filters
          </Button>
        </div>
      ),
      code: `<Button variant="secondary" size="small" className="h-9 px-6 text-sm" onClick={() => setIsOpen(false)}>
  Close
</Button>
<Button size="small" variant="secondary" onClick={onClearFilters}>
  Clear Filters
</Button>`,
    },
  ]

  const examples = [
    {
      title: "Basic Usage",
      code: `import { Button } from "@/components/atoms/Button"

<Button variant="primary">
  Click me
</Button>`,
      component: <Button variant="primary">Click me</Button>,
    },
    {
      title: "With Icon",
      code: `import { Button } from "@/components/atoms/Button"

<Button variant="primary" icon="📊">
  View Reports
</Button>`,
      component: (
        <Button variant="primary" icon="📊">
          View Reports
        </Button>
      ),
    },
    {
      title: "Disabled State",
      code: `import { Button } from "@/components/atoms/Button"

<Button variant="primary" disabled>
  Disabled Button
</Button>`,
      component: (
        <Button variant="primary" disabled>
          Disabled Button
        </Button>
      ),
    },
  ]

  const designTokens = [
    {
      token: "Primary Background",
      value: "linear-gradient(to right, #007298, #0891b2)",
      usage: "Primary variant background",
    },
    { token: "Secondary Background", value: "white", usage: "Secondary variant background" },
    { token: "Border Radius", value: "0.75rem (12px)", usage: "All button variants" },
    { token: "Padding Small", value: "0.75rem 0.75rem (12px 12px)", usage: "Small size buttons" },
    { token: "Padding Medium", value: "0.625rem 1rem (10px 16px)", usage: "Medium size buttons" },
    { token: "Padding Large", value: "0.75rem 1.5rem (12px 24px)", usage: "Large size buttons" },
    { token: "Font Weight", value: "500 (medium)", usage: "All button text" },
    { token: "Transition", value: "all 200ms", usage: "Hover and focus states" },
  ]

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-slate-100">
      {/* Header */}
      <div className="bg-white border-b border-slate-200">
        <div className="max-w-7xl mx-auto px-6 py-8">
          <div className="flex items-center justify-between">
            <div>
              <div className="flex items-center gap-4 mb-2">
                <Link href="/design-system/components">
                  <Button variant="secondary" size="small">
                    ← Back to Components
                  </Button>
                </Link>
                <h1 className="text-4xl font-bold text-slate-900">Button</h1>
              </div>
              <p className="text-lg text-slate-600">Interactive button component with multiple variants and sizes</p>
            </div>
            <div className="flex gap-2">
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">Stable</span>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">Atom</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12 space-y-12">
        {/* Overview */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Overview</h2>
          <Card className="p-6 border-0 bg-white">
            <p className="text-slate-700 mb-4">
              The Button component is a fundamental interactive element used throughout the application. It supports
              multiple variants for different use cases and includes built-in hover effects and accessibility features.
            </p>
            <div className="flex flex-wrap gap-4">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary">Secondary</Button>
              <Button variant="success">Success</Button>
              <Button variant="danger">Danger</Button>
            </div>
          </Card>
        </section>

        {/* Contextual Examples */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Real Usage Examples</h2>
          <p className="text-slate-600 mb-6">
            See how buttons are actually used throughout the RAQUEST application in different contexts and workflows.
          </p>
          <div className="space-y-6">
            {contextualExamples.map((example, index) => (
              <Card key={index} className="p-8 border-0 bg-white">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">{example.title}</h3>
                    <p className="text-slate-600 mt-1">{example.description}</p>
                    <div className="flex items-center gap-4 mt-2">
                      <span className="text-sm text-slate-500">
                        <strong>Context:</strong> {example.context}
                      </span>
                      <span className="text-sm text-slate-500">
                        <strong>Location:</strong> {example.location}
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => copyToClipboard(example.code, `contextual-${index}`)}
                    className="px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded text-sm font-medium transition-colors"
                  >
                    {copiedCode === `contextual-${index}` ? "Copied!" : "Copy"}
                  </button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-sm font-medium text-slate-700 mb-3">Real Usage Preview</h4>
                    <div className="border border-slate-200 rounded-lg bg-white">{example.component}</div>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-slate-700 mb-3">Implementation</h4>
                    <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg text-sm overflow-x-auto">
                      <code>{example.code}</code>
                    </pre>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Variants */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Variants</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {variants.map((variant) => (
              <Card key={variant.name} className="p-6 border-0 bg-white">
                <div className="flex items-center justify-between mb-4">
                  <div>
                    <h3 className="text-lg font-semibold text-slate-900">{variant.name}</h3>
                    <p className="text-slate-600 text-sm">{variant.description}</p>
                  </div>
                  <Button variant={variant.variant}>Example</Button>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg">
                  <code className="text-sm text-slate-800">
                    {`<Button variant="${variant.variant}">Example</Button>`}
                  </code>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Sizes */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Sizes</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {sizes.map((size) => (
              <Card key={size.name} className="p-6 border-0 bg-white">
                <div className="text-center mb-4">
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{size.name}</h3>
                  <p className="text-slate-600 text-sm mb-4">{size.description}</p>
                  <Button variant="primary" size={size.size}>
                    Example
                  </Button>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg">
                  <code className="text-sm text-slate-800">{`<Button size="${size.size}">Example</Button>`}</code>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Basic Examples */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Basic Usage Examples</h2>
          <div className="space-y-6">
            {examples.map((example, index) => (
              <Card key={index} className="p-6 border-0 bg-white">
                <div className="flex items-start justify-between mb-4">
                  <h3 className="text-lg font-semibold text-slate-900">{example.title}</h3>
                  <button
                    onClick={() => copyToClipboard(example.code, `example-${index}`)}
                    className="px-3 py-1 bg-slate-100 hover:bg-slate-200 rounded text-sm font-medium transition-colors"
                  >
                    {copiedCode === `example-${index}` ? "Copied!" : "Copy"}
                  </button>
                </div>
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                  <div>
                    <h4 className="text-sm font-medium text-slate-700 mb-2">Preview</h4>
                    <div className="p-4 border border-slate-200 rounded-lg bg-slate-50 flex items-center justify-center">
                      {example.component}
                    </div>
                  </div>
                  <div>
                    <h4 className="text-sm font-medium text-slate-700 mb-2">Code</h4>
                    <pre className="bg-slate-900 text-slate-100 p-4 rounded-lg text-sm overflow-x-auto">
                      <code>{example.code}</code>
                    </pre>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Design Tokens */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Design Tokens</h2>
          <Card className="p-6 border-0 bg-white">
            <div className="space-y-4">
              {designTokens.map((token, index) => (
                <div
                  key={index}
                  className="flex items-center justify-between py-3 border-b border-slate-100 last:border-b-0"
                >
                  <div className="flex-1">
                    <h4 className="font-medium text-slate-900">{token.token}</h4>
                    <p className="text-sm text-slate-600">{token.usage}</p>
                  </div>
                  <code className="bg-slate-100 px-3 py-1 rounded text-sm text-slate-800">{token.value}</code>
                </div>
              ))}
            </div>
          </Card>
        </section>

        {/* Accessibility */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Accessibility</h2>
          <Card className="p-6 border-0 bg-white">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Keyboard Navigation</h3>
                <ul className="list-disc list-inside text-slate-700 space-y-1">
                  <li>
                    <kbd className="bg-slate-100 px-2 py-1 rounded text-sm">Tab</kbd> - Focus the button
                  </li>
                  <li>
                    <kbd className="bg-slate-100 px-2 py-1 rounded text-sm">Enter</kbd> or{" "}
                    <kbd className="bg-slate-100 px-2 py-1 rounded text-sm">Space</kbd> - Activate the button
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">ARIA Attributes</h3>
                <ul className="list-disc list-inside text-slate-700 space-y-1">
                  <li>Inherits all standard button ARIA attributes</li>
                  <li>
                    Supports <code>aria-label</code> for screen readers
                  </li>
                  <li>
                    Properly handles <code>disabled</code> state
                  </li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Color Contrast</h3>
                <ul className="list-disc list-inside text-slate-700 space-y-1">
                  <li>All variants meet WCAG AA contrast requirements</li>
                  <li>Focus states provide clear visual indication</li>
                </ul>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  )
}
