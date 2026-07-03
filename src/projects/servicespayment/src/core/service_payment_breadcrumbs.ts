import { Breadcrumb } from "./models/breadcrumb.model";

//HOME HAPPY PATH
export const breadcrumbHome: Breadcrumb[] = [
    { label: 'Inicio', url: '/home' },
    { label: 'Pago de servicios' }
];

export const breadcrumbPaySpecific: Breadcrumb[] = [
    { label: 'Inicio', url: '/home' },
    { label: 'Pago de servicios', url: '/home/service-payment' },
    { label: 'Pagar servicio', url: '/home/service-payment/pay-specific-service' }
];

export const breadcrumbConfirm: Breadcrumb[] = [
    { label: 'Inicio', url: '/home' },
    { label: 'Pago de servicios', url: '/home/service-payment' },
    { label: 'Pagar servicio', url: '/home/service-payment/payment-details-to-confirm' },
    { label: 'Confirmar' },
];

// HOME ACCOUNT DETAILS
export const breadcrumbHomeAccount: Breadcrumb[] = [
    { label: 'Inicio', url: '/home' },
    { label: 'Tus productos', url: '/home/products/myproducts' },
    { label: 'Cuentas', url: '/home/products/accounts' },
    { label: 'Pago de servicios' }
];

export const breadcrumbPaySpecificAccount: Breadcrumb[] = [
    { label: 'Inicio', url: '/home' },
    { label: 'Tus productos', url: '/home/products/myproducts' },
    { label: 'Cuentas', url: '/home/products/accounts' },
    { label: 'Pago de servicios', url: '/home/service-payment' },
    { label: 'Pagar servicio' }
];

export const breadcrumbConfirmAccount: Breadcrumb[] = [
    { label: 'Inicio', url: '/home' },
    { label: 'Tus productos', url: '/home/products/myproducts' },
    { label: '...' },
    { label: 'Pagar servicio', url: '/home/service-payment/payment-details-to-confirm' },
    { label: 'Confirmar' }
]

// HOME CARD DETAILS

export const breadcrumbHomeCreditCard: Breadcrumb[] = [
    { label: 'Inicio', url: '/home' },
    { label: 'Tus productos', url: '/home/products/myproducts' },
    { label: 'Tarjeta de Crédito', url: '/home/products/credit-card' },
    { label: 'Pago de servicios' }
];

export const breadcrumbPaySpecificCreditCard: Breadcrumb[] = [
    { label: 'Inicio', url: '/' },
    { label: 'Tus productos', url: '/home/products/myproducts' },
    { label: 'Tarjeta de Crédito', url: '/home/products/credit-card' },
    { label: 'Pago de servicios', url: '/home/service-payment' },
    { label: 'Pagar servicio' }
];

export const breadcrumbConfirmCreditCard: Breadcrumb[] = [
    { label: 'Inicio', url: '/' },
    { label: 'Tus productos', url: '/home/products/myproducts' },
    { label: '...' },
    { label: 'Pagar servicio', url: '/home/service-payment/payment-details-to-confirm' },
    { label: 'Confirmar' }
];

// HOME FREQUENT OPERATION

export const breadCrumbOFHome: Breadcrumb[] = [
    { label: 'Inicio', url: '/home' },
    { label: 'Operaciones frecuentes', url: '/home/frecuent-operation' },
    { label: 'Pagar servicio' }
];

export const breadCrumbOFConfirm: Breadcrumb[] = [
    { label: 'Inicio', url: '/home' },
    { label: 'Operaciones frecuentes', url: '/home/frecuent-operation' },
    { label: 'Pagar servicio', url: '/home/service-payment/payment-details-to-confirm' },
    { label: 'Confirmar' }
];

// DETAIL FREQUENT OPERATION DETAIL

export const breadCrumbOFDetail: Breadcrumb[] = [
    { label: 'Inicio', url: '/home' },
    { label: 'Operaciones frecuentes', url: '/home/frecuent-operation' },
    { label: 'Detalle de operación', url: '/home/frecuent-operation/frequent-operations-details' },
    { label: 'Pagar servicio' }
];

export const breadCrumbOFDetailConfirm: Breadcrumb[] = [
    { label: 'Inicio', url: '/home' },
    { label: 'Operaciones frecuentes', url: '/home/frecuent-operation' },
    { label: 'Detalle de operación', url: '/home/frecuent-operation/frequent-operations-details' },
    { label: 'Pagar servicio', url: '/home/service-payment/payment-details-to-confirm' },
    { label: 'Confirmar' }
];
