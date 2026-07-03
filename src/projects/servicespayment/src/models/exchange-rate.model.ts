export interface ExchangeRateRequest {
    clientBankIdentifier: string;
    sourceCurrencyId: string;
    currencyAlpha3Code: string;
    channelId: string;
}

export interface ExchangeRateResponse {
    excecutionSvcResponse: {
        code: string;
        message: string;
    };
    exchangeRateResponse: {
        headerResponse: {
            responseType: string;
            busResponseCode: string;
            busResponseMessage: string;
            srvResponseCode: string;
            srvResponseMessage: string;
            messageIdResBus: string;
        };
        bodyResponse: {
            sourceCurrencyId: number;
            destinationCurrencyId: number;
            sellRate: number;
            buyRate: number;
        }[];
    };
}