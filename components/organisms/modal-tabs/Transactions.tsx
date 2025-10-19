"use client"

interface TransactionsProps {
  selectedReport: any
}

export function Transactions({ selectedReport }: TransactionsProps) {
  const transactionData = [
    {
      id: 1,
      date: "2024-01-15",
      contractualSettlementDate: "2024-01-18",
      actualTransactionDate: "2024-01-17",
      time: "09:30:15",
      kindOfTrade: "Other",
      quantity: "1,000",
      price: "€150.25",
      amount: "€150,250.00",
      contractualEntitlement: "Yes",
      deliveredEntitlement: "No",
    },
    {
      id: 2,
      date: "2024-01-16",
      contractualSettlementDate: "2024-01-19",
      actualTransactionDate: "2024-01-18",
      time: "14:22:30",
      kindOfTrade: "Other",
      quantity: "500",
      price: "€148.75",
      amount: "€74,375.00",
      contractualEntitlement: "No",
      deliveredEntitlement: "Yes",
    },
    {
      id: 3,
      date: "2024-01-17",
      contractualSettlementDate: "2024-01-20",
      actualTransactionDate: "2024-01-19",
      time: "11:45:22",
      kindOfTrade: "Other",
      quantity: "750",
      price: "€152.10",
      amount: "€114,075.00",
      contractualEntitlement: "Yes",
      deliveredEntitlement: "Yes",
    },
  ]

  return (
    <div className="space-y-6">
      <div className="bg-white rounded-lg border border-slate-200">
        <div className="px-6 py-4 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">Transaction Details</h3>
          <p className="text-sm text-slate-600 mt-1">Complete transaction history and entitlement information</p>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead className="bg-slate-50">
              <tr>
                <th className="px-4 py-3 text-left font-medium text-slate-500 uppercase tracking-wider min-w-[140px] text-xs">
                  Trade Date
                </th>
                <th className="px-4 py-3 text-left font-medium text-slate-500 uppercase tracking-wider min-w-[190px] text-xs">
                  Contractual Settlement Date
                </th>
                <th className="px-4 py-3 text-left font-medium text-slate-500 uppercase tracking-wider min-w-[180px] text-xs">
                  Actual Transaction Date
                </th>
                <th className="px-4 py-3 text-left font-medium text-slate-500 uppercase tracking-wider min-w-[120px] text-xs">
                  Time
                </th>
                <th className="px-4 py-3 text-left font-medium text-slate-500 uppercase tracking-wider min-w-[130px] text-xs">
                  Kind of Trade
                </th>
                <th className="px-4 py-3 text-left font-medium text-slate-500 uppercase tracking-wider min-w-[100px] text-xs">
                  Quantity
                </th>
                <th className="px-4 py-3 text-left font-medium text-slate-500 uppercase tracking-wider min-w-[90px] text-xs">
                  Price
                </th>
                <th className="px-4 py-3 text-left font-medium text-slate-500 uppercase tracking-wider min-w-[110px] text-xs">
                  Amount
                </th>
                <th className="px-4 py-3 text-left font-medium text-slate-500 uppercase tracking-wider min-w-[180px] text-xs">
                  Contractual Entitlement
                </th>
                <th className="px-4 py-3 text-left font-medium text-slate-500 uppercase tracking-wider min-w-[170px] text-xs">
                  Delivered Entitlement
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-slate-200">
              {transactionData.map((transaction) => (
                <tr key={transaction.id} className="hover:bg-slate-50">
                  <td className="px-4 py-4 text-slate-900">{transaction.date}</td>
                  <td className="px-4 py-4 text-slate-900">{transaction.contractualSettlementDate}</td>
                  <td className="px-4 py-4 text-slate-900">{transaction.actualTransactionDate}</td>
                  <td className="px-4 py-4 text-slate-600">{transaction.time}</td>
                  <td className="px-4 py-4">
                    <span className="inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium bg-slate-100 text-slate-800">
                      {transaction.kindOfTrade}
                    </span>
                  </td>
                  <td className="px-4 py-4 text-slate-900">{transaction.quantity}</td>
                  <td className="px-4 py-4 text-slate-900">{transaction.price}</td>
                  <td className="px-4 py-4 font-medium text-slate-900">{transaction.amount}</td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        transaction.contractualEntitlement === "Yes"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {transaction.contractualEntitlement}
                    </span>
                  </td>
                  <td className="px-4 py-4">
                    <span
                      className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                        transaction.deliveredEntitlement === "Yes"
                          ? "bg-green-100 text-green-800"
                          : "bg-red-100 text-red-800"
                      }`}
                    >
                      {transaction.deliveredEntitlement}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Summary Section */}
      <div className="bg-white rounded-lg border border-slate-200">
        <div className="px-6 py-4 border-b border-slate-200">
          <h3 className="text-lg font-semibold text-slate-900">Transaction Summary</h3>
        </div>
        <div className="px-6 py-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="text-center">
              <div className="text-2xl font-bold text-slate-900">{transactionData.length}</div>
              <div className="text-xs text-slate-600">Total Transactions</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">
                {transactionData.filter((t) => t.contractualEntitlement === "Yes").length}
              </div>
              <div className="text-xs text-slate-600">Contractual Entitlements</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">
                {transactionData.filter((t) => t.deliveredEntitlement === "Yes").length}
              </div>
              <div className="text-xs text-slate-600">Delivered Entitlements</div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}
