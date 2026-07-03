export interface ApiResponse<T> {
    meta: Meta;
    datos: T[];
}
export interface Meta {
    mensajes: Message[];
    idTransaccion: string;
    resultado: boolean;
    timestamp: string;
}

export interface Message {
    codigo: string;
    mensaje: string;
    tipo: string;
}

export interface Service {
    idService: number;
    code: string;
    description: string;
    company: Company;
    field: Campo[];
}

export interface Company {
    code: string;
    document: string;
    numberDocument: string;
    name: string;
}

export interface Campo {
    idField: number;
    idService: number;
    description: string | null;
    alias: string;
    size: number;
    regularExpression: string;
    allowedCharactersMessage: string;
}
