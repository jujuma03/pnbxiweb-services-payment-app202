import { Routes } from '@angular/router';
import { ServicesSoonExpireComponent } from './services-soon-expire.component';
import { PaySpecificServiceComponent } from '../pay-specific-service/pay-specific-service.component';
import { AvailableReceiptsComponent } from '../available-receipts/available-receipts.component';
import { PaymentDetailsToConfirmComponent } from '../payment-details-to-confirm/payment-details-to-confirm.component';
import { PaymentConfirmComponent } from '../payment-confirm/payment-confirm.component';
import { PaymentMadeComponent } from '../payment-made/payment-made.component';

export const servicesPaymentRoutes: Routes = [
    {
        path: '',
        component: ServicesSoonExpireComponent
    },
    {
        path: 'pay-specific-service',
        component: PaySpecificServiceComponent
    },
    {
        path: 'available-receipts',
        component: AvailableReceiptsComponent
    },
    {
        path: 'payment-details-to-confirm',
        component: PaymentDetailsToConfirmComponent
    },
    {
        path: 'payment-confirm',
        component: PaymentConfirmComponent
    },
    {
        path: 'payment-made',
        component: PaymentMadeComponent
    }
];