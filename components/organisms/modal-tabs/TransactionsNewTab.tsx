"use client"

import { Badge } from "../../atoms/Badge"
import { Icon } from "../../atoms/Icon"

interface TransactionsNewTabProps {
  selectedReport: any
}

export function TransactionsNewTab({ selectedReport }: TransactionsNewTabProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Icon name="arrow-right-left" size={16} className="text-slate-600" />
        <h3 className="text-sm font-bold text-slate-800">Transactions</h3>
      </div>
      <div className="bg-slate-50/50 border border-slate-200/50 rounded-xl overflow-hidden">
        <table className="w-full text-sm">
          <thead className="bg-slate-100">
            <tr>
              <th className="px-3 py-2 text-left font-medium">Date</th>
              <th className="px-3 py-2 text-left font-medium">Type</th>
              <th className="px-3 py-2 text-left font-medium">Quantity</th>
              <th className="px-3 py-2 text-left font-medium">Price</th>
              <th className="px-3 py-2 text-left font-medium">Kind of Trade</th>
              <th className="px-3 py-2 text-left font-medium">Contractual Entitlement</th>
              <th className="px-3 py-2 text-left font-medium">Delivered Entitlement</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr>
              <td className="px-3 py-2">2027-05-15</td>
              <td className="px-3 py-2">
                <Badge variant="success">Acquisition</Badge>
              </td>
              <td className="px-3 py-2">1,000</td>
              <td className="px-3 py-2">€52.50</td>
              <td className="px-3 py-2">Market Order</td>
              <td className="px-3 py-2">
                <Badge variant="success">Yes</Badge>
              </td>
              <td className="px-3 py-2">
                <Badge variant="success">Yes</Badge>
              </td>
            </tr>
            <tr>
              <td className="px-3 py-2">2027-05-20</td>
              <td className="px-3 py-2">
                <Badge variant="danger">Disposal</Badge>
              </td>
              <td className="px-3 py-2">500</td>
              <td className="px-3 py-2">€54.20</td>
              <td className="px-3 py-2">Limit Order</td>
              <td className="px-3 py-2">
                <Badge variant="danger">No</Badge>
              </td>
              <td className="px-3 py-2">
                <Badge variant="success">Yes</Badge>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  )
}
