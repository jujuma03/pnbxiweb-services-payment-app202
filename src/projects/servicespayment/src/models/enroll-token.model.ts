export interface EnrollResponse {
    meta: Meta;
    datos: Datos;
}

export interface Meta {
    mensajes: Mensaje[];
    idTransaccion: string;
    resultado: boolean;
    timestamp: string;
}

export interface Mensaje {
    codigo: string;
    mensaje: string;
    tipo: string;
}

export interface Datos {
    validAuthenticator: boolean;
    validAppMetadata: boolean;
    deviceInfo: any;
    affiliationInfo: AffiliationInfo;
}

export interface AffiliationInfo {
    temporaryBlock: boolean;
    oneDayBlock: boolean;
    ciamBlock: boolean;
    numberOfAttempts: number;
    dailyNumberOfAttempts: number;
}
