export interface Mensaje {
    codigo: string;
    mensaje: string;
    tipo: string;
}

export interface Meta {
    mensajes: Mensaje[];
    idTransaccion: string;
    resultado: boolean;
    timestamp: string;
}

export interface ResponseData {
    meta: Meta;
    datos: string;
}
