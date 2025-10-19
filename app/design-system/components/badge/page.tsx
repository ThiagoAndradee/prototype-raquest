"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/atoms/Button"
import { Badge } from "@/components/atoms/Badge"
import { Card } from "@/components/ui/card"

export default function BadgeComponentPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  const copyToClipboard = (code: string, id: string) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(id)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const variants = [
    { name: "Default", variant: "default" as const, description: "Neutral information badges" },
    { name: "Primary", variant: "primary" as const, description: "Primary brand information" },
    { name: "Success", variant: "success" as const, description: "Positive status indicators" },
    { name: "Warning", variant: "warning" as const, description: "Warning or attention states" },
    { name: "Danger", variant: "danger" as const, description: "Error or critical states" },
    { name: "Info", variant: "info" as const, description: "Informational content" },
  ]

  const sizes = [
    { name: "Small", size: "small" as const, description: "Compact badges for tight spaces" },
    { name: "Medium", size: "medium" as const, description: "Default badge size" },
  ]

  const contextualExamples = [
    {
      title: "Status Indicators in Reports",
      description: "Used to show processing states and report statuses",
      context: "Report management and processing workflows",
      location: "TaxCertificateTab.tsx, OverviewTab.tsx",
      component: (
        <div className="flex flex-wrap gap-3 p-4 bg-slate-50 rounded-lg">
          <Badge variant="warning">Processing</Badge>
          <Badge variant="success">Certified</Badge>
          <Badge variant="info">Submitted</Badge>
          <Badge variant="danger">Overclaiming Detected</Badge>
        </div>
      ),
      code: `<Badge variant="warning">{selectedReport.state}</Badge>
<Badge variant="success">Certified</Badge>
<Badge variant="info">{selectedReport.state}</Badge>
<Badge variant="danger">Overclaiming Detected</Badge>`,
    },
    {
      title: "User and System Information",
      description: "Display user roles, tenant information, and system status",
      context: "Dashboard welcome section and user profiles",
      location: "WelcomeSection.tsx, OverviewTab.tsx",
      component: (
        <div className="flex flex-wrap gap-3 p-4 bg-slate-50 rounded-lg">
          <Badge variant="info">RAQUEST Bank</Badge>
          <Badge variant="success">Active</Badge>
          <Badge variant="default">Last sync: 2 min ago</Badge>
          <Badge variant="primary">Creditor</Badge>
        </div>
      ),
      code: `<Badge variant="info">{userTenant}</Badge>
<Badge variant="success">Active</Badge>
<Badge variant="default">Last sync: 2 min ago</Badge>
<Badge variant="primary">Creditor</Badge>`,
    },
    {
      title: "Transaction Types and States",
      description: "Categorize transaction types and their validation states",
      context: "Transaction details and financial data",
      location: "TransactionsNewTab.tsx, modal tabs",
      component: (
        <div className="flex flex-wrap gap-3 p-4 bg-slate-50 rounded-lg">
          <Badge variant="success">Acquisition</Badge>
          <Badge variant="danger">Disposal</Badge>
          <Badge variant="success">Yes</Badge>
          <Badge variant="danger">No</Badge>
        </div>
      ),
      code: `<Badge variant="success">Acquisition</Badge>
<Badge variant="danger">Disposal</Badge>
<Badge variant="success">Yes</Badge>
<Badge variant="danger">No</Badge>`,
    },
    {
      title: "Client and Report Classification",
      description: "Classify client types, report types, and depot information",
      context: "Client management and report categorization",
      location: "OverviewTab.tsx, client management",
      component: (
        <div className="flex flex-wrap gap-3 p-4 bg-slate-50 rounded-lg">
          <Badge variant="info">Institutional</Badge>
          <Badge variant="primary">Tax Certificate</Badge>
          <Badge variant="success">A-Depot</Badge>
          <Badge variant="warning">B-Depot</Badge>
        </div>
      ),
      code: `<Badge variant="info">{selectedReport.clientType}</Badge>
<Badge variant="primary">{selectedReport.reportType}</Badge>
<Badge variant={selectedReport.depotType === "A-Depot" ? "success" : "warning"}>
  {selectedReport.depotType}
</Badge>`,
    },
    {
      title: "Filter Tags",
      description: "Show active filters in filter components",
      context: "Search and filtering interfaces",
      location: "FiltersCard.tsx, filter components",
      component: (
        <div className="flex flex-wrap gap-2 p-4 bg-slate-50 rounded-lg">
          <Badge variant="secondary" className="flex items-center gap-1">
            Status: Active
            <button className="ml-1 text-xs">×</button>
          </Badge>
          <Badge variant="secondary" className="flex items-center gap-1">
            Type: Report
            <button className="ml-1 text-xs">×</button>
          </Badge>
        </div>
      ),
      code: `<Badge key={key} variant="secondary" className="flex items-center gap-1">
  {filterLabel}
  <button onClick={() => removeFilter(key)}>×</button>
</Badge>`,
    },
  ]

  const examples = [
    {
      title: "Basic Usage",
      code: `import { Badge } from "@/components/atoms/Badge"

<Badge variant="primary">
  Primary Badge
</Badge>`,
      component: <Badge variant="primary">Primary Badge</Badge>,
    },
    {
      title: "Different Variants",
      code: `import { Badge } from "@/components/atoms/Badge"

<Badge variant="success">Success</Badge>
<Badge variant="warning">Warning</Badge>
<Badge variant="danger">Error</Badge>`,
      component: (
        <div className="flex gap-2">
          <Badge variant="success">Success</Badge>
          <Badge variant="warning">Warning</Badge>
          <Badge variant="danger">Error</Badge>
        </div>
      ),
    },
    {
      title: "Small Size",
      code: `import { Badge } from "@/components/atoms/Badge"

<Badge variant="info" size="small">
  Small Badge
</Badge>`,
      component: (
        <Badge variant="info" size="small">
          Small Badge
        </Badge>
      ),
    },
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
                <h1 className="text-4xl font-bold text-slate-900">Badge</h1>
              </div>
              <p className="text-lg text-slate-600">Status indicators and labels for categorizing content</p>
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
              The Badge component is used to display status indicators, labels, and categorization tags throughout the
              application. It provides visual context for different states and types of information.
            </p>
            <div className="flex flex-wrap gap-3">
              <Badge variant="default">Default</Badge>
              <Badge variant="primary">Primary</Badge>
              <Badge variant="success">Success</Badge>
              <Badge variant="warning">Warning</Badge>
              <Badge variant="danger">Danger</Badge>
              <Badge variant="info">Info</Badge>
            </div>
          </Card>
        </section>

        {/* Real Usage Examples */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Real Usage Examples</h2>
          <p className="text-slate-600 mb-6">
            See how badges are used throughout the RAQUEST application to provide status information and categorization.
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
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {variants.map((variant) => (
              <Card key={variant.name} className="p-6 border-0 bg-white">
                <div className="text-center mb-4">
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{variant.name}</h3>
                  <p className="text-slate-600 text-sm mb-4">{variant.description}</p>
                  <Badge variant={variant.variant}>Example</Badge>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg">
                  <code className="text-sm text-slate-800">
                    {`<Badge variant="${variant.variant}">Example</Badge>`}
                  </code>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Sizes */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Sizes</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {sizes.map((size) => (
              <Card key={size.name} className="p-6 border-0 bg-white">
                <div className="text-center mb-4">
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">{size.name}</h3>
                  <p className="text-slate-600 text-sm mb-4">{size.description}</p>
                  <Badge variant="primary" size={size.size}>
                    Example
                  </Badge>
                </div>
                <div className="bg-slate-50 p-4 rounded-lg">
                  <code className="text-sm text-slate-800">{`<Badge size="${size.size}">Example</Badge>`}</code>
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

        {/* Props API */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Props API</h2>
          <Card className="p-6 border-0 bg-white">
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Prop</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Type</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Default</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Description</th>
                  </tr>
                </thead>
                <tbody>
                  <tr className="border-b border-slate-100">
                    <td className="py-3 px-4 font-mono text-sm">variant</td>
                    <td className="py-3 px-4 text-sm">
                      "default" | "primary" | "success" | "warning" | "danger" | "info"
                    </td>
                    <td className="py-3 px-4 text-sm">"default"</td>
                    <td className="py-3 px-4 text-sm">Visual style variant</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="py-3 px-4 font-mono text-sm">size</td>
                    <td className="py-3 px-4 text-sm">"small" | "medium"</td>
                    <td className="py-3 px-4 text-sm">"medium"</td>
                    <td className="py-3 px-4 text-sm">Badge size</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="py-3 px-4 font-mono text-sm">children</td>
                    <td className="py-3 px-4 text-sm">ReactNode</td>
                    <td className="py-3 px-4 text-sm">-</td>
                    <td className="py-3 px-4 text-sm">Badge content</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono text-sm">className</td>
                    <td className="py-3 px-4 text-sm">string</td>
                    <td className="py-3 px-4 text-sm">""</td>
                    <td className="py-3 px-4 text-sm">Additional CSS classes</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </Card>
        </section>

        {/* Accessibility */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Accessibility</h2>
          <Card className="p-6 border-0 bg-white">
            <div className="space-y-4">
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Screen Readers</h3>
                <ul className="list-disc list-inside text-slate-700 space-y-1">
                  <li>Badge content is automatically announced by screen readers</li>
                  <li>Use descriptive text that provides context</li>
                  <li>Consider adding aria-label for complex status indicators</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Color Contrast</h3>
                <ul className="list-disc list-inside text-slate-700 space-y-1">
                  <li>All variants meet WCAG AA contrast requirements</li>
                  <li>Don't rely solely on color to convey meaning</li>
                  <li>Use descriptive text alongside color coding</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Best Practices</h3>
                <ul className="list-disc list-inside text-slate-700 space-y-1">
                  <li>Keep badge text concise and meaningful</li>
                  <li>Use consistent variants for similar types of information</li>
                  <li>Provide context when badges appear in lists or tables</li>
                </ul>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  )
}
