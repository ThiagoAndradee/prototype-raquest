"use client"

import type React from "react"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/atoms/Button"
import { Card } from "@/components/ui/card"

interface ComponentVariant {
  name: string
  description: string
  component: React.ReactNode
  code: string
}

interface ComponentExample {
  title: string
  description: string
  component: React.ReactNode
  code: string
  context: string
  location: string
}

interface ComponentDocTemplateProps {
  componentName: string
  description: string
  category: "atoms" | "molecules" | "organisms" | "templates" | "pages"
  variants: ComponentVariant[]
  examples: ComponentExample[]
  props?: Array<{
    name: string
    type: string
    default?: string
    description: string
    required?: boolean
  }>
  usage?: {
    import: string
    basicUsage: string
  }
}

export function ComponentDocTemplate({
  componentName,
  description,
  category,
  variants,
  examples,
  props,
  usage,
}: ComponentDocTemplateProps) {
  const [activeTab, setActiveTab] = useState<"overview" | "variants" | "examples" | "props" | "usage">("overview")
  const [copiedCode, setCopiedCode] = useState<string | null>(null)

  const copyToClipboard = (code: string, id: string) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(id)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const tabs = [
    { id: "overview", label: "Overview", count: 1 },
    { id: "variants", label: "Variants", count: variants.length },
    { id: "examples", label: "In Context", count: examples.length },
    ...(props ? [{ id: "props", label: "Props", count: props.length }] : []),
    ...(usage ? [{ id: "usage", label: "Usage", count: 1 }] : []),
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
                <div className="flex items-center gap-3">
                  <h1 className="text-4xl font-bold text-slate-900">{componentName}</h1>
                  <span className="px-3 py-1 bg-slate-100 text-slate-700 rounded-full text-sm font-medium capitalize">
                    {category}
                  </span>
                </div>
              </div>
              <p className="text-lg text-slate-600">{description}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Tabs */}
        <div className="flex gap-1 mb-8 bg-slate-100 p-1 rounded-xl w-fit">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id as any)}
              className={`px-4 py-2 rounded-lg font-medium transition-all flex items-center gap-2 ${
                activeTab === tab.id ? "bg-white text-slate-900 shadow-sm" : "text-slate-600 hover:text-slate-900"
              }`}
            >
              {tab.label}
              <span className="text-xs bg-slate-200 text-slate-600 px-2 py-0.5 rounded-full">{tab.count}</span>
            </button>
          ))}
        </div>

        {/* Content */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            <Card className="p-8 bg-white border-0">
              <h2 className="text-2xl font-bold text-slate-900 mb-4">Component Overview</h2>
              <p className="text-slate-600 text-lg leading-relaxed">{description}</p>

              {variants.length > 0 && (
                <div className="mt-8">
                  <h3 className="text-lg font-semibold text-slate-900 mb-4">Quick Preview</h3>
                  <div className="flex flex-wrap gap-4 p-6 bg-slate-50 rounded-xl">
                    {variants.slice(0, 4).map((variant, index) => (
                      <div key={index} className="flex flex-col items-center gap-2">
                        {variant.component}
                        <span className="text-xs text-slate-500">{variant.name}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </Card>
          </div>
        )}

        {activeTab === "variants" && (
          <div className="space-y-6">
            {variants.map((variant, index) => (
              <Card key={index} className="p-8 bg-white border-0">
                <div className="flex items-start justify-between mb-4">
                  <div>
                    <h3 className="text-xl font-semibold text-slate-900">{variant.name}</h3>
                    <p className="text-slate-600 mt-1">{variant.description}</p>
                  </div>
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-700 mb-3">Preview</h4>
                    <div className="p-6 bg-slate-50 rounded-xl flex items-center justify-center min-h-[120px]">
                      {variant.component}
                    </div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-semibold text-slate-700">Code</h4>
                      <button
                        onClick={() => copyToClipboard(variant.code, `variant-${index}`)}
                        className="text-xs text-slate-500 hover:text-slate-700 transition-colors"
                      >
                        {copiedCode === `variant-${index}` ? "Copied!" : "Copy"}
                      </button>
                    </div>
                    <pre className="bg-slate-900 text-slate-100 p-4 rounded-xl text-sm overflow-x-auto">
                      <code>{variant.code}</code>
                    </pre>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {activeTab === "examples" && (
          <div className="space-y-6">
            {examples.map((example, index) => (
              <Card key={index} className="p-8 bg-white border-0">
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
                </div>

                <div className="grid lg:grid-cols-2 gap-8">
                  <div>
                    <h4 className="text-sm font-semibold text-slate-700 mb-3">Real Usage Preview</h4>
                    <div className="p-6 bg-slate-50 rounded-xl">{example.component}</div>
                  </div>

                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="text-sm font-semibold text-slate-700">Implementation</h4>
                      <button
                        onClick={() => copyToClipboard(example.code, `example-${index}`)}
                        className="text-xs text-slate-500 hover:text-slate-700 transition-colors"
                      >
                        {copiedCode === `example-${index}` ? "Copied!" : "Copy"}
                      </button>
                    </div>
                    <pre className="bg-slate-900 text-slate-100 p-4 rounded-xl text-sm overflow-x-auto">
                      <code>{example.code}</code>
                    </pre>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        )}

        {activeTab === "props" && props && (
          <Card className="p-8 bg-white border-0">
            <h2 className="text-2xl font-bold text-slate-900 mb-6">Component Props</h2>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-slate-200">
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Prop</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Type</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Default</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Required</th>
                    <th className="text-left py-3 px-4 font-semibold text-slate-900">Description</th>
                  </tr>
                </thead>
                <tbody>
                  {props.map((prop, index) => (
                    <tr key={index} className="border-b border-slate-100">
                      <td className="py-3 px-4 font-mono text-sm text-slate-900">{prop.name}</td>
                      <td className="py-3 px-4 font-mono text-sm text-slate-600">{prop.type}</td>
                      <td className="py-3 px-4 font-mono text-sm text-slate-600">{prop.default || "-"}</td>
                      <td className="py-3 px-4">
                        {prop.required ? (
                          <span className="text-red-600 font-medium">Yes</span>
                        ) : (
                          <span className="text-slate-400">No</span>
                        )}
                      </td>
                      <td className="py-3 px-4 text-slate-600">{prop.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Card>
        )}

        {activeTab === "usage" && usage && (
          <div className="space-y-6">
            <Card className="p-8 bg-white border-0">
              <h2 className="text-2xl font-bold text-slate-900 mb-6">How to Use</h2>

              <div className="space-y-6">
                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">Import</h3>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">ES6 Import</span>
                    <button
                      onClick={() => copyToClipboard(usage.import, "import")}
                      className="text-xs text-slate-500 hover:text-slate-700 transition-colors"
                    >
                      {copiedCode === "import" ? "Copied!" : "Copy"}
                    </button>
                  </div>
                  <pre className="bg-slate-900 text-slate-100 p-4 rounded-xl text-sm overflow-x-auto">
                    <code>{usage.import}</code>
                  </pre>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-3">Basic Usage</h3>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-sm font-medium text-slate-700">JSX Example</span>
                    <button
                      onClick={() => copyToClipboard(usage.basicUsage, "basic")}
                      className="text-xs text-slate-500 hover:text-slate-700 transition-colors"
                    >
                      {copiedCode === "basic" ? "Copied!" : "Copy"}
                    </button>
                  </div>
                  <pre className="bg-slate-900 text-slate-100 p-4 rounded-xl text-sm overflow-x-auto">
                    <code>{usage.basicUsage}</code>
                  </pre>
                </div>
              </div>
            </Card>
          </div>
        )}
      </div>
    </div>
  )
}
