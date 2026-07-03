export const GTM_PAY_MADE_BASE = {
  paso: 'Servicios',
  subpaso: 'PagoExitoso',
  flujo: 'Pagar',
  tipo_flujo: 'happypath',
};


export const GTM_PAY_MADE_VIEW = {
  ...GTM_PAY_MADE_BASE,
  event: 'VirtualPage',
  tipo_evento: 'visualizar',
  tipo_elemento: 'pantalla',    
};

export const GTM_PAY_MADE_CLICK = {
  ...GTM_PAY_MADE_BASE,
  event: 'select_content',
  tipo_evento: 'click',
  tipo_elemento: 'botón',
};