"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/atoms/Button"
import { Select } from "@/components/atoms/Select"
import { PeriodSelector } from "@/components/molecules/PeriodSelector"
import { Card } from "@/components/ui/card"

export default function SelectComponentPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null)
  const [selectValue, setSelectValue] = useState("")
  const [periodValue, setPeriodValue] = useState("2024-Q1")

  const copyToClipboard = (code: string, id: string) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(id)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const periodOptions = [
    { value: "2024-Q1", label: "Q1 2024" },
    { value: "2024-Q2", label: "Q2 2024" },
    { value: "2024-Q3", label: "Q3 2024" },
    { value: "2024-Q4", label: "Q4 2024" },
  ]

  const contextualExamples = [
    {
      title: "Period Selection",
      description: "Used in PeriodSelector molecule for reporting period selection",
      context: "Dashboard controls and report filtering",
      location: "PeriodSelector.tsx, ControlsSection.tsx",
      component: (
        <div className="p-4 bg-slate-50 rounded-lg">
          <PeriodSelector
            value={periodValue}
            onChange={setPeriodValue}
            options={periodOptions}
            label="Reporting Period"
          />
        </div>
      ),
      code: `// In PeriodSelector molecule
<Select
  value={value}
  onChange={(e) => onChange(e.target.value)}
  className="bg-white/80 text-sm pr-8 appearance-none w-full"
>
  {options.map((option) => (
    <option key={option.value} value={option.value}>
      {option.label}
    </option>
  ))}
</Select>

// Usage in components
<PeriodSelector
  value={periodValue}
  onChange={setPeriodValue}
  options={periodOptions}
  label="Reporting Period"
/>`,
    },
    {
      title: "Filter Dropdowns",
      description: "Used in FilterDropdown and FilterGroup for data filtering",
      context: "Data filtering and search interfaces",
      location: "FilterDropdown.tsx, FilterGroup.tsx",
      component: (
        <div className="space-y-4 p-4 bg-slate-50 rounded-lg">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Client Type</label>
            <Select>
              <option value="">All Types</option>
              <option value="individual">Individual</option>
              <option value="institutional">Institutional</option>
              <option value="corporate">Corporate</option>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Report Status</label>
            <Select>
              <option value="">All Statuses</option>
              <option value="draft">Draft</option>
              <option value="submitted">Submitted</option>
              <option value="approved">Approved</option>
            </Select>
          </div>
        </div>
      ),
      code: `// In FilterDropdown component
import { Select } from "../atoms/Select"

<Select
  value={filterValue}
  onChange={(e) => setFilterValue(e.target.value)}
>
  <option value="">All Types</option>
  <option value="individual">Individual</option>
  <option value="institutional">Institutional</option>
</Select>`,
    },
    {
      title: "Form Fields",
      description: "Standard form selects for data entry and configuration",
      context: "Forms, modals, and settings interfaces",
      location: "Various form components",
      component: (
        <div className="space-y-4 p-4 bg-slate-50 rounded-lg">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Country</label>
            <Select>
              <option value="">Select Country</option>
              <option value="us">United States</option>
              <option value="uk">United Kingdom</option>
              <option value="de">Germany</option>
              <option value="fr">France</option>
            </Select>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Currency</label>
            <Select>
              <option value="usd">USD - US Dollar</option>
              <option value="eur">EUR - Euro</option>
              <option value="gbp">GBP - British Pound</option>
            </Select>
          </div>
        </div>
      ),
      code: `<div>
  <label className="block text-sm font-medium text-slate-700 mb-2">
    Country
  </label>
  <Select>
    <option value="">Select Country</option>
    <option value="us">United States</option>
    <option value="uk">United Kingdom</option>
  </Select>
</div>`,
    },
    {
      title: "Error States",
      description: "Select validation and error handling",
      context: "Form validation and user feedback",
      location: "Form components with validation",
      component: (
        <div className="space-y-4 p-4 bg-slate-50 rounded-lg">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Required Field</label>
            <Select error>
              <option value="">Please select an option</option>
              <option value="option1">Option 1</option>
              <option value="option2">Option 2</option>
            </Select>
            <p className="text-red-600 text-sm mt-1">This field is required</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Valid Selection</label>
            <Select value="option1">
              <option value="option1">Valid Option</option>
              <option value="option2">Option 2</option>
            </Select>
          </div>
        </div>
      ),
      code: `// Error state
<Select error>
  <option value="">Please select an option</option>
  <option value="option1">Option 1</option>
</Select>

// With error message
<div>
  <Select error>
    <option value="">Please select an option</option>
  </Select>
  <p className="text-red-600 text-sm mt-1">This field is required</p>
</div>`,
    },
  ]

  const examples = [
    {
      title: "Basic Select",
      code: `import { Select } from "@/components/atoms/Select"

<Select>
  <option value="">Choose an option</option>
  <option value="option1">Option 1</option>
  <option value="option2">Option 2</option>
</Select>`,
      component: (
        <Select>
          <option value="">Choose an option</option>
          <option value="option1">Option 1</option>
          <option value="option2">Option 2</option>
        </Select>
      ),
    },
    {
      title: "Controlled Select",
      code: `import { Select } from "@/components/atoms/Select"
import { useState } from "react"

const [value, setValue] = useState("")

<Select 
  value={value}
  onChange={(e) => setValue(e.target.value)}
>
  <option value="">Choose an option</option>
  <option value="option1">Option 1</option>
  <option value="option2">Option 2</option>
</Select>`,
      component: (
        <Select value={selectValue} onChange={(e) => setSelectValue(e.target.value)}>
          <option value="">Choose an option</option>
          <option value="option1">Option 1</option>
          <option value="option2">Option 2</option>
        </Select>
      ),
    },
    {
      title: "Error State",
      code: `import { Select } from "@/components/atoms/Select"

<Select error>
  <option value="">Invalid selection</option>
  <option value="option1">Option 1</option>
</Select>`,
      component: (
        <Select error>
          <option value="">Invalid selection</option>
          <option value="option1">Option 1</option>
        </Select>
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
                <h1 className="text-4xl font-bold text-slate-900">Select</h1>
              </div>
              <p className="text-lg text-slate-600">Dropdown selection fields for forms and filters</p>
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
              The Select component provides a consistent dropdown interface for single-option selection. It's used
              throughout the application for forms, filters, and configuration options with proper focus states and
              error handling.
            </p>
            <div className="space-y-4">
              <Select>
                <option value="">Choose an option</option>
                <option value="option1">Option 1</option>
                <option value="option2">Option 2</option>
                <option value="option3">Option 3</option>
              </Select>
              <Select error>
                <option value="">Error state example</option>
                <option value="option1">Option 1</option>
              </Select>
            </div>
          </Card>
        </section>

        {/* Real Usage Examples */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Real Usage Examples</h2>
          <p className="text-slate-600 mb-6">
            See how the Select component is used throughout the RAQUEST application for various selection scenarios.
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
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Default State</h3>
              <Select>
                <option value="">Default select</option>
                <option value="option1">Option 1</option>
                <option value="option2">Option 2</option>
              </Select>
              <div className="bg-slate-50 p-4 rounded-lg mt-4">
                <code className="text-sm text-slate-800">{`<Select>
  <option value="">Default select</option>
  <option value="option1">Option 1</option>
</Select>`}</code>
              </div>
            </Card>

            <Card className="p-6 border-0 bg-white">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Error State</h3>
              <Select error>
                <option value="">Error select</option>
                <option value="option1">Option 1</option>
              </Select>
              <div className="bg-slate-50 p-4 rounded-lg mt-4">
                <code className="text-sm text-slate-800">{`<Select error>
  <option value="">Error select</option>
  <option value="option1">Option 1</option>
</Select>`}</code>
              </div>
            </Card>

            <Card className="p-6 border-0 bg-white">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Disabled State</h3>
              <Select disabled>
                <option value="">Disabled select</option>
                <option value="option1">Option 1</option>
              </Select>
              <div className="bg-slate-50 p-4 rounded-lg mt-4">
                <code className="text-sm text-slate-800">{`<Select disabled>
  <option value="">Disabled select</option>
  <option value="option1">Option 1</option>
</Select>`}</code>
              </div>
            </Card>

            <Card className="p-6 border-0 bg-white">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">With Value</h3>
              <Select value="option2">
                <option value="">Choose option</option>
                <option value="option1">Option 1</option>
                <option value="option2">Option 2 (Selected)</option>
              </Select>
              <div className="bg-slate-50 p-4 rounded-lg mt-4">
                <code className="text-sm text-slate-800">{`<Select value="option2">
  <option value="option1">Option 1</option>
  <option value="option2">Option 2 (Selected)</option>
</Select>`}</code>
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
                    <td className="py-3 px-4 font-mono text-sm">error</td>
                    <td className="py-3 px-4 text-sm">boolean</td>
                    <td className="py-3 px-4 text-sm">false</td>
                    <td className="py-3 px-4 text-sm">Shows error styling</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="py-3 px-4 font-mono text-sm">className</td>
                    <td className="py-3 px-4 text-sm">string</td>
                    <td className="py-3 px-4 text-sm">""</td>
                    <td className="py-3 px-4 text-sm">Additional CSS classes</td>
                  </tr>
                  <tr className="border-b border-slate-100">
                    <td className="py-3 px-4 font-mono text-sm">children</td>
                    <td className="py-3 px-4 text-sm">ReactNode</td>
                    <td className="py-3 px-4 text-sm">-</td>
                    <td className="py-3 px-4 text-sm">Option elements</td>
                  </tr>
                  <tr>
                    <td className="py-3 px-4 font-mono text-sm">...props</td>
                    <td className="py-3 px-4 text-sm">SelectHTMLAttributes</td>
                    <td className="py-3 px-4 text-sm">-</td>
                    <td className="py-3 px-4 text-sm">All standard HTML select attributes</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-6">
              <h3 className="font-semibold text-slate-900 mb-2">Standard HTML Select Props</h3>
              <p className="text-slate-600 text-sm">
                The Select component accepts all standard HTML select attributes including: value, onChange, onFocus,
                onBlur, disabled, required, multiple, etc.
              </p>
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
                  <li>Tab to focus the select field</li>
                  <li>Space or Enter to open the dropdown</li>
                  <li>Arrow keys to navigate options</li>
                  <li>Enter to select an option</li>
                  <li>Escape to close without selecting</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Screen Readers</h3>
                <ul className="list-disc list-inside text-slate-700 space-y-1">
                  <li>Always use proper labels with select fields</li>
                  <li>Use aria-describedby for error messages</li>
                  <li>Option text is automatically announced</li>
                  <li>Current selection is announced when focused</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Focus Management</h3>
                <ul className="list-disc list-inside text-slate-700 space-y-1">
                  <li>Clear focus ring with brand color</li>
                  <li>Focus state is visible and meets contrast requirements</li>
                  <li>Focus management works properly in forms and modals</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Best Practices</h3>
                <ul className="list-disc list-inside text-slate-700 space-y-1">
                  <li>Always provide labels for select fields</li>
                  <li>Use meaningful option text</li>
                  <li>Provide clear error messages when validation fails</li>
                  <li>Consider using a default "Choose..." option for clarity</li>
                  <li>Group related options with optgroup when appropriate</li>
                </ul>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  )
}
