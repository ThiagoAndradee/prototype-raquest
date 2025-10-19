export interface ProcessedReportData {
  key: number
  serialNumber: string
  financialInstitution: string
  receiver: string
  client: string
  clientType: string
  boName: string
  reportType: string
  reportingPeriod: string
  taxResidency: string
  state: string
  processingState: string
  validationState: "Valid" | "Warning" | "Error"
  isin: string
  payDate: string
  nominal: string
  taxRate: string
  predecessors: string[]
  slaStatus: "on-time" | "at-risk" | "overdue"
  tenant: string
  depotType: string
  claimStatus: string
}

const CSV_URLS = {
  "RAQUEST Foreign Bank":
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ForeignBank_V2-Td3E6FBUmXeghI9CsQTNtfBWv2iXOP.csv",
  "RAQUEST Reporting Bank":
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/ReportingBank_V2-BNmv8scWLAHt6UvzAUwmgHSnomwgF6.csv",
  "RAQUEST Intermediary Bank":
    "https://hebbkx1anhila5yf.public.blob.vercel-storage.com/IntermediaryBank_V4-yaDKcOTuFe4gubwfZB6LpWNlE1ZRzG.csv",
}

// This function can be used as a fallback if BO Name is not in the CSV.
function generateBOName(clientType: string, index: number): string {
  const naturalPersonNames = [
    "Hans Mueller",
    "Anna Schmidt",
    "Klaus Weber",
    "Maria Fischer",
    "Thomas Wagner",
    "Petra Becker",
    "Michael Schulz",
    "Sabine Hoffmann",
    "Andreas Koch",
    "Monika Richter",
    "Stefan Neumann",
    "Birgit Schwarz",
    "Ralf Zimmermann",
    "Claudia Braun",
    "Joerg Krueger",
  ]

  const legalEntityNames = [
    "Deutsche Investmentgesellschaft mbH",
    "Frankfurter Kapitalverwaltung AG",
    "Berliner Asset Management GmbH",
    "Muenchener Fondsgesellschaft mbH",
    "Hamburger Investment AG",
    "Koelner Vermoegensverwaltung GmbH",
    "Stuttgart Capital Partners AG",
    "Duesseldorfer Finanzgruppe mbH",
    "Hannover Investment Solutions AG",
    "Bremen Asset Holdings GmbH",
    "Nuernberg Capital AG",
    "Dresden Investment Partners mbH",
  ]

  const fundNames = [
    "German Equity Fund",
    "European Growth Fund",
    "Global Dividend Fund",
    "Technology Innovation Fund",
    "Sustainable Investment Fund",
    "Emerging Markets Fund",
    "Fixed Income Plus Fund",
    "Multi Asset Fund",
    "Real Estate Investment Fund",
    "Healthcare Sector Fund",
    "Energy Transition Fund",
    "Digital Economy Fund",
  ]

  const trustNames = [
    "Rheinland Family Trust",
    "Bavaria Heritage Trust",
    "Westphalia Investment Trust",
    "Saxony Capital Trust",
    "Thuringia Asset Trust",
    "Brandenburg Wealth Trust",
    "Mecklenburg Family Trust",
    "Schleswig Investment Trust",
    "Hessen Capital Trust",
    "Baden Estate Trust",
    "Saarland Heritage Trust",
    "Bremen Family Trust",
  ]

  switch (clientType) {
    case "Natural Person":
      return naturalPersonNames[index % naturalPersonNames.length]
    case "Legal Entity":
      return legalEntityNames[index % legalEntityNames.length]
    case "Fund":
      return fundNames[index % fundNames.length]
    case "Trust":
      return trustNames[index % trustNames.length]
    default:
      return `${clientType} Entity ${index + 1}`
  }
}

