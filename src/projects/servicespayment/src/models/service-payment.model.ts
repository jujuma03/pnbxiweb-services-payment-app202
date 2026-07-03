export interface ServicePaymentRequest {
    agreementCode: string;
    amount: number;
    chargeAccount: string;
    companyCode: string;
    frequentOperationName: string;
    isFrequentOperation: boolean;
    operationType: string
    paymentMethod: string;
    receiptNumber: string;
    supplyNumber: string;
    personName: string;
    idFrequentOperation: number;
}

export interface ServicePaymentResponse {
    receipt: string;
    paymentNumber: string;
    paymentDate: string;
    currency: string;
    payments: PaymentDetail[];
    isOFSavedSuccessfully: boolean;
    chargeAmount: string;
    changeType: number;
    changeTypeFormat: string;
}

export interface PaymentDetail {
    operationType: string;
    accountCharge: string;
    amount: number;
}

export interface AdditionalData {
    accountNumber: string;
    accountDescription: string;
    clientName: string;
    companyCode: string;
    productTypeId: number;
    companyName: string;
    serviceCode: string;
    receiptNumber: string;
    supplyNumber: string;
    frequentOperationName: string;
    exchangeRate: number;
    amountExchange: number;
    showExchangeRate: boolean;
    serviceName: string;
    paymentNoData: boolean;
    amountNoData: number;
    clientNameNoData: string;
    documentNumberNoData: string;
}
