import { Component, inject, OnInit, signal } from '@angular/core';
import { FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { BanbifBxiUiModule } from '../../lib/banbif-bxi-ui.module';
import { BreadcrumbService } from '../../core/utils/breadcrumb.service';
import { GtmTagService } from '../../services/gtm-tag.service/gtm-tag.service';
import { ActivatedRoute, Router } from '@angular/router';
import { breadcrumbConfirm, breadcrumbConfirmAccount, breadcrumbConfirmCreditCard, breadCrumbOFConfirm, breadCrumbOFDetailConfirm } from '../../core/service_payment_breadcrumbs';
import { FormItem } from '../../models/form-design.model';
import { DigitalTokenDialogComponent } from '../../shared/digital-token-dialog/digital-token-dialog.component';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmData } from '../../models/debts.model';
import { AlphanumericDirective } from '../../directives/alphanumeric.directive';
import { PAYMENT_CONFIRM_PAGE_TAG } from '../../core/payment-services-tag';
import { PaymentService } from '../../services/payment/payment.service';
import { ServicePaymentRequest, ServicePaymentResponse, AdditionalData } from '../../models/service-payment.model';
import { ICONS_TEXT, KEYS, SCOPES, TEXT_BUTTON, TEXT_MESSAGE, VARIABLES } from '../../constant/text';
import { FormBuilderHelper, FormFields } from '../../core/form-builder-helper';
import { PAYMENT_CONFIRM_FIELDS } from '../../core/payment-form-builder';
import { ApiResponse } from '../../models/services.model';
import { NotificationService } from '../../services/notification/notification.service';
import { ALERT_MESSAGE } from '../../constant/http-status-message';
import { PaymentDataService } from '../../services/store/payment.service';
import { AlphanumericMacDirective } from '../../directives/alphanumeric-mac.directive';
import { OnlyTextDirective } from '../../directives/only-text.directive';
import { OnlyTextMacDirective } from '../../directives/only-text-mac.directive';
import { CryptoService } from '../../utils/crypto.service';
import { AuthService } from '@auth0/auth0-angular';
import { environment } from 'environments/environment';
import { Breadcrumb } from '../../core/models/breadcrumb.model';
import { ERROR_HANDLERS } from './error-handlers';
import { formatNumber } from '../../core/utils/format-amount';
import { ServicesPaymentTrackingFacade } from '../../core/facade/gtm/services-payment-tracking.facade';

@Component({
  selector: 'app-payment-confirm',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, BanbifBxiUiModule, OnlyTextDirective, OnlyTextMacDirective],
  templateUrl: './payment-confirm.component.html',
  styleUrl: './payment-confirm.component.scss'
})
export class PaymentConfirmComponent implements OnInit {
  formGroup!: FormGroup;
  public formData = signal<FormItem[]>([]);
  public receiveData = signal<ConfirmData | null>(null);
  public origin = signal<string>('');
  public isBack = signal<boolean>(false);
  public idFrequentOperation = signal<number>(0);
  private readonly router = inject(Router);
  private readonly gtmTagService = inject(GtmTagService);
  private readonly formBuilderHelper = inject(FormBuilderHelper);
  private readonly breadcrumbService = inject(BreadcrumbService);
  private readonly paymentService = inject(PaymentService);
  private readonly notificationService = inject(NotificationService);
  private readonly dialog = inject(MatDialog);
  private readonly paymentDataService = inject(PaymentDataService);
  private readonly cryptoService = inject(CryptoService);
  private readonly route = inject(ActivatedRoute);
  private readonly auth = inject(AuthService);
  public isMac: boolean = false;
  private readonly ServicesPaymentTrackingFacade = inject(ServicesPaymentTrackingFacade);

  ngOnInit(): void {
    const me = this;
    me.defineFormGroups();
    me.initialComponent();
    me.buildFormData();
    me.mapperBreadcrumbs();
    me.loadTagConfirmPage();
    me.frequentChange();
    me.subscribeToRouteParams();
    me.isMac = /Mac/.test(navigator.platform);
  }

  TRANSFER_INTERBANK_FIELDS: FormFields = PAYMENT_CONFIRM_FIELDS;

