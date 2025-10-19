"use client"

import { useState } from "react"
import Link from "next/link"
import { Button } from "@/components/atoms/Button"
import { Input } from "@/components/atoms/Input"
import { SearchInput } from "@/components/molecules/SearchInput"
import { Card } from "@/components/ui/card"

export default function InputComponentPage() {
  const [copiedCode, setCopiedCode] = useState<string | null>(null)
  const [inputValue, setInputValue] = useState("")
  const [errorInput, setErrorInput] = useState("")
  const [searchValue, setSearchValue] = useState("")

  const copyToClipboard = (code: string, id: string) => {
    navigator.clipboard.writeText(code)
    setCopiedCode(id)
    setTimeout(() => setCopiedCode(null), 2000)
  }

  const contextualExamples = [
    {
      title: "Search Functionality",
      description: "Used in SearchInput molecule for global search and client filtering",
      context: "Header navigation and client management",
      location: "Header.tsx, ControlsSectionManageClients.tsx",
      component: (
        <div className="space-y-4 p-4 bg-slate-50 rounded-lg">
          <SearchInput placeholder="Search..." value={searchValue} onChange={setSearchValue} />
          <SearchInput placeholder="Search clients..." value={searchValue} onChange={setSearchValue} />
        </div>
      ),
      code: `// In SearchInput molecule
<Input
  type="text"
  placeholder={placeholder}
  value={value}
  onChange={(e) => onChange?.(e.target.value)}
  className="pl-11 bg-white/60 border-slate-200/60 focus:bg-white"
/>

// Usage in components
<SearchInput placeholder="Search..." />
<SearchInput onSearch={onSearch} placeholder="Search clients..." />`,
    },
    {
      title: "Filter Inputs",
      description: "Used in filter dropdowns for text-based filtering",
      context: "Data filtering and search interfaces",
      location: "FilterDropdown.tsx, FiltersCard.tsx",
      component: (
        <div className="space-y-4 p-4 bg-slate-50 rounded-lg">
          <Input placeholder="Filter by name..." />
          <Input placeholder="Enter date range..." />
          <Input placeholder="Filter by status..." />
        </div>
      ),
      code: `// In FilterDropdown component
import { Input } from "../atoms/Input"

<Input
  placeholder="Filter by name..."
  value={filterValue}
  onChange={(e) => setFilterValue(e.target.value)}
/>`,
    },
    {
      title: "Form Fields",
      description: "Standard form inputs for data entry and user input",
      context: "Forms, modals, and data entry interfaces",
      location: "Various form components",
      component: (
        <div className="space-y-4 p-4 bg-slate-50 rounded-lg">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Client Name</label>
            <Input placeholder="Enter client name..." />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Email Address</label>
            <Input type="email" placeholder="client@example.com" />
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Report ID</label>
            <Input placeholder="REP-2024-001" />
          </div>
        </div>
      ),
      code: `<div>
  <label className="block text-sm font-medium text-slate-700 mb-2">
    Client Name
  </label>
  <Input placeholder="Enter client name..." />
</div>

<Input type="email" placeholder="client@example.com" />
<Input placeholder="REP-2024-001" />`,
    },
    {
      title: "Error States",
      description: "Input validation and error handling",
      context: "Form validation and user feedback",
      location: "Form components with validation",
      component: (
        <div className="space-y-4 p-4 bg-slate-50 rounded-lg">
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Required Field</label>
            <Input placeholder="This field is required" error />
            <p className="text-red-600 text-sm mt-1">This field is required</p>
          </div>
          <div>
            <label className="block text-sm font-medium text-slate-700 mb-2">Valid Input</label>
            <Input placeholder="Valid input" value="Valid data" readOnly />
          </div>
        </div>
      ),
      code: `// Error state
<Input placeholder="This field is required" error />

// With error message
<div>
  <Input placeholder="Required field" error />
  <p className="text-red-600 text-sm mt-1">This field is required</p>
</div>`,
    },
  ]

  const examples = [
    {
      title: "Basic Input",
      code: `import { Input } from "@/components/atoms/Input"

<Input placeholder="Enter text..." />`,
      component: <Input placeholder="Enter text..." />,
    },
    {
      title: "Controlled Input",
      code: `import { Input } from "@/components/atoms/Input"
import { useState } from "react"

const [value, setValue] = useState("")

<Input 
  value={value}
  onChange={(e) => setValue(e.target.value)}
  placeholder="Controlled input"
/>`,
      component: (
        <Input value={inputValue} onChange={(e) => setInputValue(e.target.value)} placeholder="Controlled input" />
      ),
    },
    {
      title: "Error State",
      code: `import { Input } from "@/components/atoms/Input"

<Input 
  placeholder="Invalid input"
  error
/>`,
      component: <Input placeholder="Invalid input" error />,
    },
    {
      title: "Different Input Types",
      code: `import { Input } from "@/components/atoms/Input"

<Input type="email" placeholder="email@example.com" />
<Input type="password" placeholder="Password" />
<Input type="number" placeholder="123" />`,
      component: (
        <div className="space-y-3">
          <Input type="email" placeholder="email@example.com" />
          <Input type="password" placeholder="Password" />
          <Input type="number" placeholder="123" />
        </div>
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
                <h1 className="text-4xl font-bold text-slate-900">Input</h1>
              </div>
              <p className="text-lg text-slate-600">Text input fields for user data entry and search</p>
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
              The Input component is a foundational form element used throughout the application for text entry, search
              functionality, and data collection. It provides consistent styling, focus states, and error handling.
            </p>
            <div className="space-y-4">
              <Input placeholder="Default input field" />
              <Input placeholder="Error state example" error />
              <SearchInput placeholder="Search functionality example" />
            </div>
          </Card>
        </section>

        {/* Real Usage Examples */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Real Usage Examples</h2>
          <p className="text-slate-600 mb-6">
            See how the Input component is used throughout the RAQUEST application for various data entry and search
            scenarios.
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
              <Input placeholder="Default input" />
              <div className="bg-slate-50 p-4 rounded-lg mt-4">
                <code className="text-sm text-slate-800">{`<Input placeholder="Default input" />`}</code>
              </div>
            </Card>

            <Card className="p-6 border-0 bg-white">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Error State</h3>
              <Input placeholder="Error input" error />
              <div className="bg-slate-50 p-4 rounded-lg mt-4">
                <code className="text-sm text-slate-800">{`<Input placeholder="Error input" error />`}</code>
              </div>
            </Card>

            <Card className="p-6 border-0 bg-white">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Focused State</h3>
              <Input placeholder="Click to focus" autoFocus />
              <div className="bg-slate-50 p-4 rounded-lg mt-4">
                <code className="text-sm text-slate-800">{`<Input placeholder="Click to focus" autoFocus />`}</code>
              </div>
            </Card>

            <Card className="p-6 border-0 bg-white">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Disabled State</h3>
              <Input placeholder="Disabled input" disabled />
              <div className="bg-slate-50 p-4 rounded-lg mt-4">
                <code className="text-sm text-slate-800">{`<Input placeholder="Disabled input" disabled />`}</code>
              </div>
            </Card>
          </div>
        </section>

        {/* Input Types */}
        <section>
          <h2 className="text-2xl font-bold text-slate-900 mb-6">Input Types</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Card className="p-6 border-0 bg-white">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Text Input</h3>
              <Input type="text" placeholder="Enter text" />
              <div className="bg-slate-50 p-4 rounded-lg mt-4">
                <code className="text-sm text-slate-800">{`<Input type="text" placeholder="Enter text" />`}</code>
              </div>
            </Card>

            <Card className="p-6 border-0 bg-white">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Email Input</h3>
              <Input type="email" placeholder="email@example.com" />
              <div className="bg-slate-50 p-4 rounded-lg mt-4">
                <code className="text-sm text-slate-800">{`<Input type="email" placeholder="email@example.com" />`}</code>
              </div>
            </Card>

            <Card className="p-6 border-0 bg-white">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Password Input</h3>
              <Input type="password" placeholder="Password" />
              <div className="bg-slate-50 p-4 rounded-lg mt-4">
                <code className="text-sm text-slate-800">{`<Input type="password" placeholder="Password" />`}</code>
              </div>
            </Card>

            <Card className="p-6 border-0 bg-white">
              <h3 className="text-lg font-semibold text-slate-900 mb-4">Number Input</h3>
              <Input type="number" placeholder="123" />
              <div className="bg-slate-50 p-4 rounded-lg mt-4">
                <code className="text-sm text-slate-800">{`<Input type="number" placeholder="123" />`}</code>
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
                    <td className="py-3 px-4 font-mono text-sm">...props</td>
                    <td className="py-3 px-4 text-sm">InputHTMLAttributes</td>
                    <td className="py-3 px-4 text-sm">-</td>
                    <td className="py-3 px-4 text-sm">All standard HTML input attributes</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <div className="mt-6">
              <h3 className="font-semibold text-slate-900 mb-2">Standard HTML Input Props</h3>
              <p className="text-slate-600 text-sm">
                The Input component accepts all standard HTML input attributes including: type, placeholder, value,
                onChange, onFocus, onBlur, disabled, required, autoFocus, etc.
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
                  <li>Tab to focus the input field</li>
                  <li>All standard keyboard input interactions work as expected</li>
                  <li>Escape key can be used to clear focus (browser default)</li>
                </ul>
              </div>
              <div>
                <h3 className="font-semibold text-slate-900 mb-2">Screen Readers</h3>
                <ul className="list-disc list-inside text-slate-700 space-y-1">
                  <li>Always use proper labels with input fields</li>
                  <li>Use aria-describedby for error messages</li>
                  <li>Placeholder text is announced but shouldn't replace labels</li>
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
                  <li>Always provide labels for form inputs</li>
                  <li>Use appropriate input types (email, password, number, etc.)</li>
                  <li>Provide clear error messages when validation fails</li>
                  <li>Use placeholder text for examples, not instructions</li>
                </ul>
              </div>
            </div>
          </Card>
        </section>
      </div>
    </div>
  )
}
