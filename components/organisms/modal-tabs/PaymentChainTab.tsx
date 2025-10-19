import { Icon } from "../../atoms/Icon"

interface PaymentChainTabProps {
  selectedReport: any
}

export function PaymentChainTab({ selectedReport }: PaymentChainTabProps) {
  return (
    <div className="space-y-6 py-4">
      {/* Payment Chain Diagram */}
      <div className="flex flex-col items-center space-y-8">
        {/* Client Name Box */}
        <div className="w-full max-w-md">
          <div className="bg-white border-2 border-slate-300 rounded-lg p-4 shadow-sm">
            <div className="text-xs font-semibold text-slate-600 mb-2">CLIENT NAME</div>
            <div className="font-medium text-slate-800 mb-3">RAQUEST Foreign Bank A</div>
            <div className="text-xs text-slate-500 space-y-1">
              <div>Address</div>
              <div>ZIP Code and City</div>
              <div>Country</div>
            </div>
          </div>
        </div>

        {/* Arrow Down */}
        <div className="flex flex-col items-center">
          <div className="w-px h-8 bg-slate-400"></div>
          <Icon name="chevron-down" size={20} className="text-slate-400" />
        </div>

        {/* Financial Institution Box */}
        <div className="w-full max-w-md">
          <div className="bg-white border-2 border-slate-300 rounded-lg p-4 shadow-sm">
            <div className="text-xs font-semibold text-slate-600 mb-2">FINANCIAL INSTITUTION</div>
            <div className="font-medium text-slate-800">RAQUEST Intermediary Bank</div>
          </div>
        </div>

        {/* Arrow Down */}
        <div className="flex flex-col items-center">
          <div className="w-px h-8 bg-slate-400"></div>
          <Icon name="chevron-down" size={20} className="text-slate-400" />
        </div>

        {/* Receiver Box */}
        <div className="w-full max-w-md">
          <div className="bg-white border-2 border-slate-300 rounded-lg p-4 shadow-sm">
            <div className="text-xs font-semibold text-slate-600 mb-2">RECEIVER</div>
            <div className="font-medium text-slate-800">Citibank Europe plc, Germany Branch</div>
          </div>
        </div>
      </div>

      {/* Additional Information */}
      <div className="mt-8 pt-6 border-t border-slate-200">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="space-y-2">
            <div className="font-medium text-slate-700">Payment Details</div>
            <div className="text-slate-600">
              <div>Reference: {selectedReport?.id || "SN5M7XR2L"}</div>
              <div>Status: Active</div>
              <div>Processing Date: 2024-01-15</div>
            </div>
          </div>
          <div className="space-y-2">
            <div className="font-medium text-slate-700">Chain Information</div>
            <div className="text-slate-600">
              <div>Total Intermediaries: 1</div>
              <div>Chain Length: 3 entities</div>
              <div>Verification: Complete</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
