export const GTM_SERVICES_PAYMENT_BASE = {
  pageName: 'Pagar:Servicios:',
  previous_screen: 'Home::Pagar',
  paso: 'Servicios',
  flujo: 'Pagar',
  tipo_flujo: 'happypath',
};


export const GTM_SERVICES_PAYMENT_VIEW = {
  ...GTM_SERVICES_PAYMENT_BASE,
  event: 'VirtualPage',
  subpaso: '',
  tipo_evento: 'visualizar',
  tipo_elemento: 'pantalla',
};

export const GTM_SERVICES_PAYMENT_CLICK = {
  ...GTM_SERVICES_PAYMENT_BASE,
  event: 'select_content',
  tipo_evento: 'click',
  tipo_elemento: 'botón',
};