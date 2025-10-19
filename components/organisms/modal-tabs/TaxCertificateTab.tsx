"use client"

import { InfoItem } from "../../molecules/InfoItem"
import { Badge } from "../../atoms/Badge"
import { Button } from "../../atoms/Button"
import { Icon } from "../../atoms/Icon"

interface TaxCertificateTabProps {
  selectedReport: any
}

export function TaxCertificateTab({ selectedReport }: TaxCertificateTabProps) {
  if (selectedReport.state !== "Approved") {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <div className="w-16 h-16 bg-slate-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Icon name="clock" size={32} className="text-slate-400" />
          </div>
          <h3 className="text-lg font-semibold text-slate-600 mb-2">Tax Certificate Not Available</h3>
          <p className="text-slate-500 max-w-md">
            Tax certificates are only available for reports that have been approved by BZSt. Current status:{" "}
            <Badge variant="warning">{selectedReport.state}</Badge>
          </p>
          <p className="text-sm text-slate-400 mt-3">
            The certificate will be generated automatically once the report is approved.
          </p>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-4">
      {/* Certificate Header */}
      <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
              <Icon name="shield-check" size={20} className="text-white" />
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-800">Tax Certificate</h3>
              <p className="text-xs text-slate-600">Issued by BZSt (Bundeszentralamt für Steuern)</p>
            </div>
          </div>
          <Badge variant="success">Certified</Badge>
        </div>

        <div className="grid grid-cols-2 gap-3 text-sm">
          <InfoItem label="Certificate ID" value={`CERT-${selectedReport.serialNumber}`} />
          <InfoItem label="Issue Date" value="2027-07-15" />
          <InfoItem label="Authority" value="BZSt Germany" />
        </div>
      </div>

      {/* Tax Certificate Document Preview - Only for Approved reports */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="bg-slate-50 px-4 py-3 border-b border-slate-200 flex justify-between items-center">
          <h4 className="font-semibold text-slate-800 text-sm">Steuerbescheinigung Document</h4>
          <div className="flex gap-2">
            <Button
              size="small"
              variant="secondary"
              onClick={() =>
                window.open(
                  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-JYJSHvoOUXJhz1K5Gc5CHM0xuPluka.png",
                  "_blank",
                )
              }
              icon={<Icon name="external-link" size={14} />}
            >
              Open Full Document
            </Button>
            <Button size="small" variant="secondary" icon={<Icon name="download" size={14} />}>
              Download PDF
            </Button>
          </div>
        </div>

        <div className="p-4">
          <div className="border border-slate-200 rounded-lg overflow-hidden">
            <img
              src="/images/design-mode/image.png"
              alt="German Tax Certificate (Steuerbescheinigung)"
              className="w-full max-w-3xl mx-auto cursor-pointer hover:opacity-90 transition-opacity"
              onClick={() =>
                window.open(
                  "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/image-JYJSHvoOUXJhz1K5Gc5CHM0xuPluka.png",
                  "_blank",
                )
              }
            />
          </div>
          <div className="mt-3 text-xs text-slate-500 text-center">
            Click image to view full size • Document ID: StB_DE_1234 • Generated: 01.01.2023
          </div>
        </div>
      </div>

      {/* Certificate Details */}
      <div className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="bg-slate-50 px-4 py-3 border-b border-slate-200">
          <h4 className="font-semibold text-slate-800 text-sm">Certificate Details</h4>
        </div>

        <div className="p-4 space-y-4">
          {/* Tax Information */}
          <div>
            <h5 className="font-medium text-slate-800 mb-2 text-sm">Tax Information</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <InfoItem label="Tax Year" value="2027" />
              <InfoItem label="Tax Rate Applied" value={selectedReport.taxRate} />
              <InfoItem label="Gross Income" value="€15,750.00" />
              <InfoItem label="Tax Withheld" value="€4,725.00" />
              <InfoItem label="Net Income" value="€11,025.00" />
              <InfoItem label="Tax Country" value={selectedReport.taxResidency} />
            </div>
          </div>

          {/* Security Information */}
          <div className="border-t border-slate-100 pt-4">
            <h5 className="font-medium text-slate-800 mb-2 text-sm">Security Information</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <InfoItem label="ISIN" value={selectedReport.isin} />
              <InfoItem label="Security Name" value="Deutsche Telekom AG" />
              <InfoItem label="Nominal Value" value={selectedReport.nominal} />
              <InfoItem label="Payment Date" value={selectedReport.payDate} />
            </div>
          </div>

          {/* Taxpayer Information */}
          <div className="border-t border-slate-100 pt-4">
            <h5 className="font-medium text-slate-800 mb-2 text-sm">Taxpayer Information</h5>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm">
              <InfoItem label="Client" value={selectedReport.client} />
              <InfoItem label="Client Type" value={selectedReport.clientType} />
              <InfoItem label="Tax ID" value="DE123456789" />
              <InfoItem label="Reporting Institution" value={selectedReport.financialInstitution || "N/A"} />
            </div>
          </div>
        </div>
      </div>

      {/* Certificate Footer */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl p-4">
        <div className="flex items-center justify-end">
          <div className="flex gap-2">
            <Button size="small" variant="secondary" icon={<Icon name="download" size={14} />}>
              Download PDF
            </Button>
            <Button size="small" variant="secondary" icon={<Icon name="printer" size={14} />}>
              Print
            </Button>
          </div>
        </div>
      </div>

      {/* Legal Notice */}
      <div className="text-xs text-slate-500 bg-slate-50/50 border border-slate-200/50 rounded-lg p-3">
        <p className="font-medium mb-2">Legal Notice:</p>
        <p>
          This certificate is issued in accordance with German tax law and EU regulations. It serves as official
          documentation for tax withholding on investment income. This certificate is valid for one year from the issue
          date and may be used for tax filing purposes in the respective jurisdiction.
        </p>
      </div>
    </div>
  )
}
