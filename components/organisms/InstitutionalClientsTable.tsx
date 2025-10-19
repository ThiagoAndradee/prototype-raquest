"use client"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Switch } from "@/components/ui/switch"
import { Badge } from "@/components/ui/badge"
import { Button } from "../atoms/Button"
import { Icon } from "../atoms/Icon"

type InstitutionalClient = {
  key: number
  clientName: string
  clientId: string
  selfServiceSLA: string
  whtService: boolean
}

interface InstitutionalClientsTableProps {
  clients: InstitutionalClient[]
}

export function InstitutionalClientsTable({ clients }: InstitutionalClientsTableProps) {
  const handleEditSLA = (client: InstitutionalClient) => {
    console.log("Edit SLA for:", client.clientName)
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle>Service Settings for Institutional Clients</CardTitle>
        <CardDescription>
          Manage service level agreements and settings for large financial institutions.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[250px]">Client</TableHead>
                <TableHead>SLA (Self Service WHT Reclaim)</TableHead>
                <TableHead>MikaDiv Reporting (WHT Reclaim Service)</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {clients.map((client) => (
                <TableRow key={client.key}>
                  <TableCell>
                    <div className="font-medium">{client.clientName}</div>
                    <div className="text-sm text-slate-500">{client.clientId}</div>
                  </TableCell>
                  <TableCell>
                    <div className="inline-flex items-center gap-1">
                      <Badge className="bg-slate-100 text-slate-800">{client.selfServiceSLA}</Badge>
                      <button
                        onClick={() => handleEditSLA(client)}
                        className="ml-1 hover:opacity-80 transition-opacity"
                        title="Edit SLA"
                      >
                        <svg
                          width="12"
                          height="12"
                          viewBox="0 0 12 12"
                          fill="none"
                          xmlns="http://www.w3.org/2000/svg"
                        >
                          <path d="M11.8062 2.6934C12.0662 2.43344 12.0662 2.00017 11.8062 1.75354L10.2465 0.193752C9.99983 -0.0662117 9.56656 -0.0662117 9.30659 0.193752L8.0801 1.41358L10.5798 3.91324M0.0012207 9.49913V11.9988H2.50087L9.87318 4.6198L7.37353 2.12015L0.0012207 9.49913Z" fill="#223EA8"/>

                        </svg>
                      </button>
                    </div>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Switch id={`wht-service-i-${client.key}`} checked={client.whtService} />
                      <label htmlFor={`wht-service-i-${client.key}`}>
                        {client.whtService ? "Active" : "Inactive"}
                      </label>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                      <Icon name="settings" size={12} />
                      <span className="sr-only">Edit Client</span>
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
      </CardContent>
    </Card>
  )
}
