import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadChildren: () =>
        import('./../components/services-payment/services-payment.module').then((m) => m.ServicesPaymentModule),
  },
];
