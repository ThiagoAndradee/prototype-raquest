"use client"
import { Icon } from "../../atoms/Icon"
import { Badge } from "../../atoms/Badge"

interface WelcomeSectionProps {
  userTenant: string
}

export function WelcomeSection({ userTenant }: WelcomeSectionProps) {
  return (
    <div className="bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200 rounded-xl p-4 md:p-6">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-xl md:text-2xl font-bold text-slate-800 mb-2">Welcome to RAQUEST</h2>
          <p className="text-slate-600 text-sm md:text-base">
            Monitor your financial reporting activities and compliance status
          </p>
          <div className="flex items-center gap-2 mt-3">
            <Badge variant="info">{userTenant}</Badge>
            <Badge variant="success">Active</Badge>
            <Badge variant="default">Last sync: 2 min ago</Badge>
          </div>
        </div>
        <div className="hidden md:block">
          <div className="w-16 h-16 bg-blue-600 rounded-full flex items-center justify-center">
            <Icon name="dashboard" size={32} className="text-white" />
          </div>
        </div>
      </div>
    </div>
  )
}
