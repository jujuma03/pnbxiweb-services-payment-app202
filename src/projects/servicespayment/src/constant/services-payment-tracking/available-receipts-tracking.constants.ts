export const GTM_AVAILABLE_RECEIPTS_BASE = {
  paso: 'Servicios',
  flujo: 'Pagar',
  tipo_flujo: 'happypath',
};


export const GTM_AVAILABLE_RECEIPTS_VIEW = {
  ...GTM_AVAILABLE_RECEIPTS_BASE,
  event: 'VirtualPage',
  tipo_evento: 'visualizar',
  tipo_elemento: 'pantalla',    
};

export const GTM_AVAILABLE_RECEIPTS_CLICK = {
  ...GTM_AVAILABLE_RECEIPTS_BASE,
  event: 'select_content',
  tipo_evento: 'click',
  tipo_elemento: 'botón',
};