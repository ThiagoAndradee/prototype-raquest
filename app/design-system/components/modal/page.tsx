"use client"

export default function ModalPage() {
  return (
    <div className="min-h-screen bg-background-primary p-8">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-font-primary mb-2">Modal</h1>
          <p className="text-lg text-font-secondary">
            A complex organism component that provides modal dialogs with tabs, navigation, and multiple variants
          </p>
        </div>

        {/* Component Info */}
        <div className="bg-surface-elevated border border-border-default-default rounded-2xl p-6 mb-8">
          <div className="grid grid-cols-2 gap-6">
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Category</h3>
              <p className="text-font-primary">Organisms / Overlay</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">File Location</h3>
              <p className="text-xs font-mono text-font-primary">components/organisms/Modal.tsx</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Dependencies</h3>
              <p className="text-xs font-mono text-font-primary">Button, Icon</p>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Used In</h3>
              <p className="text-font-primary">Report details, Request details</p>
            </div>
          </div>
        </div>

        {/* Props */}
        <div className="bg-surface-elevated border border-border-default-default rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-font-primary mb-4">Props</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-border-default-default">
                  <th className="text-left py-3 px-4 text-sm font-semibold text-font-primary">Prop</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-font-primary">Type</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-font-primary">Default</th>
                  <th className="text-left py-3 px-4 text-sm font-semibold text-font-primary">Description</th>
                </tr>
              </thead>
              <tbody className="text-xs">
                <tr className="border-b border-border-default-default">
                  <td className="py-3 px-4 font-mono text-font-primary">visible</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">boolean</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">required</td>
                  <td className="py-3 px-4 text-font-secondary">Whether modal is visible</td>
                </tr>
                <tr className="border-b border-border-default-default">
                  <td className="py-3 px-4 font-mono text-font-primary">title</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">string</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">required</td>
                  <td className="py-3 px-4 text-font-secondary">Modal title</td>
                </tr>
                <tr className="border-b border-border-default-default">
                  <td className="py-3 px-4 font-mono text-font-primary">subtitle</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">string</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">-</td>
                  <td className="py-3 px-4 text-font-secondary">Optional subtitle</td>
                </tr>
                <tr className="border-b border-border-default-default">
                  <td className="py-3 px-4 font-mono text-font-primary">activeTab</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">string</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">required</td>
                  <td className="py-3 px-4 text-font-secondary">Currently active tab key</td>
                </tr>
                <tr className="border-b border-border-default-default">
                  <td className="py-3 px-4 font-mono text-font-primary">tabs</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">{`{key: string, label: string}[]`}</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">required</td>
                  <td className="py-3 px-4 text-font-secondary">Array of tab configurations</td>
                </tr>
                <tr className="border-b border-border-default-default">
                  <td className="py-3 px-4 font-mono text-font-primary">onTabChange</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">(tab: string) =&gt; void</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">required</td>
                  <td className="py-3 px-4 text-font-secondary">Callback when tab changes</td>
                </tr>
                <tr className="border-b border-border-default-default">
                  <td className="py-3 px-4 font-mono text-font-primary">onClose</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">() =&gt; void</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">required</td>
                  <td className="py-3 px-4 text-font-secondary">Callback to close modal</td>
                </tr>
                <tr className="border-b border-border-default-default">
                  <td className="py-3 px-4 font-mono text-font-primary">children</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">ReactNode</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">required</td>
                  <td className="py-3 px-4 text-font-secondary">Modal content</td>
                </tr>
                <tr className="border-b border-border-default-default">
                  <td className="py-3 px-4 font-mono text-font-primary">footer</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">ReactNode</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">-</td>
                  <td className="py-3 px-4 text-font-secondary">Optional footer content</td>
                </tr>
                <tr className="border-b border-border-default-default">
                  <td className="py-3 px-4 font-mono text-font-primary">slideOut</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">boolean</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">false</td>
                  <td className="py-3 px-4 text-font-secondary">Use slide-out variant</td>
                </tr>
                <tr className="border-b border-border-default-default">
                  <td className="py-3 px-4 font-mono text-font-primary">onPreviousReport</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">() =&gt; void</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">-</td>
                  <td className="py-3 px-4 text-font-secondary">Navigate to previous report</td>
                </tr>
                <tr className="border-b border-border-default-default">
                  <td className="py-3 px-4 font-mono text-font-primary">onNextReport</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">() =&gt; void</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">-</td>
                  <td className="py-3 px-4 text-font-secondary">Navigate to next report</td>
                </tr>
                <tr className="border-b border-border-default-default">
                  <td className="py-3 px-4 font-mono text-font-primary">isFirstReport</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">boolean</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">false</td>
                  <td className="py-3 px-4 text-font-secondary">Disable previous button</td>
                </tr>
                <tr>
                  <td className="py-3 px-4 font-mono text-font-primary">isLastReport</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">boolean</td>
                  <td className="py-3 px-4 font-mono text-font-secondary">false</td>
                  <td className="py-3 px-4 text-font-secondary">Disable next button</td>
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
              <h3 className="text-lg font-semibold text-font-primary mb-2">Centered Modal (Default)</h3>
              <p className="text-sm text-font-secondary mb-3">
                Standard centered modal with backdrop overlay, max-width 4xl, max-height 90vh
              </p>
              <div className="bg-background-secondary border border-border-default-default rounded-xl p-4">
                <div className="text-xs text-font-secondary">
                  • Centered on screen with backdrop blur
                  <br />• Vertical sidebar with tabs on left
                  <br />• Content area on right
                  <br />• Optional footer at bottom
                </div>
              </div>
            </div>

            <div>
              <h3 className="text-lg font-semibold text-font-primary mb-2">Slide-Out Modal</h3>
              <p className="text-sm text-font-secondary mb-3">
                Slides in from right side, takes 2/3 of screen width and 95% height
              </p>
              <div className="bg-background-secondary border border-border-default-default rounded-xl p-4">
                <div className="text-xs text-font-secondary">
                  • Slides from right with animation
                  <br />• Larger viewing area (2/3 width)
                  <br />• Previous/Next navigation in footer
                  <br />• Ideal for sequential content viewing
                </div>
              </div>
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
                <h3 className="font-semibold text-font-primary mb-1">Tabbed Interface</h3>
                <p className="text-sm text-font-secondary">Vertical sidebar with multiple tabs</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-success-color-default flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-font-primary mb-1">Two Variants</h3>
                <p className="text-sm text-font-secondary">Centered or slide-out from right</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-success-color-default flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-font-primary mb-1">Navigation</h3>
                <p className="text-sm text-font-secondary">Previous/Next buttons for sequential content</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-success-color-default flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-font-primary mb-1">Backdrop Blur</h3>
                <p className="text-sm text-font-secondary">Glassmorphism effect with backdrop blur</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-success-color-default flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-font-primary mb-1">Animations</h3>
                <p className="text-sm text-font-secondary">Smooth fade-in and slide animations</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <div className="w-6 h-6 rounded-full bg-success-color-default flex items-center justify-center flex-shrink-0 mt-0.5">
                <span className="text-white text-xs">✓</span>
              </div>
              <div>
                <h3 className="font-semibold text-font-primary mb-1">Flexible Footer</h3>
                <p className="text-sm text-font-secondary">Optional custom footer content</p>
              </div>
            </div>
          </div>
        </div>

        {/* Real Usage Examples */}
        <div className="bg-surface-elevated border border-border-default-default rounded-2xl p-6 mb-8">
          <h2 className="text-2xl font-bold text-font-primary mb-4">Real Usage Examples</h2>

          {/* Example 1: Report Details */}
          <div className="mb-8">
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-font-primary">Report Details Modal</h3>
              <span className="text-xs font-mono text-font-secondary bg-background-secondary px-2 py-1 rounded">
                components/pages/ManageReports.tsx
              </span>
            </div>
            <p className="text-sm text-font-secondary mb-4">
              Slide-out modal used to view detailed report information with multiple tabs
            </p>
            <div className="bg-background-dark rounded-xl p-4 overflow-x-auto">
              <pre className="text-sm text-font-light font-mono">
                {`<Modal
  visible={modalVisible}
  title={\`Report #\${selectedReport?.serialNumber}\`}
  subtitle={\`\${selectedReport?.reportType} - \${selectedReport?.client}\`}
  activeTab={activeTab}
  tabs={[
    { key: "overview", label: "Overview" },
    { key: "ownership", label: "Ownership" },
    { key: "transactions", label: "Transactions" },
    { key: "tax-certificate", label: "Tax Certificate" },
    { key: "xml", label: "XML View" }
  ]}
  onTabChange={setActiveTab}
  onClose={() => setModalVisible(false)}
  slideOut={true}
  onPreviousReport={handlePreviousReport}
  onNextReport={handleNextReport}
  isFirstReport={currentIndex === 0}
  isLastReport={currentIndex === reports.length - 1}
  footer={
    <>
      <Button variant="secondary" onClick={() => setModalVisible(false)}>
        Close
      </Button>
      <Button onClick={handleApprove}>
        Approve Report
      </Button>
    </>
  }
>
  {renderTabContent()}
</Modal>`}
              </pre>
            </div>
          </div>

          {/* Example 2: Request Details */}
          <div>
            <div className="flex items-center justify-between mb-3">
              <h3 className="text-lg font-semibold text-font-primary">Request Details Modal</h3>
              <span className="text-xs font-mono text-font-secondary bg-background-secondary px-2 py-1 rounded">
                components/pages/ManageRequests.tsx
              </span>
            </div>
            <p className="text-sm text-font-secondary mb-4">
              Centered modal used for viewing and managing client requests
            </p>
            <div className="bg-background-dark rounded-xl p-4 overflow-x-auto">
              <pre className="text-sm text-font-light font-mono">
                {`<Modal
  visible={requestModalVisible}
  title="Request Details"
  subtitle={\`Request #\${selectedRequest?.id}\`}
  activeTab={activeTab}
  tabs={[
    { key: "details", label: "Details" },
    { key: "documents", label: "Documents" },
    { key: "history", label: "History" }
  ]}
  onTabChange={setActiveTab}
  onClose={() => setRequestModalVisible(false)}
  footer={
    <>
      <Button variant="secondary" onClick={() => setRequestModalVisible(false)}>
        Cancel
      </Button>
      <Button variant="danger" onClick={handleReject}>
        Reject
      </Button>
      <Button onClick={handleApprove}>
        Approve
      </Button>
    </>
  }
>
  {renderRequestContent()}
</Modal>`}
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
                <li className="font-mono">bg-white/95</li>
                <li className="font-mono">bg-slate-50/30 (sidebar)</li>
                <li className="font-mono">bg-slate-50/50 (footer)</li>
                <li className="font-mono">bg-black/60 (backdrop)</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Border</h3>
              <ul className="space-y-1 text-sm text-font-primary">
                <li className="font-mono">border-slate-200/50</li>
                <li className="font-mono">border-r-2 border-blue-600 (active tab)</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Effects</h3>
              <ul className="space-y-1 text-sm text-font-primary">
                <li className="font-mono">backdrop-blur-xl</li>
                <li className="font-mono">backdrop-blur-sm</li>
                <li className="font-mono">shadow-2xl</li>
              </ul>
            </div>
            <div>
              <h3 className="text-sm font-semibold text-font-secondary mb-2">Animations</h3>
              <ul className="space-y-1 text-sm text-font-primary">
                <li className="font-mono">animate-in fade-in</li>
                <li className="font-mono">slide-in-from-bottom-4</li>
                <li className="font-mono">slide-in-from-right</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
