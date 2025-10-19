"use client"

import { Icon } from "../../atoms/Icon"

interface ValidationTabProps {
  selectedReport: any
  getValidationIssues: (report: any) => { issues: any[]; missing: any[] }
}

export function ValidationTab({ selectedReport, getValidationIssues }: ValidationTabProps) {
  const validation = getValidationIssues(selectedReport)

  return (
    <div className="space-y-4">
      {/* Validation Summary */}
      <div className="bg-gradient-to-r from-slate-50 to-slate-100 border border-slate-200 rounded-xl p-4">
        <div className="flex items-center gap-3 mb-3">
          <Icon name="alert-triangle" size={20} className="text-amber-600" />
          <div>
            <h3 className="text-lg font-bold text-slate-800">Validation Summary</h3>
            <p className="text-sm text-slate-600">Report completeness and validation status</p>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4 text-center">
          <div className="bg-white rounded-lg p-3 border border-red-200">
            <div className="text-2xl font-bold text-red-600">{validation.issues.length}</div>
            <div className="text-xs text-red-600 font-medium">Critical Issues</div>
          </div>
          <div className="bg-white rounded-lg p-3 border border-slate-200">
            <div className="text-2xl font-bold text-slate-600">{validation.missing.length}</div>
            <div className="text-xs text-slate-600 font-medium">Missing Fields</div>
          </div>
        </div>
      </div>

      {/* Critical Issues */}
      {validation.issues.length > 0 && (
        <div className="bg-red-50 border border-red-200 rounded-xl overflow-hidden">
          <div className="bg-red-100 px-4 py-3 border-b border-red-200">
            <div className="flex items-center gap-2">
              <Icon name="x-circle" size={16} className="text-red-600" />
              <h4 className="font-semibold text-red-800 text-sm">Critical Issues</h4>
            </div>
          </div>
          <div className="p-4 space-y-3">
            {validation.issues.map((issue, index) => (
              <div key={index} className="bg-white border border-red-200 rounded-lg p-3">
                <div className="flex items-start gap-3">
                  <Icon name="alert-circle" size={16} className="text-red-500 mt-0.5 flex-shrink-0" />
                  <div className="flex-1">
                    <div className="font-medium text-red-800 text-sm">{issue.field}</div>
                    <div className="text-red-700 text-sm mb-1">{issue.message}</div>
                    <div className="text-red-600 text-xs">{issue.description}</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Missing Required Fields */}
      <div className="bg-slate-50 border border-slate-200 rounded-xl overflow-hidden">
        <div className="bg-slate-100 px-4 py-3 border-b border-slate-200">
          <div className="flex items-center gap-2">
            <Icon name="info" size={16} className="text-slate-600" />
            <h4 className="font-semibold text-slate-800 text-sm">Missing Required Fields</h4>
          </div>
        </div>
        <div className="p-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
            {validation.missing.map((field, index) => (
              <div key={index} className="bg-white border border-slate-200 rounded-lg p-3">
                <div className="flex items-center gap-3">
                  <div className="w-2 h-2 bg-slate-400 rounded-full flex-shrink-0"></div>
                  <div className="flex-1">
                    <div className="font-medium text-slate-800 text-sm">{field.label}</div>
                    <div className="text-slate-500 text-xs">Required for report submission</div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Validation Actions */}
      <div className="bg-blue-50 border border-blue-200 rounded-xl p-4">
        <div className="flex items-center gap-3 mb-3">
          <Icon name="lightbulb" size={16} className="text-blue-600" />
          <h4 className="font-semibold text-blue-800 text-sm">Recommended Actions</h4>
        </div>
        <div className="space-y-2 text-sm text-blue-700">
          <div className="flex items-start gap-2">
            <span className="text-blue-500">•</span>
            <span>Complete all missing required fields before submission</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-blue-500">•</span>
            <span>Resolve critical validation issues to ensure compliance</span>
          </div>
          <div className="flex items-start gap-2">
            <span className="text-blue-500">•</span>
            <span>Contact support if you need assistance with any validation issues</span>
          </div>
        </div>
      </div>
    </div>
  )
}
