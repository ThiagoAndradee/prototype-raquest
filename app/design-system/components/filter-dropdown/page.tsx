export default function FilterDropdownPage() {
  return (
    <div className="min-h-screen bg-background-primary p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-font-primary mb-2">FilterDropdown</h1>
          <p className="text-lg text-font-secondary">
            A complex molecule component that provides advanced filtering capabilities with a portal-based dropdown
          </p>
        </div>

        {/* Component Info */}
        <div className="bg-surface-elevated border border-border-default-default rounded-2xl p-6 mb-8">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Category</h3>
              <p className="text-font-primary">Molecules / Filters</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">File Location</h3>
              <p className="text-xs font-mono text-font-primary">components/molecules/FilterDropdown.tsx</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Dependencies</h3>
              <p className="text-xs font-mono text-font-primary">Button, Input, Select, lucide-react</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Used In</h3>
              <p className="text-font-primary">FiltersCard</p>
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
                  <td className="py-3 px-4 font-mono text-sm text-font-primary">onApplyFilters</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">
                    (filters: Record&lt;string, unknown&gt;) =&gt; void
                  </td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">required</td>
                  <td className="py-3 px-4 text-sm text-font-secondary">Callback when filters are applied</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-mono text-sm text-font-primary">userType</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">
                    "intermediary" | "foreign" | "reporting"
                  </td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">"intermediary"</td>
                  <td className="py-3 px-4 text-sm text-font-secondary">User type to determine available filters</td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>

        {/* Features */}
        <div className="bg-surface-elevated border border-border-default-default rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-font-primary mb-4">Key Features</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-success-color-default flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-font-primary mb-1">Portal-based Rendering</h3>
                <p className="text-sm text-font-secondary">Uses React Portal to render outside parent container</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-success-color-default flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-font-primary mb-1">Smart Positioning</h3>
                <p className="text-sm text-font-secondary">Automatically positions within viewport bounds</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-success-color-default flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-font-primary mb-1">Active Filter Display</h3>
                <p className="text-sm text-font-secondary">Shows currently active filters with remove option</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-success-color-default flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-font-primary mb-1">13+ Filter Options</h3>
                <p className="text-sm text-font-secondary">Comprehensive filtering for all report attributes</p>
              </div>
            </div>
          </div>
        </div>

        {/* Real Usage Example */}
        <div className="bg-surface-elevated border border-border-default-default rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-font-primary mb-4">Real Usage Example</h2>

          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-font-primary">Filters Card Integration</h3>
              <span className="text-xs font-mono text-font-secondary bg-background-secondary px-2 py-1 rounded">
                components/organisms/FiltersCard.tsx
              </span>
            </div>
            <p className="text-sm text-font-secondary mb-4">
              Used in the FiltersCard component to provide advanced filtering for reports, requests, and dividends
            </p>
            <div className="bg-background-dark rounded-xl p-4 overflow-x-auto">
              <pre className="text-sm text-font-light font-mono">
                {`<FilterDropdown
  onApplyFilters={handleApplyFilters}
  userType={userRole}
/>`}
              </pre>
            </div>
          </div>

          <div className="bg-background-secondary border border-border-default-default rounded-xl p-4">
            <h4 className="text-sm font-semibold text-font-primary mb-2">Available Filters</h4>
            <div className="grid grid-cols-3 gap-2 text-xs text-font-secondary">
              <div>• Reporting Period</div>
              <div>• Serial Number</div>
              <div>• Report Recipient</div>
              <div>• Client Name</div>
              <div>• Client Type</div>
              <div>• Report Type</div>
              <div>• Tax Residency</div>
              <div>• Processing State</div>
              <div>• ISIN Code</div>
              <div>• Payment Date</div>
              <div>• Nominal</div>
              <div>• Depot Type</div>
              <div>• SLA Status</div>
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
                <li className="font-mono">bg-white</li>
                <li className="font-mono">bg-blue-100 (active filters)</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Border</h3>
              <ul className="space-y-1 text-sm text-font-primary">
                <li className="font-mono">border-slate-200</li>
                <li className="font-mono">border-slate-300</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Shadow</h3>
              <ul className="space-y-1 text-sm text-font-primary">
                <li className="font-mono">shadow-2xl</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Effects</h3>
              <ul className="space-y-1 text-sm text-font-primary">
                <li className="font-mono">backdrop-blur-xl</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
