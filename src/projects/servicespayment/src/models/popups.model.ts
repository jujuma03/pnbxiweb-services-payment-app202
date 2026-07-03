export interface PopupResponse {
    meta: Meta;
    datos: Datos;
}

export interface Meta {
    mensajes: Mensaje[];
    totalRegistros: number;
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
    countBanner: number;
    countPopUp: number;
    idUsuario: string;
    banners: Banner[];
    popups: PopUp[];
}

export interface Banner {
    tipo: string;
    linkimageweb: string;
    linktargetweb: string;
    linkimagenampliaweb: string;
    etiquetabotonweb: string;
    prioridad: string;
    codigocampaign: string;
}

export interface PopUp {
    tipo: string;
    linkimageweb: string;
    linktargetweb: string;
    linkimagenampliaweb: string;
    etiquetabotonweb: string;
    prioridad: string;
    codigocampaign: string;
}
