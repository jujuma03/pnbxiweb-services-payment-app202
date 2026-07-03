import { CommonModule, DatePipe } from '@angular/common';
import { NgModule } from '@angular/core';
import { RouterModule } from '@angular/router';
import { servicesPaymentRoutes } from './services-payment.routes';
import { ServicesSoonExpireComponent } from './services-soon-expire.component';

@NgModule({
    declarations: [],
    imports: [
        RouterModule.forChild(servicesPaymentRoutes),
        CommonModule,
        ServicesSoonExpireComponent
    ],
    providers: [
        DatePipe,
    ]
})
export class ServicesPaymentModule { }