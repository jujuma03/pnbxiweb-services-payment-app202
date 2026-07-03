import { CommonModule } from '@angular/common';
import { Component, inject, input, OnInit, signal } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';
import { ERROR_HANDLERS } from 'projects/servicespayment/src/components/payment-confirm/error-handlers';
import { ALERT_MESSAGE } from 'projects/servicespayment/src/constant/http-status-message';
import { TEXT_MESSAGE, VARIABLES } from 'projects/servicespayment/src/constant/text';
import { ServicesPaymentTrackingFacade } from 'projects/servicespayment/src/core/facade/gtm/services-payment-tracking.facade';
import { Debts } from 'projects/servicespayment/src/models/debts.model';
import { FrequentOperations } from 'projects/servicespayment/src/models/frecuent-operations.model';
import { HeadersDataDebt } from 'projects/servicespayment/src/models/headers.model';
import { ApiResponse } from 'projects/servicespayment/src/models/services.model';
import { AlertDialogService } from 'projects/servicespayment/src/services/confirmation/alert.service';
import { ErrorDialogComponent } from 'projects/servicespayment/src/services/confirmation/dialog/error-dialog.component';
import { NotificationService } from 'projects/servicespayment/src/services/notification/notification.service';
import { PaymentService } from 'projects/servicespayment/src/services/payment/payment.service';

@Component({
  selector: 'app-recent-operations',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './recent-operations.component.html',
  styleUrl: './recent-operations.component.scss'
})
export class RecentOperationsComponent implements OnInit {
  public readonly isSearching = input<boolean>(false);
  public readonly selectedCategory = input<string | null>(null);
  public readonly recentOperationsList = signal<FrequentOperations[]>([]);
  private readonly alertDialog = inject(AlertDialogService);
  private readonly paymentService = inject(PaymentService);
  private readonly notificationService = inject(NotificationService);
  private readonly router = inject(Router);
  private readonly ServicesPaymentTrackingFacade = inject(ServicesPaymentTrackingFacade);

  ngOnInit(): void {
    this.loadRecentOperations();
  }

  loadRecentOperations(): void {
    const me = this;
    me.paymentService.getRecentOperations().subscribe({
      next: (response: ApiResponse<FrequentOperations>) => {
        me.recentOperationsList.set(response.datos);
      },
      error: error => me.handleErrorDialog()
    });
  }

  handleErrorDialog() {
    this.notificationService.showXhrErrorMessageTransfer(TEXT_MESSAGE.ERROR);
  }

  private buildHeaderDebts(item: FrequentOperations): HeadersDataDebt {
    return {
      SupplyNumber: item.supplyNumber,
      ServiceCode: item.serviceCode,
      CompanyDocument: item.companyDocument,
      ServiceName: item.serviceName,
      CompanyCode: item.companyCode,
      CompanyName: item.companyName
    };
  }

  showXhrErrorMessageDebts(message: string, title?: string, iconType?: string, showClose?: boolean): void {
    const dialogRef = this.alertDialog.openErrorModal({
      title: title ?? '',
      message: message,
      primaryButtonText: 'Entendido',
      iconType: iconType,
      showCloseButton: showClose || false,
      primaryButtonAction: () => this.handleCloseDialog(dialogRef)
    });
  }

  handleCloseDialog(dialogRef: MatDialogRef<ErrorDialogComponent>): void {
    dialogRef.close();
  }

  goToDetail(item: FrequentOperations) {

    this.ServicesPaymentTrackingFacade.trackServicesPaymentClick(item.companyName, "Recientes");
    const me = this;
    const data = this.buildHeaderDebts(item);
    me.paymentService.getDebts(data).subscribe({
      next: (response: ApiResponse<Debts>) => {
        if (response.meta.mensajes[0].codigo === VARIABLES.SUCCESS_CODE) {
          me.handleSuccessDebts(response, item);
        }  else {
          const handlers = ERROR_HANDLERS(me, response);
          (handlers[response.meta.mensajes[0].codigo] || (() => me.handleErrorDialog()))();
        } /* else {
          
          me.handleErrorDialog();
        } */
      },
      error: () => me.handleErrorDialog()
    });
  }

  handleSuccessDebts(response: ApiResponse<Debts>, item: FrequentOperations): void {
    this.router.navigate(['/home/service-payment/available-receipts'], {
      state: {
        data: response.datos,
        supplyNumberInput: item.supplyNumber,
        serviceCode: item.serviceCode,
        serviceName: item.serviceName,
        companyCode: item.companyCode,
        companyName: item.companyName,
        origin: 'recent-operations'
      }
    });
  }
}
