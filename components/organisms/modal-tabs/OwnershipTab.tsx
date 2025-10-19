"use client"

import { InfoItem } from "../../molecules/InfoItem"
import { Badge } from "../../atoms/Badge"
import { Icon } from "../../atoms/Icon"

interface OwnershipTabProps {
  selectedReport: any
}

export function OwnershipTab({ selectedReport }: OwnershipTabProps) {
  return (
    <div className="space-y-3">
      <div className="bg-slate-50/50 border border-slate-200/50 rounded-xl p-3">
        <div className="flex items-center gap-2 mb-3">
          <Icon name="user" size={16} className="text-slate-600" />
          <h3 className="text-sm font-bold text-slate-800">Creditor Information</h3>
        </div>
        <div className="space-y-2 text-sm">
          <InfoItem label="Name" value="Max Mustermann" />
          <InfoItem label="Person ID" value="4ED96CE2-0625-48A0-CCCC-86D51D4FBBC5" />
          <InfoItem label="Address" value="Musterstraße 123, 10115 Berlin, Germany" />
          <InfoItem label="Tax ID" value="DE123456789" />
          <InfoItem label="Investment Market ID" value="123456789999" />
          <InfoItem label="Role" value={<Badge variant="primary">Creditor</Badge>} />
          <InfoItem label="Securities Account Relationship" value="Other" />
        </div>
      </div>
      <div className="bg-slate-50/50 border border-slate-200/50 rounded-xl p-3">
        <div className="flex items-center gap-2 mb-3">
          <Icon name="shield" size={16} className="text-slate-600" />
          <h3 className="text-sm font-bold text-slate-800">Trust/Usufruct Information</h3>
        </div>
        <div className="space-y-2 text-sm">
          <InfoItem label="Trust Name" value="Mustermann Family Trust" />
          <InfoItem label="Trustee" value="Trust Services GmbH" />
          <InfoItem label="Relationship" value={<Badge variant="info">Trustee</Badge>} />
          <InfoItem label="Usufructuary" value="Maria Mustermann" />
        </div>
      </div>
    </div>
  )
}
