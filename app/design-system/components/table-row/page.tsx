"use client"

export default function TableRowPage() {
  return (
    <div className="min-h-screen bg-background-primary p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-font-primary mb-2">TableRow</h1>
          <p className="text-lg text-font-secondary">
            A complex molecule component that renders expandable table rows with rich data visualization
          </p>
        </div>

        {/* Component Info */}
        <div className="bg-surface-elevated border border-border-default-default rounded-2xl p-6 mb-8">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Category</h3>
              <p className="text-font-primary">Molecules / Data Display</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">File Location</h3>
              <p className="text-xs font-mono text-font-primary">components/molecules/TableRow.tsx</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Dependencies</h3>
              <p className="text-xs font-mono text-font-primary">Checkbox, Icon, Badge, InfoItem, lucide-react</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Used In</h3>
              <p className="text-font-primary">ReportsTable, RequestsTable</p>
            </div>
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
                <h3 className="font-semibold text-font-primary mb-1">Expandable Rows</h3>
                <p className="text-sm text-font-secondary">Click to expand and see additional details</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-success-color-default flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-font-primary mb-1">Bulk Selection</h3>
                <p className="text-sm text-font-secondary">Checkbox for multi-select operations</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-success-color-default flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-font-primary mb-1">Quick Actions</h3>
                <p className="text-sm text-font-secondary">View, approve, reject buttons with tooltips</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-success-color-default flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-font-primary mb-1">Status Indicators</h3>
                <p className="text-sm text-font-secondary">Color-coded badges for states and SLA</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-success-color-default flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-font-primary mb-1">Overclaiming Alert</h3>
                <p className="text-sm text-font-secondary">Red highlight for overclaiming reports</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-success-color-default flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-font-primary mb-1">Memoized</h3>
                <p className="text-sm text-font-secondary">Performance optimized with React.memo</p>
              </div>
            </div>
          </div>
        </div>

        {/* Real Usage Examples */}
        <div className="bg-surface-elevated border border-border-default-default rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-font-primary mb-4">Real Usage Examples</h2>

          {/* Example 1: Reports Table */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-font-primary">Reports Table</h3>
              <span className="text-xs font-mono text-font-secondary bg-background-secondary px-2 py-1 rounded">
                components/organisms/ReportsTable.tsx
              </span>
            </div>
            <p className="text-sm text-font-secondary mb-4">
              Used in the main reports table to display CRS/FATCA reports with full details
            </p>
            <div className="bg-background-dark rounded-xl p-4 overflow-x-auto">
              <pre className="text-sm text-font-light font-mono">
                {`<TableRow
  report={report}
  index={index}
  isSelected={selectedReports.includes(report.key)}
  onSelect={() => handleSelectReport(report.key)}
  onView={() => handleViewReport(report)}
  onApprove={() => handleApproveReport(report.key)}
  onReject={() => handleRejectReport(report.key)}
  userRole={userRole}
  isExpanded={expandedRows.includes(report.key)}
  onToggleExpand={() => handleToggleExpand(report.key)}
/>`}
              </pre>
            </div>
          </div>

          {/* Example 2: Requests Table */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-font-primary">Requests Table</h3>
              <span className="text-xs font-mono text-font-secondary bg-background-secondary px-2 py-1 rounded">
                components/organisms/RequestsTable.tsx
              </span>
            </div>
            <p className="text-sm text-font-secondary mb-4">
              Used in the requests management page to display reclaim requests
            </p>
            <div className="bg-background-dark rounded-xl p-4 overflow-x-auto">
              <pre className="text-sm text-font-light font-mono">
                {`<TableRow
  report={request}
  isSelected={selectedRequests.includes(request.key)}
  onSelect={() => toggleRequestSelection(request.key)}
  onView={() => openRequestModal(request)}
  isExpanded={expandedRows.includes(request.key)}
  onToggleExpand={() => toggleRowExpansion(request.key)}
/>`}
              </pre>
            </div>
          </div>
        </div>

        {/* Status Colors */}
        <div className="bg-surface-elevated border border-border-default-default rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-font-primary mb-4">Status Color Mapping</h2>
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-3">Processing States</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-16 h-6 bg-emerald-100 border border-emerald-200 rounded"></div>
                  <span className="text-sm text-font-primary">Approved</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-6 bg-red-100 border border-red-200 rounded"></div>
                  <span className="text-sm text-font-primary">Rejected</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-6 bg-blue-100 border border-blue-200 rounded"></div>
                  <span className="text-sm text-font-primary">Ready for Approval</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-6 bg-amber-100 border border-amber-200 rounded"></div>
                  <span className="text-sm text-font-primary">Under Review</span>
                </div>
              </div>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-3">SLA Status</h3>
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <div className="w-16 h-6 bg-emerald-100 border border-emerald-200 rounded"></div>
                  <span className="text-sm text-font-primary">On Time</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-6 bg-amber-100 border border-amber-200 rounded"></div>
                  <span className="text-sm text-font-primary">At Risk</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-16 h-6 bg-red-100 border border-red-200 rounded"></div>
                  <span className="text-sm text-font-primary">Overdue</span>
                </div>
              </div>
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
                <li className="font-mono">bg-white / bg-slate-50/30 (alternating)</li>
                <li className="font-mono">bg-blue-50 (selected)</li>
                <li className="font-mono">bg-red-50 (overclaiming)</li>
                <li className="font-mono">hover:bg-slate-50/50</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Border</h3>
              <ul className="space-y-1 text-sm text-font-primary">
                <li className="font-mono">border-slate-200/50</li>
                <li className="font-mono">border-l-4 border-red-400 (overclaiming)</li>
                <li className="font-mono">border-l-4 border-teal-400 (expanded)</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Status Badges</h3>
              <ul className="space-y-1 text-sm text-font-primary">
                <li className="font-mono">bg-emerald-100 text-emerald-700</li>
                <li className="font-mono">bg-red-100 text-red-700</li>
                <li className="font-mono">bg-blue-100 text-blue-700</li>
                <li className="font-mono">bg-amber-100 text-amber-700</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Action Buttons</h3>
              <ul className="space-y-1 text-sm text-font-primary">
                <li className="font-mono">bg-blue-50 hover:bg-blue-100</li>
                <li className="font-mono">bg-green-50 hover:bg-green-100</li>
                <li className="font-mono">bg-red-50 hover:bg-red-100</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
