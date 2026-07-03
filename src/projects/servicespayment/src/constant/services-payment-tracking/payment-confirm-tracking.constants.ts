export const GTM_PAYMENT_CONFIRM_BASE = {
  flujo: 'Pagar',
  tipo_flujo: 'happypath',
  subpaso: 'VerificarDatos',
};


export const GTM_PAYMENT_CONFIRM_VIEW = {
  ...GTM_PAYMENT_CONFIRM_BASE,
  event: 'VirtualPage',
  tipo_evento: 'visualizar',
  tipo_elemento: 'pantalla',    
};

export const GTM_PAYMENT_CONFIRM_CLICK = {
  ...GTM_PAYMENT_CONFIRM_BASE,
  event: 'select_content',
  tipo_evento: 'click',
  tipo_elemento: 'botón',
};


export const GTM_TOKEN_DIGITAL_BASE = {
  flujo: 'Pagar',
  tipo_flujo: 'happypath',
  subpaso: 'TokenDigital',
};


export const GTM_TOKEN_DIGITAL_VIEW = {
  ...GTM_TOKEN_DIGITAL_BASE,
  event: 'modal_view',
  tipo_evento: 'visualizar',
  tipo_elemento: 'pantalla',
};

export const GTM_TOKEN_DIGITAL_CLICK = {
  ...GTM_TOKEN_DIGITAL_BASE,
  event: 'select_content',
  tipo_evento: 'click',
  tipo_elemento: 'botón',
};
