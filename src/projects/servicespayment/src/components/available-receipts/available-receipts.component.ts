import { CommonModule } from '@angular/common';
import { Component, inject, OnInit, signal } from '@angular/core';
import { FormBuilder, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { BreadcrumbService } from '../../core/utils/breadcrumb.service';
import { GtmTagService } from '../../services/gtm-tag.service/gtm-tag.service';
import { Router } from '@angular/router';
import { breadcrumbPaySpecific, breadcrumbPaySpecificAccount, breadcrumbPaySpecificCreditCard } from '../../core/service_payment_breadcrumbs';
import { BanbifBxiUiTitleComponent } from '../../lib/banbif-bxi-ui-title/banbif-bxi-ui-title.component';
import { BanbifBxiUiMessageComponent } from '../../lib/banbif-bxi-ui-message/banbif-bxi-ui-message.component';
import { BanbifBxiUiActionButtonsComponent } from '../../lib/banbif-bxi-ui-action-buttons/banbif-bxi-ui-action-buttons.component';
import { ConfirmData, Debts } from '../../models/debts.model';
import { MatRadioModule } from '@angular/material/radio';
import {
  PAYMENT_BTN_CONTINUE,
  PAYMENT_SERVICES_PAGE_TAG,
  PAYMENT_SHOW_ALL_RECEIPTS_TAG,
} from '../../core/payment-services-tag';
import { PaymentDataService } from '../../services/store/payment.service';
import { AlphanumericNoSpacesDirective } from '../../directives/alphannumeric-no-space.directive';
import { AlphanumericDirective } from '../../directives/alphanumeric.directive';
import { AlphanumericMacDirective } from '../../directives/alphanumeric-mac.directive';
import { ServicesPaymentTrackingFacade } from '../../core/facade/gtm/services-payment-tracking.facade';

@Component({
  selector: 'app-available-receipts',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    ReactiveFormsModule,
    BanbifBxiUiTitleComponent,
    BanbifBxiUiActionButtonsComponent,
    BanbifBxiUiMessageComponent,
    MatRadioModule,
    AlphanumericNoSpacesDirective,
    AlphanumericDirective,
    AlphanumericMacDirective,
  ],
  templateUrl: './available-receipts.component.html',
  styleUrl: './available-receipts.component.scss',
})
export class AvailableReceiptsComponent implements OnInit {
  public listDebts = signal<Debts[]>([]);
  public selectedReceiptId = signal<number | null>(null);
  public selectedReceipt = signal<Debts | null>(null);
  public showAllReceiptsFlag = false;
  public supplyNumberInput = signal<string>('');
  public serviceName = signal<string>('');
  public serviceCode = signal<string>('');
  public paymentNoData = signal<boolean>(false);
  public selectedServiceItem: any;
  public clientForm!: FormGroup;
  public isMac: boolean = false;
  public allSameDate: boolean = false;
  public selectedIndex: number = 0;
  private readonly breadcrumbService = inject(BreadcrumbService);
  private readonly gtmTagService = inject(GtmTagService);
  private readonly router = inject(Router);
  private readonly paymentDataService = inject(PaymentDataService);
  private readonly fb = inject(FormBuilder);
  private readonly ServicesPaymentTrackingFacade = inject(ServicesPaymentTrackingFacade);
  public companyName = signal<string>('');
  public specificService = signal<string>('');

  ngOnInit(): void {
    this.isMac = /Mac/.test(navigator.platform);
    this.selectedIndex = history.state.selectedId ?? 0;
    this.loadClientForm();
    this.loadReceiveData();
    this.loadTagPayServicePage();
    this.mapperBreadcrumbs();

    if (this.listDebts().length > 0) {
      if (this.selectedIndex >= 0) {
        this.onSelectDebt(this.selectedIndex);
      } else {
        this.onSelectDebt(0);
      }
    } else {
      this.router.navigateByUrl('/home/service-payment', {
        replaceUrl: true,
      });
    }
  }

  loadClientForm() {
    this.clientForm = this.fb.group({
      documentNumberNoData: ['', [Validators.required, Validators.minLength(8)]],
      clientNameNoData: ['', [Validators.required, Validators.minLength(1)]],
    });

  }

  loadReceiveData() {
    const me = this;
    if (history.state.origin === 'recent-operations') {
      this.paymentDataService.selectedCompanyName.set(
        history.state.companyName
      );
      this.companyName.set(history.state.companyName ?? '');
      this.specificService.set(history.state.serviceName ?? '');
      me.paymentDataService.listDebts.set(history.state.data);
      me.listDebts.set(history.state.data);
      me.supplyNumberInput.set(history.state.supplyNumberInput);
      me.serviceCode.set(history.state.serviceCode);

      if (me.listDebts()[0]?.destinationTotalAmount === 0) {
        me.paymentNoData.set(true);
      }
    } else {
        this.companyName.set(
          this.paymentDataService.selectedCompanyName()
        );

        this.specificService.set(
          this.paymentDataService.selectedServiceItem()?.description ?? ''
        );
      me.listDebts.set(me.paymentDataService.listDebts());
      if (me.listDebts()[0]?.destinationTotalAmount === 0 && history.state.origin == 'payment-details-to-confirm') {
        this.clientForm.patchValue({
          documentNumberNoData: this.paymentDataService.confirmDetailData()?.documentNumberNoData,
          clientNameNoData: this.paymentDataService.confirmDetailData()?.clientNameNoData,
        });
        me.paymentNoData.set(true);
      } else if (me.listDebts()[0]?.destinationTotalAmount === 0) {
        me.paymentNoData.set(true);
      }

      me.supplyNumberInput.set(me.paymentDataService.supplyNumberInput());
      me.serviceCode.set(
        me.paymentDataService.selectedServiceItem()?.code ?? '',
      );
      me.serviceName.set(me.paymentDataService.selectedServiceItem()?.description ?? '',)
      me.selectedServiceItem = me.paymentDataService.selectedServiceItem();
    }
  }

