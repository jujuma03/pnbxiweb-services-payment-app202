export interface Meta {
    mensajes: Mensaje[];
    totalRegistros: number;
    transaccionid: string;
    timestamp: string;
    numeroPaginaSiguiente: number;
    numeroTotalPaginas: number;
    resultado: boolean;
}

export interface Mensaje {
    codigo: string;
    mensaje: string;
    tipo: string;
}

export interface Datos {
    cuentasEstadoSolesT: number;
    lstProducto: Producto[];
}

export interface Producto {
    codigo: string;
    tipo: Tipo;
    grupo: Grupo;
    descripcion: string;
    moneda: string;
    cuenta: Cuenta;
    cuentaContable: number;
    montoLinea: number;
    saldoDeuda: number;
    bloqueosCuenta: string;
    fechaEmision: string;
    fechaVencimiento: string | null;
    totalSoles: number;
    totalDolares: number;
    productStatus: string;
    currencyId: number;
    productTypeId: number;
    currency?: string;
    availableAmount?: number;
    productSubTypeDescription?: string;
    productNumber?: string;
}

export interface Tipo {
    codigo: string;
    descripcion: string;
}

export interface Grupo {
    codigo: string;
    descripcion: string;
    saldoSoles: number;
    saldoDolares: number;
}

export interface Cuenta {
    numero: string;
    cci: string;
    agencia: string;
}

export interface ProductsResponse {
    meta: Meta;
    datos: Datos;
}

export interface ProductsRequest {
    body: {
        interoperabilidad: {
            grupo: {
                codigo: string;
            };
        };
        capaProducts: {
            productDescription: string;
        };
    };
}

export interface ProductViewModel {
    codigo: string;
    productNumber: string;
    currency: string;
    availableAmount: number;
    productSubTypeDescription: string;
    productStatus: string;
}
