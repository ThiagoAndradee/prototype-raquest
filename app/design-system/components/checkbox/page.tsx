"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/atoms/Button"
import { Checkbox } from "@/components/atoms/Checkbox"
import { Card } from "@/components/ui/card"

export default function CheckboxComponentPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null)
  const [checked, setChecked] = useState(false)
  const [indeterminate, setIndeterminate] = useState(true)
  const [multipleChecked, setMultipleChecked] = useState([false, true, false])

  const copyToClipboard = (code: string, id: string) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(id)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const handleMultipleChange = (index: number, value: boolean) => {
    const newChecked = [...multipleChecked]
    newChecked[index] = value
    setMultipleChecked(newChecked)
  }

  const contextualExamples = [
    {
      title: "Table Row Selection",
      description: "Used in data tables for selecting individual rows and bulk operations",
      context: "RequestsTable, RequestDividendsTable, and other data tables",
      location: "RequestsTable.tsx, RequestDividendsTable.tsx, TableRow.tsx",
      component: (
        <div className="p-4 bg-slate-50 rounded-lg">
          <div className="space-y-3">
            <div className="flex items-center gap-3 p-3 bg-white rounded border">
              <Checkbox checked={true} onChange={() => {}} />
              <span className="text-sm">REP-2024-001 - Tax Certificate Report</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-white rounded border">
              <Checkbox checked={false} onChange={() => {}} />
              <span className="text-sm">REP-2024-002 - Dividend Report</span>
            </div>
            <div className="flex items-center gap-3 p-3 bg-white rounded border">
              <Checkbox checked={true} onChange={() => {}} />
              <span className="text-sm">REP-2024-003 - Ownership Report</span>
            </div>
          </div>
        </div>
      ),
      code: `// In table row components
import { Checkbox } from "../atoms/Checkbox"

// Individual row selection
<Checkbox
  checked={isSelected}
  onChange={(checked) => onSelectionChange(rowId, checked)}
/>

// Usage in RequestsTable
<td className="px-6 py-4">
  <Checkbox
    checked={selectedRows.includes(request.id)}
    onChange={(checked) => handleRowSelection(request.id, checked)}
  />
</td>`,
    },
    {
      title: "Bulk Selection (Header)",
      description: "Used in table headers for select all/none functionality with indeterminate state",
      context: "Table headers for bulk operations",
      location: "RequestsTable.tsx, RequestDividendsTable.tsx",
      component: (
        <div className="p-4 bg-slate-50 rounded-lg">
          <div className="bg-white rounded border">
            <div className="flex items-center gap-3 p-3 border-b bg-slate-50">
              <Checkbox checked={false} indeterminate={true} onChange={() => {}} />
              <span className="text-sm font-medium">Select All Reports (2 of 3 selected)</span>
            </div>
            <div className="space-y-0">
              <div className="flex items-center gap-3 p-3 border-b">
                <Checkbox checked={true} onChange={() => {}} />
                <span className="text-sm">Report 1</span>
              </div>
              <div className="flex items-center gap-3 p-3 border-b">
                <Checkbox checked={false} onChange={() => {}} />
                <span className="text-sm">Report 2</span>
              </div>
              <div className="flex items-center gap-3 p-3">
                <Checkbox checked={true} onChange={() => {}} />
                <span className="text-sm">Report 3</span>
              </div>
            </div>
          </div>
        </div>
      ),
      code: `// Header checkbox with indeterminate state
const allSelected = selectedRows.length === totalRows
const someSelected = selectedRows.length > 0 && selectedRows.length < totalRows

<Checkbox
  checked={allSelected}
  indeterminate={someSelected}
  onChange={(checked) => {
    if (checked) {
      selectAllRows()
    } else {
      clearAllSelections()
    }
  }}
/>`,
    },
    {
      title: "Form Options and Settings",
      description: "Used in forms for boolean options and multi-select scenarios",
      context: "Settings forms, preferences, and configuration",
      location: "Various form components",
      component: (
        <div className="space-y-4 p-4 bg-slate-50 rounded-lg">
          <div className="bg-white p-4 rounded border">
            <h4 className="font-medium text-slate-900 mb-3">Notification Preferences</h4>
            <div className="space-y-3">
              <label className="flex items-center gap-3">
                <Checkbox checked={true} onChange={() => {}} />
                <span className="text-sm">Email notifications</span>
              </label>
              <label className="flex items-center gap-3">
                <Checkbox checked={false} onChange={() => {}} />
                <span className="text-sm">SMS notifications</span>
              </label>
              <label className="flex items-center gap-3">
                <Checkbox checked={true} onChange={() => {}} />
                <span className="text-sm">Push notifications</span>
              </label>
            </div>
          </div>
        </div>
      ),
      code: `// Form checkbox options
<label className="flex items-center gap-3">
  <Checkbox
    checked={preferences.emailNotifications}
    onChange={(checked) => 
      setPreferences(prev => ({
        ...prev,
        emailNotifications: checked
      }))
    }
  />
  <span className="text-sm">Email notifications</span>
</label>`,
    },
    {
      title: "Filter and Search Options",
      description: "Used in filter interfaces for multiple selection criteria",
      context: "Search filters and advanced filtering",
      location: "Filter components and search interfaces",
      component: (
        <div className="p-4 bg-slate-50 rounded-lg">
          <div className="bg-white p-4 rounded border">
            <h4 className="font-medium text-slate-900 mb-3">Report Types</h4>
            <div className="space-y-2">
              <label className="flex items-center gap-2">
                <Checkbox checked={true} onChange={() => {}} />
                <span className="text-sm">Tax Certificates</span>
              </label>
              <label className="flex items-center gap-2">
                <Checkbox checked={false} onChange={() => {}} />
                <span className="text-sm">Dividend Reports</span>
              </label>
              <label className="flex items-center gap-2">
                <Checkbox checked={true} onChange={() => {}} />
                <span className="text-sm">Ownership Reports</span>
              </label>
              <label className="flex items-center gap-2">
                <Checkbox checked={false} onChange={() => {}} />
                <span className="text-sm">Transaction Reports</span>
              </label>
            </div>
          </div>
        </div>
      ),
      code: `// Filter checkboxes
{reportTypes.map((type) => (
  <label key={type.id} className="flex items-center gap-2">
    <Checkbox
      checked={selectedTypes.includes(type.id)}
      onChange={(checked) => {
        if (checked) {
          setSelectedTypes(prev => [...prev, type.id])
        } else {
          setSelectedTypes(prev => prev.filter(id => id !== type.id))
        }
      }}
    />
    <span className="text-sm">{type.name}</span>
  </label>
))}`,
    },
  ]

  const examples = [
    {
      title: "Basic Checkbox",
      code: `import { Checkbox } from "@/components/atoms/Checkbox"

<Checkbox />`,
      component: <Checkbox />,
    },
    {
      title: "Controlled Checkbox",
      code: `import { Checkbox } from "@/components/atoms/Checkbox"
import { useState } from "react"

const [checked, setChecked] = useState(false)

<Checkbox 
  checked={checked}
  onChange={setChecked}
/>`,
      component: <Checkbox checked={checked} onChange={setChecked} />,
    },
    {
      title: "Indeterminate State",
      code: `import { Checkbox } from "@/components/atoms/Checkbox"

<Checkbox 
  indeterminate={true}
  onChange={(checked) => console.log(checked)}
/>`,
      component: <Checkbox indeterminate={indeterminate} onChange={() => setIndeterminate(!indeterminate)} />,
    },
    {
      title: "Disabled Checkbox",
      code: `import { Checkbox } from "@/components/atoms/Checkbox"

<Checkbox disabled />
<Checkbox checked disabled />`,
      component: (
        <div className="flex gap-4">
          <Checkbox disabled />
          <Checkbox checked disabled />
        </div>
      ),
    },
    {
      title: "With Labels",
      code: `import { Checkbox } from "@/components/atoms/Checkbox"

<label className="flex items-center gap-2">
  <Checkbox checked={true} />
  <span>Accept terms and conditions</span>
</label>`,
      component: (
        <label className="flex items-center gap-2">
          <Checkbox checked={true} onChange={() => {}} />
          <span>Accept terms and conditions</span>
        </label>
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
                <h1 className="text-4xl font-bold text-slate-900">Checkbox</h1>
              </div>
              <p className="text-lg text-slate-600">Selection controls for forms and data tables</p>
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
              The Checkbox component provides binary selection functionality with support for indeterminate states. It's
              primarily used in data tables for row selection, forms for boolean options, and filter interfaces for
              multiple selections.
            </p>
            <div className="flex items-center gap-6">
              <div className="flex items-center gap-2">
                <Checkbox checked={false} onChange={() => {}} />
                <span className="text-sm">Unchecked</span>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox checked={true} onChange={() => {}} />
                <span className="text-sm">Checked</span>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox indeterminate={true} onChange={() => {}} />
                <span className="text-sm">Indeterminate</span>
              </div>
              <div className="flex items-center gap-2">
                <Checkbox disabled onChange={() => {}} />
                <span className="text-sm">Disabled</span>
              </div>
            </div>
          </Card>
        </section>

        {/* Real Usage Examples */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Real Usage Examples</h2>
          <p className="text-slate-600 mb-6">
            See how the Checkbox component is used throughout the RAQUEST application for various selection scenarios.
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

        {/* States */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">States</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 border-0 bg-white">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Unchecked</h3>
              <div className="flex items-center gap-2">
                <Checkbox checked={false} onChange={() => {}} />
                <span className="text-sm">Default unchecked state</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg mt-4">
                <code className="text-sm text-slate-800">&lt;Checkbox checked={false} /&gt;</code>
              </div>
            </Card>

            <Card className="p-6 border-0 bg-white">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Checked</h3>
              <div className="flex items-center gap-2">
                <Checkbox checked={true} onChange={() => {}} />
                <span className="text-sm">Checked state</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg mt-4">
                <code className="text-sm text-slate-800">&lt;Checkbox checked={true} /&gt;</code>
              </div>
            </Card>

            <Card className="p-6 border-0 bg-white">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Indeterminate</h3>
              <div className="flex items-center gap-2">
                <Checkbox indeterminate={true} onChange={() => {}} />
                <span className="text-sm">Partially selected state</span>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg mt-4">
                <code className="text-sm text-slate-800">&lt;Checkbox indeterminate={true} /&gt;</code>
              </div>
            </Card>

            <Card className="p-6 border-0 bg-white">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Disabled</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <Checkbox disabled onChange={() => {}} />
                  <span className="text-sm text-slate-400">Disabled unchecked</span>
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox checked disabled onChange={() => {}} />
                  <span className="text-sm text-slate-400">Disabled checked</span>
                </div>
              </div>
              <div className="bg-slate-50 p-4 rounded-lg mt-4">
                <code className="text-sm text-slate-800">
                  &lt;Checkbox disabled /&gt; &lt;Checkbox checked disabled /&gt;
                </code>
              </div>
            </Card>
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
                    <div className="p-4 border border-slate-200 rounded-lg bg-slate-50">{example.component}</div>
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
                    <td className="py-3 px-4 font-mono text-sm">checked</td>
                    <td className="py-3 px-4 text-sm">boolean</td>
                    <td className="py-3 px-4 text-sm">false</td>
                    <td className="py-3 px-4 text-sm">Whether the checkbox is checked</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="py-3 px-4 font-mono text-sm">indeterminate</td>
                    <td className="py-3 px-4 text-sm">boolean</td>
                    <td className="py-3 px-4 text-sm">false</td>
                    <td className="py-3 px-4 text-sm">Shows indeterminate state (partial selection)</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="py-3 px-4 font-mono text-sm">onChange</td>
                    <td className="py-3 px-4 text-sm">(checked: boolean) => void</td>
                    <td className="py-3 px-4 text-sm">-</td>
                    <td className="py-3 px-4 text-sm">Callback when checkbox state changes</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="py-3 px-4 font-mono text-sm">disabled</td>
                    <td className="py-3 px-4 text-sm">boolean</td>
                    <td className="py-3 px-4 text-sm">false</td>
                    <td className="py-3 px-4 text-sm">Whether the checkbox is disabled</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono text-sm">className</td>
                    <td className="py-3 px-4 text-sm">string</td>
                    <td className="py-3 px-4 text-sm">-</td>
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
                <h3 className="font-semibold text-slate-900 mb-2">Keyboard Navigation</h3>
                <ul className="list-disc list-inside text-slate-700 space-y-1">
                  <li>Tab to focus the checkbox</li>
                  <li>Space to toggle the checkbox state</li>
                  <li>Focus is clearly visible with proper contrast</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Screen Readers</h3>
                <ul className="list-disc list-inside text-slate-700 space-y-1">
                  <li>Checkbox state is automatically announced</li>
                  <li>Use proper labels or aria-label for context</li>
                  <li>Indeterminate state is announced as "mixed"</li>
                  <li>Group related checkboxes with fieldset and legend</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">ARIA Support</h3>
                <ul className="list-disc list-inside text-slate-700 space-y-1">
                  <li>aria-checked reflects the current state</li>
                  <li>aria-describedby for additional context</li>
                  <li>role="checkbox" is implicit for input[type="checkbox"]</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Best Practices</h3>
                <ul className="list-disc list-inside text-slate-700 space-y-1">
                  <li>Always provide labels for checkboxes</li>
                  <li>Use indeterminate state for partial selections</li>
                  <li>Group related options logically</li>
                  <li>Provide clear feedback for state changes</li>
                  <li>Make click targets large enough (minimum 44px)</li>
                </ul>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  )
}
