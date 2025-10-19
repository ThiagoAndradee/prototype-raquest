"use client"

interface TransactionsTabProps {
  selectedReport?: any
}

export function TransactionsTab({ selectedReport }: TransactionsTabProps) {
  return (
    <div className="p-4 space-y-4">
      {/* Payment Chain Visual Diagram */}
      <div className="flex flex-col items-center space-y-4 max-w-lg mx-auto">
        {/* Client Card */}
        <div className="w-full bg-white border border-slate-200 rounded-lg p-4 shadow-sm">
          <div className="text-center">
            <div className="text-xs font-medium text-slate-500 mb-2">CLIENT NAME</div>
            <div className="font-semibold text-base text-slate-800 mb-3">RAQUEST Foreign Bank A</div>
            <div className="grid grid-cols-1 gap-2 text-xs text-slate-600">
              <div>
                <span className="font-medium">Address:</span> Hauptstrasse 123
              </div>
              <div>
                <span className="font-medium">ZIP & City:</span> 9490 Vaduz
              </div>
              <div>
                <span className="font-medium">Country:</span> Liechtenstein
              </div>
            </div>
          </div>
        </div>

        {/* Arrow Down */}
        <div className="flex flex-col items-center">
          <div className="w-px h-4 bg-slate-300"></div>
          <svg className="w-4 h-4 text-slate-400" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 3a1 1 0 011 1v10.586l2.293-2.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 14.586V4a1 1 0 011-1z"
              clipRule="evenodd"
            />
          </svg>
          <div className="w-px h-4 bg-slate-300"></div>
        </div>

        {/* Financial Institution Card */}
        <div className="w-full bg-white border border-slate-200 rounded-lg p-4 shadow-sm">
          <div className="text-center">
            <div className="text-xs font-medium text-slate-500 mb-2">FINANCIAL INSTITUTION</div>
            <div className="font-semibold text-base text-slate-800 mb-3">RAQUEST Intermediary Bank</div>
            <div className="grid grid-cols-1 gap-2 text-xs text-slate-600">
              <div>
                <span className="font-medium">Address:</span> Bahnhofstrasse 45
              </div>
              <div>
                <span className="font-medium">ZIP & City:</span> 8001 Zürich
              </div>
              <div>
                <span className="font-medium">Country:</span> Switzerland
              </div>
            </div>
          </div>
        </div>

        {/* Arrow Down */}
        <div className="flex flex-col items-center">
          <div className="w-px h-4 bg-slate-300"></div>
          <svg className="w-4 h-4 text-slate-400" fill="currentColor" viewBox="0 0 20 20">
            <path
              fillRule="evenodd"
              d="M10 3a1 1 0 011 1v10.586l2.293-2.293a1 1 0 111.414 1.414l-4 4a1 1 0 01-1.414 0l-4-4a1 1 0 111.414-1.414L9 14.586V4a1 1 0 011-1z"
              clipRule="evenodd"
            />
          </svg>
          <div className="w-px h-4 bg-slate-300"></div>
        </div>

        {/* Receiver Card */}
        <div className="w-full bg-white border border-slate-200 rounded-lg p-4 shadow-sm">
          <div className="text-center">
            <div className="text-xs font-medium text-slate-500 mb-2">RECEIVER</div>
            <div className="font-semibold text-base text-slate-800 mb-3">Citibank Europe plc, Germany Branch</div>
            <div className="grid grid-cols-1 gap-2 text-xs text-slate-600">
              <div>
                <span className="font-medium">Address:</span> Reuterweg 16
              </div>
              <div>
                <span className="font-medium">ZIP & City:</span> 60323 Frankfurt am Main
              </div>
              <div>
                <span className="font-medium">Country:</span> Germany
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Payment Details */}
      <div className="mt-6 bg-slate-50 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-slate-800 mb-3">Payment Details</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div>
            <span className="font-medium text-slate-600">Reference:</span>
            <div className="text-slate-800">PAY-2024-001234</div>
          </div>
          <div>
            <span className="font-medium text-slate-600">Status:</span>
            <div className="text-green-600 font-medium">Completed</div>
          </div>
          <div>
            <span className="font-medium text-slate-600">Processing Date:</span>
            <div className="text-slate-800">2024-01-15</div>
          </div>
        </div>
      </div>

      {/* Chain Information */}
      <div className="bg-slate-50 rounded-lg p-4">
        <h3 className="text-sm font-semibold text-slate-800 mb-3">Chain Information</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-3 text-xs">
          <div>
            <span className="font-medium text-slate-600">Intermediaries:</span>
            <div className="text-slate-800">1</div>
          </div>
          <div>
            <span className="font-medium text-slate-600">Chain Length:</span>
            <div className="text-slate-800">3 entities</div>
          </div>
          <div>
            <span className="font-medium text-slate-600">Verification:</span>
            <div className="text-green-600 font-medium">Verified</div>
          </div>
        </div>
      </div>
    </div>
  )
}
