export interface Mensaje {
    codigo: string;
    mensaje: string;
    tipo: string;
}

export interface Debts {
    queryId: number;
    expirationDate: string;
    expirationDateFormat: string;
    isExpiredDate: boolean;
    company: Company;
    additionalData: AdditionalDatum[];
    document: Document;
    client: Client;
    agreement: Agreement;
    originalBalanceAmount: number;
    originalDiscountAmount: number;
    originalPenaltyAmount: number;
    originalOverdueAmount: number;
    originalInterestAmount: number;
    originalAdjustmentAmount: number;
    originalTotalAmount: number;
    destinationBalanceAmount: number;
    destinationDiscountAmount: number;
    destinationPenaltyAmount: number;
    destinationOverdueAmount: number;
    destinationInterestAmount: number;
    destinationAdjustmentAmount: number;
    destinationTotalAmount: number;
    DestinationTotalAmountFormat: string;
    commissionClient: number;
    invoiceDate: string;
    currency: string;
    serviceName: string;
}

export interface Company {
    code: string;
    document: string;
    name: string;
}

export interface AdditionalDatum {
    name: string;
    value: string;
}

export interface Document {
    number: string;
}

export interface Client {
    id: string;
}

export interface Agreement {
    code: string;
    name: string;
}

export interface ConfirmData {
    serviceCompanyName: string;
    selectedId?: number;
    clientName: string;
    companyCode: string;
    amount: number;
    receiptNumber: string;
    expirationDateFormat?: string;
    currency?: string;
    accountNumber?: string;
    accountDescription?: string;
    supplyNumber?: string;
    serviceCode?: string;
    exchangeRate?: number;
    showExchangeRate?: boolean;
    serviceName?: string;
    productTypeId?: number;
    description?: string;
    isFrequentOperation?: boolean;
    frequentOperationName?: string;
    clientNameNoData?: string;
    documentNumberNoData?: string;
    paymentNoData?: boolean;
    amountNoData?: number;
    selectedAccount?: any;
    idFrequentOperation?: string;
}