  private initialComponent(): void {
    const storedData = sessionStorage.getItem(KEYS.c8R9y1P7t0_K3yP4YmEnt9);

    if (storedData) {
      const decrypted = this.cryptoService.decrypt(storedData);
      this.receiveData.set(JSON.parse(decrypted));
      this.paymentDataService.confirmDetailData.set(this.receiveData());
      this.paymentDataService.selectedAccountList.set(this.receiveData()?.selectedAccount);
      this.formGroup?.patchValue({
        isFrequentOperation: this.receiveData()?.isFrequentOperation || false,
        frequentOperationName: this.receiveData()?.frequentOperationName || ''
      });
      sessionStorage.removeItem(KEYS.c8R9y1P7t0_K3yP4YmEnt9);
    } else {
      this.receivedDataFromTransfer();
    }
  }

  private specificService(): string {
    return this.receiveData()?.serviceName ?? '';
  }

  private subscribeToRouteParams(): void {
    this.route.queryParams.subscribe(({ rpt }) => {
      if (rpt === '1') {
        this.notificationService.showXhrErrorMessageTransfer(ALERT_MESSAGE.token.message, ALERT_MESSAGE.token.title, 'invalidToken');
      } else if (rpt === '0') {
        this.handleSuccessTransfer();
      }
    });
  }

  private handleSuccessTransfer() {
    this.auth
      .getAccessTokenSilently({
        authorizationParams: {
          scope: SCOPES.SERVICE_PAYMENT_SCOPE,
          audience: environment.auth.audience
        }
      })
      .subscribe({
        next: accessToken => {
          this.submitPayment(this.buildPaymentMadeData(0), 'NORMAL', accessToken);
        },
        error: error => console.error('Error al obtener el Access Token:', error)
      });
  }

  defineFormGroups(): void {
    const values = {};
    this.formGroup = this.formBuilderHelper.buildFormGroup(this.TRANSFER_INTERBANK_FIELDS, values);
  }

  receivedDataFromTransfer() {
    this.receiveData.set(this.paymentDataService.confirmDetailData());
    if (this.receiveData() === undefined || this.receiveData() === null) {
      this.router.navigateByUrl('/home/service-payment', {
        replaceUrl: true
      });
    }
  }

  loadTagConfirmPage() {
    
    console.log(this.receiveData());
    const specificService = this.specificService();

    this.ServicesPaymentTrackingFacade.trackPaymentConfirmView(
      `Pagar:${specificService}:VerificarDatos`,
       `Pagar:Servicios:${specificService}`, 
       specificService);
    }

  mapperBreadcrumbs(): void {
    const url = this.paymentDataService.origin();
    this.origin.set(url);
    if (url === 'target-detail-products') this.mapperBreadcrumbsHome(breadcrumbConfirmCreditCard);
    else if (url === 'account-detail-products') this.mapperBreadcrumbsHome(breadcrumbConfirmAccount);
    else if (url === 'of-home') this.mapperBreadcrumbsHome(breadCrumbOFConfirm);
    else if (url === 'of-details') this.mapperBreadcrumbsHome(breadCrumbOFDetailConfirm);
    else this.mapperBreadcrumbsHome(breadcrumbConfirm);
  }

  mapperBreadcrumbsHome(breadcrumb: any) {
    this.breadcrumbService.setBreadcrumbs(breadcrumb);
  }

  get frequentOperationName() {
    return this.formGroup.get('frequentOperationName')?.value ?? '';
  }

  get amountExchange(): number {
    const receive = this.receiveData();
    if (!receive) return 0;

    const amount = receive.paymentNoData ? Number(receive.amountNoData ?? 0) : Number(receive.amount ?? 0);

    const exchangeRate = receive.exchangeRate ?? 0;
    const currency = receive.currency;

    if (!exchangeRate || amount <= 0) return amount;

    let converted = amount;

    if (currency === 'US$') {
      converted = amount * exchangeRate;
    } else if (currency === 'S/') {
      converted = amount / exchangeRate;
    }

    return Number(converted.toFixed(2));
  }

  get amountExchangeCurrency(): string {
    const receive = this.receiveData();
    if (!receive) return '';

    const currency = receive.currency;

    if (currency === 'US$') {
      return 'S/';
    } else if (currency === 'S/') {
      return 'US$';
    }

    return currency ?? '';
  }

