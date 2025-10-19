import { InfoItem } from "../../molecules/InfoItem"
import { Badge } from "../../atoms/Badge"
import { Icon } from "../../atoms/Icon"

interface OverviewTabProps {
  selectedReport: any
}

export function OverviewTab({ selectedReport }: OverviewTabProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-3">
      <div className="bg-slate-50/50 border border-slate-200/50 rounded-xl p-3">
        <div className="flex items-center gap-2 mb-3">
          <Icon name="info" size={16} className="text-slate-600" />
          <h3 className="text-sm font-bold text-slate-800">Basic Information</h3>
        </div>
        <div className="space-y-2 text-sm">
          <InfoItem label="Serial Number" value={selectedReport.serialNumber} />
          <InfoItem label="Financial Institution" value={selectedReport.financialInstitution || "N/A"} />
          <InfoItem label="Receiver" value={selectedReport.receiver} />
          <InfoItem label="Client" value={selectedReport.client} />
          <InfoItem label="Client Type" value={<Badge variant="info">{selectedReport.clientType}</Badge>} />
          <InfoItem label="Report Type" value={<Badge variant="primary">{selectedReport.reportType}</Badge>} />
          <InfoItem label="ISIN" value={selectedReport.isin} />
          <InfoItem label="Nominal" value={selectedReport.nominal} />
          <InfoItem label="Tax Rate" value={selectedReport.taxRate} />
          <InfoItem
            label="Depot Type"
            value={
              <Badge variant={selectedReport.depotType === "A-Depot" ? "success" : "warning"}>
                {selectedReport.depotType}
              </Badge>
            }
          />
        </div>
      </div>
      <div className="bg-slate-50/50 border border-slate-200/50 rounded-xl p-3">
        <div className="flex items-center gap-2 mb-3">
          <Icon name="activity" size={16} className="text-slate-600" />
          <h3 className="text-sm font-bold text-slate-800">Status Information</h3>
        </div>
        <div className="space-y-2 text-sm">
          <InfoItem label="Tax Residency" value={<Badge>{selectedReport.taxResidency}</Badge>} />
          <InfoItem label="State" value={<Badge variant="info">{selectedReport.state}</Badge>} />
          <InfoItem
            label="Processing State"
            value={<Badge variant="warning">{selectedReport.processingState}</Badge>}
          />
          <InfoItem label="Pay Date" value={selectedReport.payDate} />
          <InfoItem label="Tenant" value={<Badge variant="secondary">RAQUEST Reporting Bank</Badge>} />
          <InfoItem
            label="SLA Status"
            value={
              <Badge
                variant={
                  selectedReport.slaStatus === "on-time"
                    ? "success"
                    : selectedReport.slaStatus === "at-risk"
                      ? "warning"
                      : "danger"
                }
              >
                {selectedReport.slaStatus === "overdue" ? "Overdue" : selectedReport.slaStatus}
              </Badge>
            }
          />
          {selectedReport.claimStatus === "overclaiming" && (
            <InfoItem label="Claim Status" value={<Badge variant="danger">Overclaiming Detected</Badge>} />
          )}
        </div>
      </div>
    </div>
  )
}
