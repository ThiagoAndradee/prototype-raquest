"use client"

export default function HeaderPage() {
  return (
    <div className="min-h-screen bg-background-primary p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-font-primary mb-2">Header</h1>
          <p className="text-lg text-font-secondary">
            An organism component that provides the main page header with title, subtitle, and search functionality
          </p>
        </div>

        {/* Component Info */}
        <div className="bg-surface-elevated border border-border-default-default rounded-2xl p-6 mb-8">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Category</h3>
              <p className="text-font-primary">Organisms / Layout</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">File Location</h3>
              <p className="text-xs font-mono text-font-primary">components/organisms/Header.tsx</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Dependencies</h3>
              <p className="text-xs font-mono text-font-primary">SearchInput</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Used In</h3>
              <p className="text-font-primary">All main pages</p>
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
                  <td className="py-3 px-4 font-mono text-sm text-font-primary">title</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">string</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">required</td>
                  <td className="py-3 px-4 text-sm text-font-secondary">Main page title</td>
                </tr>
                <tr className="border-b border-border-default-default">
                  <td className="py-3 px-4 font-mono text-sm text-font-primary">subtitle</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">string</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">required</td>
                  <td className="py-3 px-4 text-sm text-font-secondary">Page description or subtitle</td>
                </tr>
                <tr className="border-b border-border-default-default">
                  <td className="py-3 px-4 font-mono text-sm text-font-primary">variant</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">"default" | "detail"</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">"default"</td>
                  <td className="py-3 px-4 text-sm text-font-secondary">Header layout variant</td>
                </tr>
                <tr className="border-b border-border-default-default">
                  <td className="py-3 px-4 font-mono text-sm text-font-primary">backButtonText</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">string</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">-</td>
                  <td className="py-3 px-4 text-sm text-font-secondary">Text for back button (detail variant)</td>
                </tr>
                <tr className="border-b border-border-default-default">
                  <td className="py-3 px-4 font-mono text-sm text-font-primary">onBackClick</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">() =&gt; void</td>
                  <td className="py-3 px-4 font-mono text-sm text-font-secondary">-</td>
                  <td className="py-3 px-4 text-sm text-font-secondary">Callback for back button click</td>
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

        {/* Variants */}
        <div className="bg-surface-elevated border border-border-default-default rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-font-primary mb-4">Variants</h2>

          <div className="space-y-6">
            <div>
              <h3 className="text-lg font-semibold text-font-primary mb-2">Default Variant</h3>
              <p className="text-sm text-font-secondary mb-3">
                Standard header with title, subtitle, and search bar on the right
              </p>
              <div className="bg-background-secondary border border-border-default-default rounded-xl p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-lg font-semibold text-font-primary">Manage Reports</div>
                    <div className="text-sm text-font-secondary mt-1">View and manage all tax reports</div>
                  </div>
                  <div className="w-64 h-10 bg-white border border-border-default-default rounded-lg flex items-center px-3 text-sm text-font-secondary">
                    Search...
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-font-primary mb-2">Detail Variant</h3>
              <p className="text-sm text-font-secondary mb-3">
                Detail page header with back button, title, and subtitle stacked vertically
              </p>
              <div className="bg-background-secondary border border-border-default-default rounded-xl p-4">
                <div className="space-y-3">
                  <button className="flex items-center gap-2 text-font-secondary hover:text-font-primary text-sm">
                    <span>←</span>
                    <span>Back to Reports</span>
                  </button>
                  <div>
                    <div className="text-lg font-semibold text-font-primary">Report #2024-Q1-001</div>
                    <div className="text-sm text-font-secondary mt-1">CRS Report for Deutsche Bank AG</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Real Usage Examples */}
        <div className="bg-surface-elevated border border-border-default-default rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-font-primary mb-4">Real Usage Examples</h2>

          {/* Example 1: Manage Reports */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-font-primary">Manage Reports Page</h3>
              <span className="text-xs font-mono text-font-secondary bg-background-secondary px-2 py-1 rounded">
                components/pages/ManageReports.tsx
              </span>
            </div>
            <p className="text-sm text-font-secondary mb-4">Default variant used in the main reports management page</p>
            <div className="bg-background-dark rounded-xl p-4 overflow-x-auto">
              <pre className="text-sm text-font-light font-mono">
                {`<Header
  title="Manage Reports"
  subtitle="View and manage all tax reports"
  variant="default"
/>`}
              </pre>
            </div>
          </div>

          {/* Example 2: Single Report */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-font-primary">Single Report Page</h3>
              <span className="text-xs font-mono text-font-secondary bg-background-secondary px-2 py-1 rounded">
                components/pages/SingleReport.tsx
              </span>
            </div>
            <p className="text-sm text-font-secondary mb-4">
              Detail variant used in individual report detail pages with back navigation
            </p>
            <div className="bg-background-dark rounded-xl p-4 overflow-x-auto">
              <pre className="text-sm text-font-light font-mono">
                {`<Header
  title={\`Report #\${report.serialNumber}\`}
  subtitle={\`\${report.reportType} Report for \${report.client}\`}
  variant="detail"
  backButtonText="Back to Reports"
  onBackClick={() => router.push('/manage-reports')}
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
                <li className="font-mono">bg-white</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Border</h3>
              <ul className="space-y-1 text-sm text-font-primary">
                <li className="font-mono">border-slate-200/50</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Text</h3>
              <ul className="space-y-1 text-sm text-font-primary">
                <li className="font-mono">text-slate-900 (title)</li>
                <li className="font-mono">text-slate-600 (subtitle)</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Spacing</h3>
              <ul className="space-y-1 text-sm text-font-primary">
                <li className="font-mono">px-6 py-4</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
