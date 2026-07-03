export interface HeaderResponse {
    statusCode: string;
    statusMessage: string;
    transactionId: string;
    timestamp: string;
}

export interface BodyResponse {
    serviceCode: string;
    description: string;
    iconName: string;
}

export interface ServicesResponse {
    headerResponse: HeaderResponse;
    bodyResponse: BodyResponse[];
}
