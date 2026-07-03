export const PAYMENT_CONFIRM_PAGE_TAG = {
    event: 'virtualPage',
    pageName: 'Pagar:Servicios:PagoExitoso',
    previous_screen: 'Pagar:Servicios:PagoExitoso',
    flujo: 'Pagar',
    paso: 'Servicios',
    subpaso: 'PagoExitoso',
    tipo_flujo: 'happypath',
    tipo_elemento: 'pantalla',
    tipo_evento: 'visualizar'
}

export const PAYMENT_CONFIRM_CONTINUE_TAG = {
    event: 'select_content',
    pageName: 'Pagar:Servicios:Destino',
    previous_screen: 'Pagar:Servicios:Destino',
    flujo: 'Pagar',
    paso: 'Servicios',
    subpaso: 'Destino',
    tipo_flujo: 'happypath',
    tipo_elemento: 'boton',
    tipo_evento: 'click',
    texto_elemento: 'Siguiente',
};

export const PAYMENT_SUCCESSFULLY_PAGE_TAG = {
    event: 'virtualPage',
    pageName: 'Pagar:Servicios:Buscador',
    previous_screen: 'Pagar:Servicios:Buscador',
    flujo: 'Pagar',
    paso: 'Servicios',
    subpaso: 'Buscador',
    tipo_flujo: 'happypath',
    tipo_elemento: 'pantalla',
    tipo_evento: 'visualizar'
};

export const PAYMENT_DOWNLOAD_CONSTANCY_TAG = {
    event: 'select_content',
    pageName: 'Pagar:Servicios:PagoExitoso',
    previous_screen: 'Pagar:Servicios:PagoExitoso',
    flujo: 'Pagar',
    paso: 'Servicios',
    subpaso: 'PagoExitoso',
    tipo_flujo: 'happypath',
    tipo_elemento: 'boton',
    tipo_evento: 'click',
    texto_elemento: 'Descargar constancia'
}

export const PAYMENT_OTHER_PAY_TAG = {
    event: 'select_content',
    pageName: 'Pagar:Servicios:PagoExitoso',
    previous_screen: 'Pagar:Servicios:PagoExitoso',
    flujo: 'Pagar',
    paso: 'Servicios',
    subpaso: 'PagoExitoso',
    tipo_flujo: 'happypath',
    tipo_elemento: 'boton',
    tipo_evento: 'click',
    texto_elemento: 'Realizar otro pago'
};

export const PAYMENT_CONFIRM_DETAIL_TAG = {
    event: 'virtualPage',
    pageName: 'Pagar:Servicios:Fuente',
    previous_screen: 'Pagar:Servicios:Fuente',
    flujo: 'Pagar',
    paso: 'Servicios',
    subpaso: 'Fuente',
    tipo_flujo: 'happypath',
    tipo_elemento: 'pantalla',
    tipo_evento: 'visualizar'
};

export const PAYMENT_SELECT_ACCOUNT_TAG = {
    event: 'select_content',
    pageName: 'Pagar:Servicios:Fuente',
    previous_screen: 'Pagar:Servicios:Fuente',
    flujo: 'Pagar',
    paso: 'Servicios',
    subpaso: 'Fuente',
    tipo_flujo: 'happypath',
    tipo_elemento: 'dropdown',
    tipo_evento: 'click',
    texto_elemento: 'Selecciona un medio de pago'
};

export const PAYMENT_HANDLE_SELECTION_TAG_BASE = {
    event: 'select_content',
    pageName: 'Pagar:Servicios:Fuente',
    previous_screen: 'Pagar:Servicios:Fuente',
    flujo: 'Pagar',
    paso: 'Servicios',
    subpaso: 'Fuente',
    tipo_flujo: 'happypath',
    tipo_elemento: 'dropdown',
    tipo_evento: 'click'
};

export const PAYMENT_CONTINUE_TAG = {
    event: 'select_content',
    pageName: 'Pagar:Servicios:Fuente',
    previous_screen: 'Pagar:Servicios:Fuente',
    flujo: 'Pagar',
    paso: 'Servicios',
    subpaso: 'Fuente',
    tipo_flujo: 'happypath',
    tipo_elemento: 'boton',
    tipo_evento: 'click',
    texto_elemento: 'Siguiente'
};

export const PAYMENT_SERVICES_SOON_EXPIRE_TAG = {
    event: 'virtualPage',
    pageName: 'Pagar:Servicios:TipoServicio',
    previous_screen: 'Pagar:Servicios:TipoServicio',
    flujo: 'Pagar',
    paso: 'Servicios',
    subpaso: 'TipoServicio',
    tipo_flujo: 'happypath',
    tipo_elemento: 'pantalla',
    tipo_evento: 'visualizar'
};

export const PAYMENT_SERVICES_PAGE_TAG = {
    event: 'virtualPage',
    pageName: 'Pagar:Servicios:RecibosDisponibles',
    previous_screen: 'Pagar:Servicios:RecibosDisponibles',
    flujo: 'Pagar',
    paso: 'Servicios',
    subpaso: 'RecibosDisponibles',
    tipo_flujo: 'happypath',
    tipo_elemento: 'pantalla',
    tipo_evento: 'visualizar'
};

export const PAYMENT_SHOW_ALL_RECEIPTS_TAG = {
    event: 'select_content',
    pageName: 'Pagar:Servicios:RecibosDisponibles',
    previous_screen: 'Pagar:Servicios:RecibosDisponibles',
    flujo: 'Pagar',
    paso: 'Servicios',
    subpaso: 'RecibosDisponibles',
    tipo_flujo: 'happypath',
    tipo_elemento: 'boton',
    tipo_evento: 'click',
    texto_elemento: 'Ver más recibos',
};

export const PAYMENT_BTN_CONTINUE = {
    event: 'select_content',
    pageName: 'Pagar:Servicios:RecibosDisponibles',
    previous_screen: 'Pagar:Servicios:RecibosDisponibles',
    flujo: 'Pagar',
    paso: 'Servicios',
    subpaso: 'RecibosDisponibles',
    tipo_flujo: 'happypath',
    tipo_elemento: 'boton',
    tipo_evento: 'click',
    texto_elemento: 'Siguiente'
};

export const PAYMENT_SERVICES_TAG = {
    event: 'select_content',
    pageName: 'Pagar:Servicios:TipoServicio',
    previous_screen: 'Pagar:Servicios:TipoServicio',
    flujo: 'Pagar',
    paso: 'Servicios',
    subpaso: 'TipoServicio',
    tipo_flujo: 'happypath',
    tipo_elemento: 'boton',
    tipo_evento: 'click'
};

export const LOAD_SPECIFIC_SERVICE_TAG = {
    event: '',
    pageName: 'Pagar:Servicios:Destino',
    previous_screen: 'Pagar:Servicios:Destino',
    flujo: 'Pagar',
    paso: 'Servicios',
    subpaso: 'Destino',
    tipo_flujo: 'happypath',
    tipo_elemento: '',
    tipo_evento: ''
};
