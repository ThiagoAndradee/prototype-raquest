"use client"

import { useState, useRef, useEffect } from "react"
import { createPortal } from "react-dom"
import { X, RotateCcw } from "lucide-react"
import { Button } from "../atoms/Button"
import { Input } from "../atoms/Input"
import { Select } from "../atoms/Select"

interface FilterDropdownProps {
  onApplyFilters: (filters: Record<string, unknown>) => void
  userType?: "intermediary" | "foreign" | "reporting"
}

export function FilterDropdown({ onApplyFilters, userType = "intermediary" }: FilterDropdownProps) {
  const [isOpen, setIsOpen] = useState(false)
  const [position, setPosition] = useState({ top: 0, left: 0, width: 0 })
  const [activeFilters, setActiveFilters] = useState<Record<string, string>>({})
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    if (!isOpen || !buttonRef.current) return

    const rect = buttonRef.current.getBoundingClientRect()
    const { innerHeight, innerWidth, scrollY, scrollX } = window

    // Keep the dropdown within viewport bounds
    const dropdownWidth = Math.min(900, innerWidth - 64)
    const dropdownHeight = Math.min(600, innerHeight - 120)

    // Prefer to render just below the filter button
    const top = rect.bottom + scrollY + 12
    let left = rect.right + scrollX - dropdownWidth

    // Clamp horizontally
    if (left < scrollX + 32) left = scrollX + 32
    if (left + dropdownWidth > innerWidth + scrollX - 32) {
      left = innerWidth + scrollX - dropdownWidth - 32
    }

    // Clamp vertically
    const maxTop = scrollY + innerHeight - dropdownHeight - 32
    const finalTop = Math.min(top, maxTop)

    setPosition({ top: finalTop, left, width: dropdownWidth })
  }, [isOpen])

  const handleFilterChange = (key: string, value: string) => {
    if (value) {
      setActiveFilters((prev) => ({ ...prev, [key]: value }))
    } else {
      const newFilters = { ...activeFilters }
      delete newFilters[key]
      setActiveFilters(newFilters)
    }
  }

  const clearFilter = (key: string) => {
    const newFilters = { ...activeFilters }
    delete newFilters[key]
    setActiveFilters(newFilters)
  }

  const clearAllFilters = () => {
    setActiveFilters({})
  }

  const applyFilters = () => {
    onApplyFilters(activeFilters)
    setIsOpen(false)
  }

  // Check if Financial Institution filter should be shown (not for foreign bank)
  const showFinancialInstitution = userType !== "foreign"

  // ----------- Field styles -----------
  const baseFieldClass =
    "text-sm h-12 w-full rounded-xl bg-white " +
    "border border-slate-300 focus:border-slate-400 focus:ring-slate-400 " +
    "text-slate-900 placeholder:text-slate-400"

  const inputFieldClass = `${baseFieldClass} pl-4 pr-4`
  const selectFieldClass = `${baseFieldClass} appearance-none pl-4 pr-12`

  // ----------- Dropdown panel -----------
  const dropdown = isOpen && (
    <div
      className="fixed bg-white rounded-xl shadow-2xl border border-slate-200 p-6 overflow-y-auto backdrop-blur-xl"
      style={{
        top: position.top,
        left: position.left,
        width: position.width,
        maxHeight: 600,
        zIndex: 9999,
      }}
    >
      <div className="mb-6 flex items-center justify-between">
        <h3 className="text-lg font-bold text-slate-800">Advanced Filters</h3>
        <button
          aria-label="Close filter panel"
          onClick={() => setIsOpen(false)}
          className="w-6 h-6 text-xl font-bold flex items-center justify-center text-slate-400 hover:text-slate-600"
        >
          ×
        </button>
      </div>

      {/* Active Filters Display */}
      {Object.keys(activeFilters).length > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {Object.entries(activeFilters).map(([key, value]) => (
            <div
              key={key}
              className="inline-flex items-center gap-1 bg-blue-100 text-blue-800 px-2 py-1 rounded-lg text-xs"
            >
              <span>
                {key}: {value}
              </span>
              <X className="h-3 w-3 cursor-pointer hover:text-red-600" onClick={() => clearFilter(key)} />
            </div>
          ))}
        </div>
      )}

      <div className="grid grid-cols-3 gap-6">
        {/* Reporting Period */}
        <div>
          <label className="block mb-2 text-sm font-semibold text-slate-800">Reporting Period</label>
          <div className="relative">
            <Select
              className={selectFieldClass}
              onChange={(e) => handleFilterChange("Reporting Period", e.target.value)}
            >
              <option value="">All Periods</option>
              <option value="2024-Q1">2024-Q1</option>
              <option value="2024-Q2">2024-Q2</option>
              <option value="2024-Q3">2024-Q3</option>
              <option value="2024-Q4">2024-Q4</option>
            </Select>
          </div>
        </div>

        {/* Serial Number */}
        <div>
          <label className="block mb-2 text-sm font-semibold text-slate-800">Serial Number</label>
          <Input
            placeholder="Search serial number..."
            className={inputFieldClass}
            onChange={(e) => handleFilterChange("Serial Number", e.target.value)}
          />
        </div>

        {/* Report Recipient */}
        <div>
          <label className="block mb-2 text-sm font-semibold text-slate-800">Report Recipient</label>
          <div className="relative">
            <Select
              className={selectFieldClass}
              onChange={(e) => handleFilterChange("Report Recipient", e.target.value)}
            >
              <option value="">All Recipients</option>
              <option value="BZSt">BZSt</option>
              <option value="Citibank Europe plc">Citibank Europe plc</option>
            </Select>
          </div>
        </div>

        {/* Client Name */}
        <div>
          <label className="block mb-2 text-sm font-semibold text-slate-800">Client Name</label>
          <Input
            placeholder="Search client name..."
            className={inputFieldClass}
            onChange={(e) => handleFilterChange("Client Name", e.target.value)}
          />
        </div>

        {/* Client Type */}
        <div>
          <label className="block mb-2 text-sm font-semibold text-slate-800">Client Type</label>
          <div className="relative">
            <Select className={selectFieldClass} onChange={(e) => handleFilterChange("Client Type", e.target.value)}>
              <option value="">All Client Types</option>
              <option value="Natural Person">👤 Natural Person</option>
              <option value="Legal Entity">🏢 Legal Entity</option>
              <option value="Fund">💼 Fund</option>
              <option value="Trust">🏛️ Trust</option>
            </Select>
          </div>
        </div>

        {/* Report Type */}
        <div>
          <label className="block mb-2 text-sm font-semibold text-slate-800">Report Type</label>
          <div className="relative">
            <Select className={selectFieldClass} onChange={(e) => handleFilterChange("Report Type", e.target.value)}>
              <option value="">All Types</option>
              <option value="CRS">CRS</option>
              <option value="FATCA">FATCA</option>
              <option value="DAC6">DAC6</option>
            </Select>
          </div>
        </div>

        {/* Tax Residency */}
        <div>
          <label className="block mb-2 text-sm font-semibold text-slate-800">Tax Residency</label>
          <div className="relative">
            <Select className={selectFieldClass} onChange={(e) => handleFilterChange("Tax Residency", e.target.value)}>
              <option value="">All Countries</option>
              <option value="Germany">🇩🇪 Germany</option>
              <option value="Switzerland">🇨🇭 Switzerland</option>
              <option value="Liechtenstein">🇱🇮 Liechtenstein</option>
              <option value="Austria">🇦🇹 Austria</option>
              <option value="Luxembourg">🇱🇺 Luxembourg</option>
            </Select>
          </div>
        </div>

        {/* Processing State */}
        <div>
          <label className="block mb-2 text-sm font-semibold text-slate-800">Processing State</label>
          <div className="relative">
            <Select
              className={selectFieldClass}
              onChange={(e) => handleFilterChange("Processing State", e.target.value)}
            >
              <option value="">All States</option>
              <option value="Draft">Draft</option>
              <option value="Under Review">Under Review</option>
              <option value="Ready for Approval">Ready for Approval</option>
              <option value="Approved">Approved</option>
              <option value="Rejected">Rejected</option>
              <option value="Processing">Processing</option>
              <option value="Pending">Pending</option>
            </Select>
          </div>
        </div>

        {/* ISIN Code */}
        <div>
          <label className="block mb-2 text-sm font-semibold text-slate-800">ISIN Code</label>
          <Input
            placeholder="Search ISIN..."
            className={inputFieldClass}
            onChange={(e) => handleFilterChange("ISIN Code", e.target.value)}
          />
        </div>

        {/* Payment Date */}
        <div>
          <label className="block mb-2 text-sm font-semibold text-slate-800">Payment Date</label>
          <Input
            type="date"
            className={inputFieldClass}
            onChange={(e) => handleFilterChange("Payment Date", e.target.value)}
          />
        </div>

        {/* Nominal */}
        <div>
          <label className="block mb-2 text-sm font-semibold text-slate-800">Nominal</label>
          <Input
            placeholder="Search nominal amount..."
            className={inputFieldClass}
            onChange={(e) => handleFilterChange("Nominal", e.target.value)}
          />
        </div>

        {/* Depot Type */}
        <div>
          <label className="block mb-2 text-sm font-semibold text-slate-800">Depot Type</label>
          <div className="relative">
            <Select className={selectFieldClass} onChange={(e) => handleFilterChange("Depot Type", e.target.value)}>
              <option value="">All Depot Types</option>
              <option value="A-Depot">A-Depot</option>
              <option value="B-Depot">B-Depot</option>
            </Select>
          </div>
        </div>

        {/* SLA Status */}
        <div>
          <label className="block mb-2 text-sm font-semibold text-slate-800">SLA Status</label>
          <div className="relative">
            <Select className={selectFieldClass} onChange={(e) => handleFilterChange("SLA Status", e.target.value)}>
              <option value="">All SLA Status</option>
              <option value="On Time">🟢 On Time</option>
              <option value="At Risk">🟡 At Risk</option>
              <option value="Overdue">🔴 Overdue</option>
              <option value="Completed">✅ Completed</option>
            </Select>
          </div>
        </div>

        {/* Financial Institution - Only show for intermediary and reporting banks */}
        {showFinancialInstitution && (
          <div>
            <label className="block mb-2 text-sm font-semibold text-slate-800">Financial Institution</label>
            <div className="relative">
              <Select
                className={selectFieldClass}
                onChange={(e) => handleFilterChange("Financial Institution", e.target.value)}
              >
                <option value="">All Institutions</option>
                <option value="Deutsche Bank AG">Deutsche Bank AG</option>
                <option value="Commerzbank AG">Commerzbank AG</option>
                <option value="UBS Switzerland AG">UBS Switzerland AG</option>
                <option value="Credit Suisse AG">Credit Suisse AG</option>
                <option value="Liechtensteinische Landesbank AG">Liechtensteinische Landesbank AG</option>
              </Select>
            </div>
          </div>
        )}
      </div>

      <div className="mt-8 pt-4 border-t border-slate-200 flex justify-between items-center">
        <Button
          variant="secondary"
          size="small"
          className="h-9 px-6 text-sm"
          onClick={clearAllFilters}
          disabled={Object.keys(activeFilters).length === 0}
        >
          <RotateCcw className="h-4 w-4 mr-2" />
          Reset All
        </Button>
        <div className="flex gap-3">
          <Button variant="secondary" size="small" className="h-9 px-6 text-sm" onClick={() => setIsOpen(false)}>
            Cancel
          </Button>
          <Button size="small" className="h-9 px-6 text-sm" onClick={applyFilters}>
            Apply Filters
          </Button>
        </div>
      </div>
    </div>
  )

  return (
    <>
      <button
        ref={buttonRef}
        onClick={() => setIsOpen(!isOpen)}
        className="absolute inset-0 w-full h-full opacity-0"
        aria-label="Open filter panel"
      />
      {typeof document !== "undefined" && dropdown && createPortal(dropdown, document.body)}
    </>
  )
}
