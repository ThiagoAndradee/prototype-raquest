"use client"

import { Button } from "../../atoms/Button"
import { Icon } from "../../atoms/Icon"

interface XmlViewTabProps {
  selectedReport: any
}

export function XmlViewTab({ selectedReport }: XmlViewTabProps) {
  return (
    <div className="bg-slate-50/50 border border-slate-200/50 rounded-xl overflow-hidden">
      <div className="px-4 py-3 border-b border-slate-200/50 bg-white/50 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <Icon name="code" size={16} className="text-slate-600" />
          <h3 className="text-sm font-semibold text-slate-800 m-0">XML Content</h3>
        </div>
        <Button size="small" variant="secondary" icon={<Icon name="copy" size={14} />}>
          Copy
        </Button>
      </div>
      <pre className="p-4 bg-slate-900 text-slate-100 text-xs overflow-x-auto h-96 overflow-y-auto font-mono leading-relaxed">
        {`<?xml version="1.0" encoding="utf-8"?>
<ThirdPartyDisclosure 
					xsi:schemaLocation="http://tempuri.org/ThirdPartyDisclosure.xsd ThirdPartyDisclosure.xsd" 
				xmlns="http://tempuri.org/ThirdPartyDisclosure.xsd"
                   xmlns:tpd="http://tempuri.org/ThirdPartyDisclosure.xsd"
                   xmlns:xsi="http://www.w3.org/2001/XMLSchema-instance">
<GermanMarketExtendedDisclosureForIncome RequestId="123-4576-12234235"		
										 ReportingReferenceDate="2025-04-23"
										 RequestType="TaxReportAndCertificate">
	<Income>
		<IncomeIdentifier>77443322</IncomeIdentifier>
		<ClientSecuritiesAccountNumber>57115712</ClientSecuritiesAccountNumber>
		<ISIN>${selectedReport.isin}</ISIN>
		<FinancialProductName>Volkswagen (VW) St.Aktie</FinancialProductName>
		<PaymentDate>${selectedReport.payDate}</PaymentDate>
		<TaxInformation>
			<PaymentCurrency>EUR</PaymentCurrency>
			<PaymentAmount>8700.00</PaymentAmount>
			<WithheldCapitalYieldTaxAndSurchargesRate>26.375</WithheldCapitalYieldTaxAndSurchargesRate>
			<WithheldCapitalYieldTaxAndSurcharges>2294.625</WithheldCapitalYieldTaxAndSurcharges>
			<WithheldCapitalYieldTaxRate>25.0</WithheldCapitalYieldTaxRate>
			<WithheldCapitalYieldTax>2175.0</WithheldCapitalYieldTax>
			<WithheldCapitalYieldSurchargesRate>1.375</WithheldCapitalYieldSurchargesRate>
			<WithheldCapitalYieldSurcharges>119.625</WithheldCapitalYieldSurcharges>
		</TaxInformation>
		<HoldingsAndSettlementOnPaymentDay>
			<tpd:UnitOfNominal>Pieces</tpd:UnitOfNominal>
			<Nominal>${selectedReport.nominal}</Nominal>
			<NominalBorrowedCumCum>0</NominalBorrowedCumCum>
			<NominalBorrowedCumEx>0</NominalBorrowedCumEx>
			<NominalBorrowedExCum>0</NominalBorrowedExCum>
			<NominalBorrowedExEx>0</NominalBorrowedExEx>
			<NominalRepurchasedCumCum>0</NominalRepurchasedCumCum>
			<NominalRepurchasedCumEx>0</NominalRepurchasedCumEx>
			<NominalRepurchasedExCum>0</NominalRepurchasedExCum>
			<NominalRepurchasedExEx>0</NominalRepurchasedExEx>
			<NominalOtherCumCum>1000.0</NominalOtherCumCum>
			<NominalOtherCumEx>0</NominalOtherCumEx>
			<NominalOtherExCum>0</NominalOtherExCum>
			<NominalOtherExEx>0</NominalOtherExEx>
		</HoldingsAndSettlementOnPaymentDay>
	</Income>
	<OwnersAndRepresentative>
		<Creditor xsi:type="tpd:NaturalExtendedPersonType">
			<PersonId>4ED96CE2-0625-48A0-CCCC-86D51D4FBBC5</PersonId>
			<Title></Title>
			<NamePrefix></NamePrefix>
			<FirstName>Hermine</FirstName>
			<LastName>Mustermann</LastName>
			<NameSuffix></NameSuffix>
			<BirthName>Musterfrau</BirthName>
			<BirthCity>Zürich</BirthCity>
			<BirthCountry>CH</BirthCountry>
			<BirthDate>2001-12-13</BirthDate>
			<RegistrationAddress>
				<StreetOrPostalCode>Regierungsstrasse</StreetOrPostalCode>
				<HouseNumber>12</HouseNumber>
				<HouseNumberAddition></HouseNumberAddition>
				<AddressAddition></AddressAddition>
				<ZipCode>8000</ZipCode>
				<City>Zürich</City>
				<Country>CH</Country>
			</RegistrationAddress>
			<TaxIdentification>
				<InvestmentMarketTin>123456789999</InvestmentMarketTin>
				<InvestmentMarketTaxNumber></InvestmentMarketTaxNumber>
				<ForeignTin>052.0257.1234</ForeignTin>
				<CountryOfForeignTin>CH</CountryOfForeignTin>
				<ShareholderId></ShareholderId>
			</TaxIdentification>
		</Creditor>
		<ReceiverCertificate>Creditor</ReceiverCertificate>
		<SecuritiesAccountRelationship>Other</SecuritiesAccountRelationship>
	</OwnersAndRepresentative>
	<CustodyChain>
		<CustodyEntry>
			<NumberInChain>1</NumberInChain>
			<CompanyName>${selectedReport.financialInstitution || "N/A"}</CompanyName>
			<LegalEntityIdentifier>529900OE1FOAM50XLP72</LegalEntityIdentifier>
			<BankIdentifierCode>LILALI2XXXX</BankIdentifierCode>
			<AccountNumber>DBFFM4711</AccountNumber>
			<NominalInAccount>35000.0</NominalInAccount>
			<StreetOrPostalCode>Städtle</StreetOrPostalCode>
			<HouseNumber>44</HouseNumber>
			<HouseNumberAddition></HouseNumberAddition>
			<AddressAddition></AddressAddition>
			<ZipCode>9490</ZipCode>
			<City>Vaduz</City>
			<Country>LI</Country>
		</CustodyEntry>
	</CustodyChain>
	<AcquisitionsAndDisposals>
		<NominalOld>300.00</NominalOld>
		<Acquisition>
			<Nominal>500.00</Nominal>
			<TradeDate>2021-12-01</TradeDate>
			<KindOfTrade>Other</KindOfTrade>
			<ContractualSettlementDate>2021-12-05</ContractualSettlementDate>
			<ActualTransactionDate>2021-12-05</ActualTransactionDate>
			<ContractualWithDividendEntitlement>true</ContractualWithDividendEntitlement>
			<DeliveredWithDividendEntitlement>true</DeliveredWithDividendEntitlement>
		</Acquisition>
		<Disposal>
			<Nominal>300.00</Nominal>
			<TradeDate>2022-01-01</TradeDate>
			<KindOfTrade>Other</KindOfTrade>
			<ContractualSettlementDate>2022-01-05</ContractualSettlementDate>
			<ActualTransactionDate>2022-01-05</ActualTransactionDate>
			<ContractualWithDividendEntitlement>true</ContractualWithDividendEntitlement>
			<DeliveredWithDividendEntitlement>true</DeliveredWithDividendEntitlement>
		</Disposal>
		<Acquisition>
			<Nominal>500.00</Nominal>
			<TradeDate>2023-01-02</TradeDate>
			<KindOfTrade>Other</KindOfTrade>
			<ContractualSettlementDate>2023-01-06</ContractualSettlementDate>
			<ActualTransactionDate>2023-01-06</ActualTransactionDate>
			<ContractualWithDividendEntitlement>true</ContractualWithDividendEntitlement>
			<DeliveredWithDividendEntitlement>true</DeliveredWithDividendEntitlement>
		</Acquisition>
	</AcquisitionsAndDisposals>
</GermanMarketExtendedDisclosureForIncome>
</ThirdPartyDisclosure>`}
      </pre>
    </div>
  )
}