export async function fetchCSVData(tenant: string): Promise<ProcessedReportData[]> {
  try {
    let resolvedTenant = tenant
    if (tenant.includes("Intermediary")) {
      resolvedTenant = "RAQUEST Intermediary Bank"
    } else if (tenant.includes("Foreign")) {
      resolvedTenant = "RAQUEST Foreign Bank"
    } else if (tenant.includes("Reporting")) {
      resolvedTenant = "RAQUEST Reporting Bank"
    }

    const csvUrl = CSV_URLS[resolvedTenant as keyof typeof CSV_URLS]
    if (!csvUrl) {
      throw new Error(`No CSV URL found for tenant: ${tenant}`)
    }

    const response = await fetch(csvUrl)
    if (!response.ok) {
      throw new Error(`Failed to fetch CSV: ${response.statusText}`)
    }

    const csvText = await response.text()
    const lines = csvText.trim().split("\n")

    // Skip header line and process data
    const dataLines = lines.slice(1)

    return dataLines.map((line, index) => {
      const columns = line.split(";")
      const report: Partial<ProcessedReportData> & { key: number; tenant: string } = {
        key: index + 1,
        tenant: resolvedTenant,
      }

      let period,
        serial,
        receiver,
        client,
        boTypeRaw,
        boName,
        reportType,
        taxResidencyCol,
        state,
        valid,
        isin,
        payDate,
        nominal,
        depot,
        sla,
        institution

      // Common mapping functions
      const mapValidationState = (v: string) => (v === "✓" ? "Valid" : v.includes("⚠") ? "Warning" : "Error")
      const mapSlaStatus = (s: string) => (s === "Late" ? "overdue" : s.includes("Risk") ? "at-risk" : "on-time")
      const mapBoType = (btr: string) => {
        if (!btr) return "Unknown"
        const typeString = btr.includes(" ") ? btr.split(" ").slice(1).join(" ") : btr

        // Handle cases like "LegalEntity" -> "Legal Entity"
        if (typeString === "LegalEntity") return "Legal Entity"
        if (typeString === "NaturalPerson") return "Natural Person"

        return typeString
      }

      // Parse columns based on tenant
      switch (resolvedTenant) {
        case "RAQUEST Foreign Bank":
          // Schema: Period;Serial;Receiver;BO Type;BO Name;ReportType;Residency;State;Valid;ISIN;PayDate;Nominal;Depot;SLA;Institution
          ;[
            period,
            serial,
            receiver,
            boTypeRaw,
            boName,
            reportType,
            taxResidencyCol,
            state,
            valid,
            isin,
            payDate,
            nominal,
            depot,
            sla,
            institution,
          ] = columns
          report.client = boName // Use BO Name as Client Name since it's missing
          break

        case "RAQUEST Intermediary Bank":
          // Schema: Period;Serial;Receiver;Client;BO Type;BO Name;ReportType;Residency;State;ISIN;PayDate;Nominal;Depot;SLA;Institution
          ;[
            period,
            serial,
            receiver,
            client,
            boTypeRaw,
            boName,
            reportType,
            taxResidencyCol,
            state,
            isin,
            payDate,
            nominal,
            depot,
            sla,
            institution,
          ] = columns
          report.client = client
          valid = "✓" // Default validation state as it's not in the CSV
          break

        case "RAQUEST Reporting Bank":
        default:
          // Schema: Period;Serial;Receiver;Client;BO Type;BO Name;ReportType;Country;State;Valid;ISIN;PayDate;Nominal;Depot;SLA;Institution
          ;[
            period,
            serial,
            receiver,
            client,
            boTypeRaw,
            boName,
            reportType,
            taxResidencyCol,
            state,
            valid,
            isin,
            payDate,
            nominal,
            depot,
            sla,
            institution,
          ] = columns
          report.client = client
          break
      }

      // Apply common transformations to the report object
      report.serialNumber = serial || `RPT-2027-${String(index + 1).padStart(6, "0")}`
      report.financialInstitution = institution || ""
      report.receiver = receiver || "BZSt"
      report.clientType = mapBoType(boTypeRaw)
      report.boName = boName || generateBOName(report.clientType, index)
      report.reportType = reportType || "MT103"
      report.reportingPeriod = period || "2027-06"
      report.taxResidency = taxResidencyCol || "DE"

      let current_state = state && state !== "NaN" ? state : "Processing"
      report.state = current_state


      report.validationState = mapValidationState(valid || "") as "Valid" | "Warning" | "Error"
      report.isin = isin && isin !== "NaN" ? isin : `DE000${String(Math.random()).substring(2, 12)}`
      report.payDate = payDate && payDate !== "NaN" ? `2027-${payDate}` : "2027-06-15"
      report.nominal = nominal && nominal !== "NaN" ? nominal : `${(Math.random() * 100000).toFixed(0)}` // Store as number string
      report.taxRate = `${(Math.random() * 30).toFixed(1)}%`
      report.predecessors = []
      report.slaStatus = mapSlaStatus(sla || "") as "on-time" | "at-risk" | "overdue"
      report.depotType = depot === "A" ? "A-Depot" : "B-Depot"
      report.claimStatus = Math.random() > 0.9 ? "overclaiming" : "normal"

      return report as ProcessedReportData
    })
  } catch (error) {
    console.error("Error fetching data:", error)
    return []
  }
}
