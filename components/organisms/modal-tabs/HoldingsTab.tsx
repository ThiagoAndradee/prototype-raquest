"use client"

import { InfoItem } from "../../molecules/InfoItem"
import { Icon } from "../../atoms/Icon"

interface HoldingsTabProps {
  selectedReport: any
}

export function HoldingsTab({ selectedReport }: HoldingsTabProps) {
  return (
    <div className="space-y-4">
      {/* Current Holdings */}
      <div className="bg-slate-50/50 border border-slate-200/50 rounded-xl p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon name="briefcase" size={16} className="text-slate-600" />
          <h3 className="text-sm font-bold text-slate-800">Current Holdings</h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <InfoItem label="Security Name" value="SAP SE" />
          <InfoItem label="Current Quantity" value="500 shares" />
        </div>
      </div>

      {/* Holdings Details */}
      <div className="bg-slate-50/50 border border-slate-200/50 rounded-xl p-4">
        <div className="flex items-center gap-2 mb-4">
          <Icon name="layers" size={16} className="text-slate-600" />
          <h3 className="text-sm font-bold text-slate-800">Holdings Details</h3>
        </div>

        {/* Top two columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          {/* Borrowed */}
          <div className="space-y-3">
            <h4 className="font-medium text-slate-700 text-xs uppercase tracking-wide">Nominal Borrowed</h4>
            <div className="space-y-2">
              <InfoItem label="CumCum" value="12,500.00" />
              <InfoItem label="CumEx" value="8,750.00" />
              <InfoItem label="ExCum" value="6,250.00" />
              <InfoItem label="ExEx" value="4,100.00" />
            </div>
          </div>

          {/* Repurchased */}
          <div className="space-y-3">
            <h4 className="font-medium text-slate-700 text-xs uppercase tracking-wide">Nominal Repurchased</h4>
            <div className="space-y-2">
              <InfoItem label="CumCum" value="9,200.00" />
              <InfoItem label="CumEx" value="7,800.00" />
              <InfoItem label="ExCum" value="5,400.00" />
              <InfoItem label="ExEx" value="3,600.00" />
            </div>
          </div>
        </div>

        {/* Nominal Other below */}
        <div className="mt-6 pt-4 border-t border-slate-200">
          <h4 className="font-medium text-slate-700 text-xs uppercase tracking-wide mb-3">Nominal Other</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
            <InfoItem label="CumCum" value="15,300.00" />
            <InfoItem label="CumEx" value="11,900.00" />
            <InfoItem label="ExCum" value="8,700.00" />
            <InfoItem label="ExEx" value="6,200.00" />
          </div>
        </div>
      </div>
    </div>
  )
}
