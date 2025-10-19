"use client"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table"
import { Switch } from "@/components/ui/switch"
import { Button } from "../atoms/Button"
import { Icon } from "../atoms/Icon"

type NonInstitutionalClient = {
  key: number
  clientName: string
  clientId: string
  selfServiceOptIn: boolean
  whtService: boolean
}

interface NonInstitutionalClientsTableProps {
  clients: NonInstitutionalClient[]
}

export function NonInstitutionalClientsTable({ clients }: NonInstitutionalClientsTableProps) {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Service Flags for Non-Institutional Clients</CardTitle>
        <CardDescription>Manage service settings for individual investors and smaller entities.</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[250px]">Client</TableHead>
                <TableHead>Opt-In for MikaDiv Reporting (Self Service)</TableHead>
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
                    <div className="flex items-center space-x-2">
                      <Switch id={`self-service-${client.key}`} checked={client.selfServiceOptIn} />
                      <label htmlFor={`self-service-${client.key}`}>
                        {client.selfServiceOptIn ? "Enabled" : "Disabled"}
                      </label>
                    </div>
                    <p className="text-xs text-slate-500 mt-1">This has to be done historically.</p>
                  </TableCell>
                  <TableCell>
                    <div className="flex items-center space-x-2">
                      <Switch id={`wht-service-ni-${client.key}`} checked={client.whtService} />
                      <label htmlFor={`wht-service-ni-${client.key}`}>
                        {client.whtService ? "Active" : "Inactive"}
                      </label>
                    </div>
                  </TableCell>
                  <TableCell className="text-right">
                    <Button variant="ghost" size="icon">
                      <Icon name="settings" size={16} />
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