  isSameDateAsFirst(item: any): boolean {
    const debts = this.listDebts();
    if (!debts || debts.length === 0) return false;

    const normalize = (date: string) => date.split('T')[0];

    const firstDate = normalize(debts[0].expirationDate);
    const currentDate = normalize(item.expirationDate);

    return currentDate === firstDate;
  }

  toggleShowReceipts(value: boolean) {
    this.showAllReceiptsFlag = value;
  }

  showAllReceipts(): boolean {
    return this.showAllReceiptsFlag;
  }

  onSelectDebt(index: number) {
    const item = this.listDebts()[index];

    if (this.isSameDateAsFirst(item)) {
      this.selectedIndex = index;

      this.selectedReceiptId.set(item.queryId);
      this.selectedReceipt.set(item);
    }
  }

  loadTagPayServicePage() {
    const serviceName = this.companyName();
    const specificService = this.specificService();

    this.ServicesPaymentTrackingFacade.trackAvailableReceiptsView(`Pagar:Servicios:${specificService}`, specificService, `Pagar:Servicios:${serviceName}`);
  }

  goBack(): void {
    if (history.state.origin === 'recent-operations') {
      this.router.navigateByUrl('/home/service-payment', {
        replaceUrl: true,
      });
    } else {
      this.router.navigateByUrl('/home/service-payment/pay-specific-service', {
        state: {
          data: this.listDebts(),
          supplyNumberInput: this.supplyNumberInput(),
          selectedServiceItem: this.selectedServiceItem,
          origin: 'available-receipts',
        },
        replaceUrl: true,
      });
    }
  }

  loadTagShowAllReceipt() {
    this.gtmTagService.pushTagService(PAYMENT_SHOW_ALL_RECEIPTS_TAG);
  }

  mapperBreadcrumbs(): void {
    const url = this.paymentDataService.origin();
    if (url === "target-detail-products") this.mapperBreadcrumbsHome(breadcrumbPaySpecificCreditCard);
    else if (url === "account-detail-products") this.mapperBreadcrumbsHome(breadcrumbPaySpecificAccount);
    else this.mapperBreadcrumbsHome(breadcrumbPaySpecific);
  }

  mapperBreadcrumbsHome(breadcrumb: any) {
    this.breadcrumbService.setBreadcrumbs(breadcrumb);
  }

  getConfirmData(): ConfirmData {
    const selected = this.selectedReceipt();
    const firstDebt = this.listDebts()[0];
    return {
      serviceCompanyName: firstDebt.company.name,
      selectedId: this.selectedIndex ?? 0,
      clientName: firstDebt.additionalData[0].value,
      companyCode: firstDebt.company.document,
      amount: selected?.destinationTotalAmount ?? 0,
      receiptNumber: selected?.document.number ?? '',
      expirationDateFormat: selected?.expirationDateFormat ?? '',
      currency: selected?.currency === 'SOL' ? 'S/' : 'US$',
      supplyNumber: this.supplyNumberInput(),
      serviceCode: this.serviceCode(),
      serviceName: firstDebt?.serviceName,
      documentNumberNoData: this.getFormControl('documentNumberNoData'),
      clientNameNoData: this.getFormControl('clientNameNoData'),
      paymentNoData: this.paymentNoData(),
    };
  }

  getFormControl(controlName: string) {
    return this.clientForm.get(controlName)?.value;
  }

  isValidFlow(): boolean {
    if (this.paymentNoData()) {
      return this.clientForm.valid;
    }
    return !!this.selectedReceiptId();
  }


  btnContinue() {
    const serviceName = this.companyName();
    const specificService = this.specificService();

    this.ServicesPaymentTrackingFacade.trackAvailableReceiptsClick(
      `Pagar:Servicios:${specificService}`,
      specificService,
      `Pagar:Servicios:${serviceName}`,
      `Siguiente`
    );

    const prevConfirmData = this.getConfirmData();

    this.router.navigateByUrl(
      '/home/service-payment/payment-details-to-confirm',
      { replaceUrl: true },
    );
    this.paymentDataService.listDebts.set(this.listDebts());
    this.paymentDataService.confirmDetailData.set(prevConfirmData);
  }

  btnCancel(): void {
    const serviceName = this.companyName();
    const specificService = this.specificService();

    this.ServicesPaymentTrackingFacade.trackAvailableReceiptsClick(
      `Pagar:Servicios:${specificService}`,
      specificService,
      `Pagar:Servicios:${serviceName}`,
      `Cancelar`
    );
  }
}