  goContinue() {
    
    const specificService = this.specificService();

    this.ServicesPaymentTrackingFacade.trackPaymentConfirmClick(
      `Pagar:${specificService}:VerificarDatos`,
       `Pagar:Servicios:${specificService}`, 
       specificService, 'Confirmar');

    const request = this.buildPaymentMadeData(this.idFrequentOperation());

    if (this.idFrequentOperation() > 0) {
      this.submitPayment(request, 'FREQUENT');
    } else {
      if (environment.useMocks) {
        this.submitPayment(request, 'NORMAL');
      } else {
        this.openDigitalTokenDialog();
      }
    }
  }

  buildFormData() {
    const me = this;
    const receive = me.receiveData();
    this.idFrequentOperation.set(Number(receive?.idFrequentOperation) || 0);
    me.formData.set([
      {
        label: 'Monto',
        value: `${receive?.currency} ${formatNumber(receive?.amount ?? 0)}`,
        visible: !receive?.paymentNoData
      },
      {
        label: 'Monto',
        value: `${receive?.currency} ${formatNumber(Number(receive?.amountNoData))}`,
        visible: receive?.paymentNoData
      },
      {
        label: 'Monto a cargar',
        value: `${me.amountExchangeCurrency} ${formatNumber(me.amountExchange ?? 0)}`,
        visible: receive?.showExchangeRate && receive.productTypeId !== 3
      },
      {
        label: 'Tipo de cambio',
        value: (receive?.exchangeRate ?? 0).toFixed(4),
        visible: receive?.showExchangeRate && receive.productTypeId !== 3
      },
      { label: 'Pagar a', value: receive?.serviceCompanyName ?? '' },
      { label: 'Servicio', value: receive?.serviceName ?? '' },
      {
        label: 'Desde',
        value: receive?.accountDescription ?? '',
        extraValue: receive?.accountNumber ?? ''
      },
      {
        label: 'Titular',
        value: receive?.paymentNoData ? (receive?.clientNameNoData ?? '') : (receive?.clientName ?? ''),
        extraValue: receive?.supplyNumber ?? ''
      },
      {
        label: 'Número de recibo',
        value: receive?.receiptNumber ?? ''
      }
    ]);
  }

  goBack(): void {
    this.router.navigateByUrl('/home/service-payment/payment-details-to-confirm', {
      replaceUrl: true,
      state: {
        origin: 'payment-confirm',
        confirmData: this.receiveData(),
        selectedProductItem: history.state.selectedProductItem
      }
    });
  }

  get isFrequentOperation(): boolean {
    return this.formGroup.get('isFrequentOperation')?.value;
  }

  openDigitalTokenDialog() {

    const specificService = this.specificService();

    this.ServicesPaymentTrackingFacade.trackTokenDigitalView(
      `Pagar:${specificService}:TokenDigital`,
      `Pagar:Servicios:${specificService}`,
      specificService
    );

    this.dialog.open(DigitalTokenDialogComponent, {
      hasBackdrop: true,
      data: {
        receivedData: this.receiveData(),
        formValues: this.formGroup.value,
        selectedAccountList: this.paymentDataService.selectedAccountList()
      },
      backdropClass: 'dialog-backdrop-dark',
      width: '438px',
      disableClose: true
    });
  }

  frequentChange() {
    const me = this;

    me.getFormControl('isFrequentOperation')?.valueChanges.subscribe((value: boolean) => {
      const frequentOperationNameControl = me.getFormControl('frequentOperationName');
      if (value) {
        frequentOperationNameControl?.enable();
        frequentOperationNameControl?.setValidators([Validators.required]);
      } else {
        frequentOperationNameControl?.disable();
        frequentOperationNameControl?.clearValidators();
        frequentOperationNameControl?.reset();
      }
      frequentOperationNameControl?.updateValueAndValidity();
    });
  }

  getFormControl(controlName: string) {
    return this.formGroup.get(controlName);
  }

  private submitPayment(request: ServicePaymentRequest, type: 'NORMAL' | 'FREQUENT', token?: string) {
    const serviceCall$ = type === 'FREQUENT' ? this.paymentService.saveServicePaymentOF(request) : 
    this.paymentService.saveServicePayment(request, token!);

    serviceCall$.subscribe({
      next: (response: ApiResponse<ServicePaymentResponse>) => this.handlePaymentResponse(response),
      error: () => this.handleErrorDialog()
    });
  }

  private handlePaymentResponse(response: ApiResponse<ServicePaymentResponse>) {
    const of = this.idFrequentOperation() > 0 ? true : false;
    const message = response.meta?.mensajes?.[0]?.codigo;
    const handlers = ERROR_HANDLERS(this, response, of);

    (handlers[message] || (() => this.handleErrorDialog()))();
  }

