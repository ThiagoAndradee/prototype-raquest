"use client"

import { Icon } from "../../atoms/Icon"

interface TransmissionLogsTabProps {
  selectedReport: any
}

export function TransmissionLogsTab({ selectedReport }: TransmissionLogsTabProps) {
  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <Icon name="upload" size={16} className="text-slate-600" />
        <h3 className="text-sm font-bold text-slate-800">Transmission Logs</h3>
      </div>
      <div className="bg-slate-50/50 border border-slate-200/50 rounded-xl p-3">
        <div className="font-mono text-xs space-y-1">
          <div className="text-green-600">[2027-06-30 14:30:00] INFO: Starting transmission process</div>
          <div className="text-blue-600">[2027-06-30 14:30:15] DEBUG: Connecting to endpoint https://api.bzst.de</div>
          <div className="text-blue-600">[2027-06-30 14:30:30] DEBUG: Authentication successful</div>
          <div className="text-blue-600">[2027-06-30 14:30:45] DEBUG: Uploading report data (2.3MB)</div>
          <div className="text-green-600">[2027-06-30 14:31:20] INFO: Upload completed successfully</div>
          <div className="text-green-600">[2027-06-30 14:31:25] INFO: Received confirmation ID: TXN-2027-DE-001234</div>
          <div className="text-green-600">[2027-06-30 14:31:30] INFO: Transmission completed</div>
        </div>
      </div>
    </div>
  )
}
