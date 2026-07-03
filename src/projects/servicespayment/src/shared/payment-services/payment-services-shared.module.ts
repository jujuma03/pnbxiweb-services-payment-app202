import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HighlightCompaniesComponent } from './highlight-companies/highlight-companies.component';
import { MfaValidateEnrollComponent } from './mfa-validate-enroll/mfa-validate-enroll.component';
import { RecentOperationsComponent } from './recent-operations/recent-operations.component';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    MfaValidateEnrollComponent,
    HighlightCompaniesComponent,
    RecentOperationsComponent
  ],
  exports: [
    MfaValidateEnrollComponent,
    HighlightCompaniesComponent,
    RecentOperationsComponent,
  ]
})
export class PaymentServicesSharedModule { }
