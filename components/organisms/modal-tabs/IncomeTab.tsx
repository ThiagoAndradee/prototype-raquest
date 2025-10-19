"use client"

import { InfoItem } from "../../molecules/InfoItem"
import { Icon } from "../../atoms/Icon"

interface IncomeTabProps {
  selectedReport: any
}

export function IncomeTab({ selectedReport }: IncomeTabProps) {
  return (
    <div className="space-y-4">
      <div className="bg-slate-50/50 border border-slate-200/50 rounded-xl p-3">
        <div className="flex items-center gap-2 mb-3">
          <Icon name="dollar-sign" size={16} className="text-slate-600" />
          <h3 className="text-sm font-bold text-slate-800">Income Details</h3>
        </div>
        <div className="space-y-2 text-sm">
          <InfoItem label="ISIN" value={selectedReport.isin} />
          <InfoItem label="Security Name" value="Deutsche Telekom AG" />
          <InfoItem label="Payment Date" value="2024-03-15" />
          <InfoItem label="Gross Income" value="€15,750.00" />
          <InfoItem label="Tax Withheld" value="€4,725.00" />
          <InfoItem label="Net Income" value="€11,025.00" />
          <InfoItem label="Tax Rate Applied" value="30%" />
          <InfoItem label="Income Type" value="Dividend" />
        </div>
      </div>

      <div className="bg-slate-50/50 border border-slate-200/50 rounded-xl p-4">

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-slate-200">
                <th className="text-left py-2 text-sm font-bold text-slate-800 tracking-wide">Tax Rates</th>
                 <th className="text-center py-2 font-medium text-slate-700 text-xs uppercase tracking-wide">Withheld</th>
                <th className="text-center py-2 font-medium text-slate-700 text-xs uppercase tracking-wide">Calculated</th>
                <th className="text-center py-2 font-medium text-slate-700 text-xs uppercase tracking-wide">Reported</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              <tr>
                <td className="py-3 text-slate-600">Capital Yield Tax And Surcharges Rate</td>
                <td className="py-3 text-center">26.5%</td>
                <td className="py-3 text-center">26.5%</td>
                <td className="py-3 text-center">26.5%</td>
              </tr>
              <tr>
                <td className="py-3 text-slate-600">Capital Yield Tax And Surcharges</td>
                <td className="py-3 text-center">1229</td>
                <td className="py-3 text-center">1229</td>
                <td className="py-3 text-center">1229</td>
              </tr>
              <tr>
                <td className="py-3 text-slate-600">Capital Yield Tax Rate</td>
                <td className="py-3 text-center">25%</td>
                <td className="py-3 text-center">25%</td>
                <td className="py-3 text-center">25%</td>
              </tr>
              <tr>
                <td className="py-3 text-slate-600">Capital Yield Tax</td>
                <td className="py-3 text-center">1229</td>
                <td className="py-3 text-center">1229</td>
                <td className="py-3 text-center">1229</td>
              </tr>
              <tr>
                <td className="py-3 text-slate-600">Capital Yield Surcharges Rate</td>
                <td className="py-3 text-center">5,5%</td>
                <td className="py-3 text-center">5,5%</td>
                <td className="py-3 text-center">5,5%</td>
              </tr>
              <tr>
                <td className="py-3 text-slate-600">Capital Yield Surcharges</td>
                <td className="py-3 text-center">1220</td>
                <td className="py-3 text-center">1220</td>
                <td className="py-3 text-center">1220</td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  )
}
