"use client"
import { useState, useMemo } from "react"
import { StatsGridManageClients } from "../organisms/StatsGridManageClients"
import { ControlsSectionManageClients } from "../organisms/ControlsSectionManageClients"
import { NonInstitutionalClientsTable } from "../organisms/NonInstitutionalClientsTable"
import { InstitutionalClientsTable } from "../organisms/InstitutionalClientsTable"

// Mock Data
const mockNonInstitutionalClients = [
  { key: 1, clientName: "John Doe", clientId: "C-1001", selfServiceOptIn: true, whtService: false },
  { key: 2, clientName: "Jane Smith", clientId: "C-1002", selfServiceOptIn: false, whtService: true },
  { key: 3, clientName: "Peter Jones", clientId: "C-1003", selfServiceOptIn: true, whtService: true },
  { key: 4, clientName: "Mary Williams", clientId: "C-1004", selfServiceOptIn: false, whtService: false },
]

const mockInstitutionalClients = [
  {
    key: 1,
    clientName: "Foreign Bank AT.",
    clientId: "I-2001",
    selfServiceSLA: "20 days" as const,
    whtService: true,
  },
  { key: 2, clientName: "Foreign Bank CH.", clientId: "I-2002", selfServiceSLA: "15 days" as const, whtService: false },
  { key: 3, clientName: "Foreign Bank UK", clientId: "I-2003", selfServiceSLA: "30 days" as const, whtService: true },
  { key: 4, clientName: "Foreign Bank US", clientId: "I-2004", selfServiceSLA: "20 days" as const, whtService: true },
  { key: 5, clientName: "Foreign Bank FR", clientId: "I-2005", selfServiceSLA: "20 days" as const, whtService: true },
  { key: 6, clientName: "Foreign Bank BE", clientId: "I-2006", selfServiceSLA: "40 days" as const, whtService: true },
  { key: 7, clientName: "Foreign Bank DK", clientId: "I-2006", selfServiceSLA: "40 days" as const, whtService: true },
  { key: 8, clientName: "Foreign Bank LU", clientId: "I-2006", selfServiceSLA: "20 days" as const, whtService: true },
]

const mockStats = {
  total: mockInstitutionalClients.length + mockNonInstitutionalClients.length,
  institutional: mockInstitutionalClients.length,
  nonInstitutional: mockNonInstitutionalClients.length,
  selfServiceOptIn: mockNonInstitutionalClients.filter((c) => c.selfServiceOptIn).length,
}

export function ManageClients({ className = "" }: { className?: string }) {
  const [clientTypeFilter, setClientTypeFilter] = useState("All")
  const [searchQuery, setSearchQuery] = useState("")

  const filteredData = useMemo(() => {
    const lowerCaseQuery = searchQuery.toLowerCase()
    const nonInstitutional = mockNonInstitutionalClients.filter(
      (client) =>
        client.clientName.toLowerCase().includes(lowerCaseQuery) ||
        client.clientId.toLowerCase().includes(lowerCaseQuery),
    )
    const institutional = mockInstitutionalClients.filter(
      (client) =>
        client.clientName.toLowerCase().includes(lowerCaseQuery) ||
        client.clientId.toLowerCase().includes(lowerCaseQuery),
    )
    return { nonInstitutional, institutional }
  }, [searchQuery])

  const showNonInstitutional = clientTypeFilter === "All" || clientTypeFilter === "Non-Institutional"
  const showInstitutional = clientTypeFilter === "All" || clientTypeFilter === "Institutional"

  return (
    <div className={`space-y-6 ${className}`}>
      <StatsGridManageClients stats={mockStats} />
      <ControlsSectionManageClients
        clientTypeFilter={clientTypeFilter}
        onClientTypeChange={setClientTypeFilter}
        onSearch={setSearchQuery}
      />
      <div className="space-y-8">
        {showNonInstitutional && <NonInstitutionalClientsTable clients={filteredData.nonInstitutional} />}
        {showInstitutional && <InstitutionalClientsTable clients={filteredData.institutional} />}
      </div>
    </div>
  )
}
