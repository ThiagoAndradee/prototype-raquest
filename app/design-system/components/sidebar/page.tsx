"use client"

export default function SidebarPage() {
  return (
    <div className="min-h-screen bg-background-primary p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-font-primary mb-2">Sidebar</h1>
          <p className="text-lg text-font-secondary">
            An organism component that provides the main navigation sidebar with collapsible functionality
          </p>
        </div>

        {/* Component Info */}
        <div className="bg-surface-elevated border border-border-default-default rounded-2xl p-6 mb-8">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Category</h3>
              <p className="text-font-primary">Organisms / Navigation</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">File Location</h3>
              <p className="text-xs font-mono text-font-primary">components/organisms/Sidebar.tsx</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Dependencies</h3>
              <p className="text-xs font-mono text-font-primary">Logo, Icon, useAuth</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Used In</h3>
              <p className="text-font-primary">Main layout (all pages)</p>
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
                  <td className="py-3 px-4 font-mono text-sm text-font-primary">collapsed</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">boolean</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">required</td>
                  <td className="py-3 px-4 text-sm text-font-secondary">Whether sidebar is collapsed</td>
                </tr>
                <tr className="border-b border-border-default-default">
                  <td className="py-3 px-4 font-mono text-sm text-font-primary">onToggleCollapse</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">() =&gt; void</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">required</td>
                  <td className="py-3 px-4 text-sm text-font-secondary">Callback to toggle collapse state</td>
                </tr>
                <tr className="border-b border-border-default-default">
                  <td className="py-3 px-4 font-mono text-sm text-font-primary">activePage</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">string</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">"manage-reports"</td>
                  <td className="py-3 px-4 text-sm text-font-secondary">Currently active page key</td>
                </tr>
                <tr className="border-b border-border-default-default">
                  <td className="py-3 px-4 font-mono text-sm text-font-primary">onNavigate</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">(page: string) =&gt; void</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">-</td>
                  <td className="py-3 px-4 text-sm text-font-secondary">Callback when navigation item is clicked</td>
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

        {/* Features */}
        <div className="bg-surface-elevated border border-border-default-default rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-font-primary mb-4">Key Features</h2>
          <div className="grid grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-success-color-default flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-font-primary mb-1">Collapsible</h3>
                <p className="text-sm text-font-secondary">Collapses to icon-only view (64px → 256px)</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-success-color-default flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-font-primary mb-1">Organized Sections</h3>
                <p className="text-sm text-font-secondary">General, Tools, and Support sections</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-success-color-default flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-font-primary mb-1">Active State</h3>
                <p className="text-sm text-font-secondary">Highlights current page with darker background</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-success-color-default flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-font-primary mb-1">User Profile</h3>
                <p className="text-sm text-font-secondary">Shows user avatar and role at bottom</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-success-color-default flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-font-primary mb-1">Fixed Position</h3>
                <p className="text-sm text-font-secondary">Stays fixed on left side during scroll</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-success-color-default flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-font-primary mb-1">Logout Integration</h3>
                <p className="text-sm text-font-secondary">Integrated with useAuth hook for logout</p>
              </div>
            </div>
          </div>
        </div>

        {/* Navigation Structure */}
        <div className="bg-surface-elevated border border-border-default-default rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-font-primary mb-4">Navigation Structure</h2>
          <div className="grid grid-cols-3 gap-6">
            <div>
              <h3 className="text-sm font-semibold text-font-primary mb-3 uppercase tracking-wide">General</h3>
              <ul className="space-y-2 text-sm text-font-secondary">
                <li>• Dashboard</li>
                <li>• Manage Clients</li>
                <li>• Manage Reports</li>
                <li>• Client Requests</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-primary mb-3 uppercase tracking-wide">Tools</h3>
              <ul className="space-y-2 text-sm text-font-secondary">
                <li>• Data Import</li>
                <li>• Analytics</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-primary mb-3 uppercase tracking-wide">Support</h3>
              <ul className="space-y-2 text-sm text-font-secondary">
                <li>• Settings</li>
                <li>• Help</li>
                <li>• Sign Out</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Real Usage Example */}
        <div className="bg-surface-elevated border border-border-default-default rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-font-primary mb-4">Real Usage Example</h2>

          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-font-primary">Main Layout</h3>
              <span className="text-xs font-mono text-font-secondary bg-background-secondary px-2 py-1 rounded">
                app/layout.tsx
              </span>
            </div>
            <p className="text-sm text-font-secondary mb-4">
              Used in the main application layout to provide navigation across all pages
            </p>
            <div className="bg-background-dark rounded-xl p-4 overflow-x-auto">
              <pre className="text-sm text-font-light font-mono">
                {`const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
const [activePage, setActivePage] = useState("manage-reports")

<Sidebar
  collapsed={sidebarCollapsed}
  onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
  activePage={activePage}
  onNavigate={(page) => {
    setActivePage(page)
    router.push(\`/\${page}\`)
  }}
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
                <li className="font-mono">bg-[#007298] (brand primary)</li>
                <li className="font-mono">bg-[#005a73] (active state)</li>
                <li className="font-mono">bg-white/10 (hover state)</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Text</h3>
              <ul className="space-y-1 text-sm text-font-primary">
                <li className="font-mono">text-white</li>
                <li className="font-mono">text-white/80</li>
                <li className="font-mono">text-white/50 (labels)</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Border</h3>
              <ul className="space-y-1 text-sm text-font-primary">
                <li className="font-mono">border-white/10</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Effects</h3>
              <ul className="space-y-1 text-sm text-font-primary">
                <li className="font-mono">backdrop-blur-sm</li>
                <li className="font-mono">transition-all duration-300</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