  buildPaymentMadeData(id: number): ServicePaymentRequest {
    const me = this;
    const data = me.receiveData();
    const productTypeId = data?.productTypeId;

    let paymentMethodText: string;

    if (productTypeId === VARIABLES.PRODUCT_TYPE_1 || productTypeId === VARIABLES.PRODUCT_TYPE_2) {
      paymentMethodText = VARIABLES.PAYMENT_METHOD_CARGO_CUENTA;
    } else if (productTypeId === VARIABLES.PRODUCT_TYPE_3) {
      paymentMethodText = VARIABLES.PAYMENT_METHOD_TARJETA;
    } else {
      paymentMethodText = VARIABLES.PAYMENT_METHOD_CARGO_CUENTA;
    }

    const request: ServicePaymentRequest = {
      operationType: VARIABLES.OPERATION_TYPE_PAYMENT,
      paymentMethod: paymentMethodText,
      companyCode: data?.companyCode ?? '',
      agreementCode: data?.serviceCode ?? '',
      supplyNumber: data?.supplyNumber ?? '',
      receiptNumber: data?.receiptNumber ?? '',
      chargeAccount: data?.accountNumber ?? '',
      amount: data?.paymentNoData ? (data?.amountNoData ?? 0) : (data?.amount ?? 0),
      idFrequentOperation: id,
      isFrequentOperation: data?.isFrequentOperation ?? false,
      frequentOperationName: encodeURIComponent(data?.frequentOperationName ?? ''),
      personName: data?.clientNameNoData ?? '',
    };

    return request;
  }

  buildAdditionalData(): AdditionalData {
    const me = this;
    const data: AdditionalData = {
      accountNumber: me.receiveData()?.accountNumber ?? '',
      accountDescription: me.receiveData()?.accountDescription ?? '',
      clientName: me.receiveData()?.clientName ?? '',
      companyCode: me.receiveData()?.companyCode ?? '',
      companyName: me.receiveData()?.serviceCompanyName ?? '',
      serviceCode: me.receiveData()?.serviceCode ?? '',
      receiptNumber: me.receiveData()?.receiptNumber ?? '',
      supplyNumber: me.receiveData()?.supplyNumber ?? '',
      productTypeId: me.receiveData()?.productTypeId ?? 0,
      frequentOperationName: me.receiveData()?.frequentOperationName ?? '',
      exchangeRate: me.receiveData()?.exchangeRate ?? 0,
      showExchangeRate: me.receiveData()?.showExchangeRate ?? false,
      amountExchange: me.amountExchange,
      serviceName: me.receiveData()?.serviceName ?? '',
      paymentNoData: me.receiveData()?.paymentNoData ?? false,
      amountNoData: me.receiveData()?.amountNoData ?? 0,
      clientNameNoData: me.receiveData()?.clientNameNoData ?? '',
      documentNumberNoData: me.receiveData()?.documentNumberNoData ?? ''
    };
    return data;
  }

  handleSuccessPayment(response: ApiResponse<ServicePaymentResponse>) {
    const me = this;
    me.router.navigateByUrl('/home/service-payment/payment-made', {
      replaceUrl: true,
      state: {
        data: response.datos,
        additionalData: me.buildAdditionalData()
      }
    });
  }

  handleTransactionLimit(): void {
    this.notificationService.showAlertMessage(ALERT_MESSAGE.maxAmountAllowDaily.message, ALERT_MESSAGE.maxAmountAllowDaily.title, TEXT_BUTTON.contactUs, ICONS_TEXT.transactionLimit);
  }

  handleErrorDialog() {
    this.notificationService.showXhrErrorMessageTransfer(TEXT_MESSAGE.ERROR);
  }

  onBreadcrumbClicked(breadcrumb: Breadcrumb) {
    if (breadcrumb.url === '/home/service-payment/payment-details-to-confirm') {
      this.goBack();
    }
  }
  btnCancel(): void {
    const specificService = this.specificService();

    this.ServicesPaymentTrackingFacade.trackPaymentConfirmClick(
      `Pagar:${specificService}:VerificarDatos`,
       `Pagar:Servicios:${specificService}`, 
       specificService, 'Cancelar');
  
  }
}
