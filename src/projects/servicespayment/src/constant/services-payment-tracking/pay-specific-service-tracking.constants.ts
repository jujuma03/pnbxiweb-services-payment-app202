export const GTM_PAY_SPECIFIC_SERVICE_BASE = {
  previous_screen: 'Pagar:Servicios',
  paso: 'Servicios',
  flujo: 'Pagar',
  tipo_flujo: 'happypath',
};


export const GTM_PAY_SPECIFIC_SERVICE_VIEW = {
  ...GTM_PAY_SPECIFIC_SERVICE_BASE,
  event: 'VirtualPage',
  tipo_evento: 'visualizar',
  tipo_elemento: 'pantalla',    
};

export const GTM_PAY_SPECIFIC_SERVICE_CLICK = {
  ...GTM_PAY_SPECIFIC_SERVICE_BASE,
  event: 'select_content',
  tipo_evento: 'click',
  tipo_elemento: 'botón',
};