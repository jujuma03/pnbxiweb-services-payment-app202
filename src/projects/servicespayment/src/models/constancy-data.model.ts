export interface ConstancyData {
    paidTo: string;
    service: string;
    from: From;
    titular: SendTo;
    receiptNumber: string;
    operationCode: string;
    height?: number;
    currencyId: string;
    currencyIdExchange: string;
    amount: number;
    operationDate: string;
    productTypeId: number;
    amountExchange: string;
    exchangeRate: string;
    showExchangeRate?: boolean;
}

export interface SendTo {
    name: string;
    accountNumber: string;
}

export interface From {
    name: string;
    accountNumber: string;
}