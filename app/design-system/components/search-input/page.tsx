"use client"

export default function SearchInputPage() {
  return (
    <div className="min-h-screen bg-background-primary p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-font-primary mb-2">SearchInput</h1>
          <p className="text-lg text-font-secondary">
            A molecule component that combines an Input with a search icon for search functionality
          </p>
        </div>

        {/* Component Info */}
        <div className="bg-surface-elevated border border-border-default-default rounded-2xl p-6 mb-8">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Category</h3>
              <p className="text-font-primary">Molecules / Forms</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">File Location</h3>
              <p className="text-xs font-mono text-font-primary">components/molecules/SearchInput.tsx</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Dependencies</h3>
              <p className="text-xs font-mono text-font-primary">Input, Icon</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Used In</h3>
              <p className="text-font-primary">Header, ControlsSections</p>
            </div>
          </div>
        </div>

        {/* Props */}
        <div className="bg-surface-elevated border border-border-default-default rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-font-primary mb-4">Props</h2>
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-border-default-default">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-font-primary">Prop</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-font-primary">Type</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-font-primary">Default</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-font-primary">Description</th>
                </tr>
              </thead>
              <tbody>
                <tr className="border-b border-border-default-default">
                  <td className="py-3 px-4 font-mono text-sm text-font-primary">placeholder</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">string</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">"Search..."</td>
                  <td className="py-3 px-4 text-sm text-font-secondary">Placeholder text for the input</td>
                </tr>
                <tr className="border-b border-border-default-default">
                  <td className="py-3 px-4 font-mono text-sm text-font-primary">value</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">string</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">-</td>
                  <td className="py-3 px-4 text-sm text-font-secondary">Controlled value of the input</td>
                </tr>
                <tr className="border-b border-border-default-default">
                  <td className="py-3 px-4 font-mono text-sm text-font-primary">onChange</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">(value: string) =&gt; void</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">-</td>
                  <td className="py-3 px-4 text-sm text-font-secondary">Callback when input value changes</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-mono text-sm text-font-primary">className</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">string</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">""</td>
                  <td className="py-3 px-4 text-sm text-font-secondary">Additional CSS classes</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Real Usage Examples */}
        <div className="bg-surface-elevated border border-border-default-default rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-font-primary mb-4">Real Usage Examples</h2>

          {/* Example 1: Header Search */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-font-primary">Header Search</h3>
              <span className="text-xs font-mono text-font-secondary bg-background-secondary px-2 py-1 rounded">
                components/organisms/Header.tsx
              </span>
            </div>
            <p className="text-sm text-font-secondary mb-4">
              Used in the main header for global search functionality across the application
            </p>
            <div className="bg-background-dark rounded-xl p-4 overflow-x-auto">
              <pre className="text-sm text-font-light font-mono">
                {`<SearchInput
  placeholder="Search reports, clients, or transactions..."
  value={searchQuery}
  onChange={setSearchQuery}
  className="w-80"
/>`}
              </pre>
            </div>
          </div>

          {/* Example 2: Manage Clients */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-font-primary">Client Search</h3>
              <span className="text-xs font-mono text-font-secondary bg-background-secondary px-2 py-1 rounded">
                components/organisms/ControlsSectionManageClients.tsx
              </span>
            </div>
            <p className="text-sm text-font-secondary mb-4">
              Used in the Manage Clients page to filter clients by name or ID
            </p>
            <div className="bg-background-dark rounded-xl p-4 overflow-x-auto">
              <pre className="text-sm text-font-light font-mono">
                {`<SearchInput
  placeholder="Search by client name or ID..."
  value={searchTerm}
  onChange={setSearchTerm}
/>`}
              </pre>
            </div>
          </div>
        </div>

        {/* Design Tokens Used */}
        <div className="bg-surface-elevated border border-border-default-default rounded-2xl p-6">
          <h2 className="text-2xl font-bold text-font-primary mb-4">Design Tokens Used</h2>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Background</h3>
              <ul className="space-y-1 text-sm text-font-primary">
                <li className="font-mono">bg-white/60</li>
                <li className="font-mono">focus:bg-white</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Border</h3>
              <ul className="space-y-1 text-sm text-font-primary">
                <li className="font-mono">border-slate-200/60</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Icon</h3>
              <ul className="space-y-1 text-sm text-font-primary">
                <li className="font-mono">text-slate-400</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Spacing</h3>
              <ul className="space-y-1 text-sm text-font-primary">
                <li className="font-mono">pl-11 (icon spacing)</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
