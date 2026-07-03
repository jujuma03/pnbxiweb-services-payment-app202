import { CommonModule, DecimalPipe } from '@angular/common';
import { Component, ElementRef, HostListener, inject, OnInit, signal, ViewChild } from '@angular/core';
import { FormControl, FormGroup, FormsModule, ReactiveFormsModule, Validators } from '@angular/forms';
import { BreadcrumbService } from '../../core/utils/breadcrumb.service';
import { GtmTagService } from '../../services/gtm-tag.service/gtm-tag.service';
import { Router } from '@angular/router';
import { PAYMENT_CONFIRM_DETAIL_TAG, PAYMENT_CONTINUE_TAG, PAYMENT_HANDLE_SELECTION_TAG_BASE, PAYMENT_SELECT_ACCOUNT_TAG } from '../../core/payment-services-tag';
import { BanbifBxiUiModule } from '../../lib/banbif-bxi-ui.module';
import { FormItem } from '../../models/form-design.model';
import { NotificationService } from '../../services/notification/notification.service';
import { ALERT_MESSAGE } from '../../constant/http-status-message';
import { Producto } from '../../models/products.model';
import { TEXT, TEXT_MESSAGE, VARIABLES } from '../../constant/text';
import { MatDialog } from '@angular/material/dialog';
import { PopupDialogComponent } from '../../shared/popup-dialog/popup-dialog.component';
import { ConfirmData } from '../../models/debts.model';
import { ExchangeRateService } from '../../services/exchange-rate/exchange-rate.service';
import { ExchangeRateRequest, ExchangeRateResponse } from '../../models/exchange-rate.model';
import { ProductStoreService } from '../../services/store/produt-store.service';
import { PaymentDataService } from '../../services/store/payment.service';
import { breadCrumbOFDetail, breadCrumbOFHome, breadcrumbPaySpecific, breadcrumbPaySpecificAccount, breadcrumbPaySpecificCreditCard } from '../../core/service_payment_breadcrumbs';
import { REQUEST_PRODUCTS } from '../../core/request/request_static';
import { AdjustWidthDirective } from '../../directives/adjust-width.directive';
import { AmountFormatterDirective } from '../../directives/amount-formatter.directive';
import { formatNumber } from '../../core/utils/format-amount';
import { ServicesPaymentTrackingFacade } from '../../core/facade/gtm/services-payment-tracking.facade';
@Component({
  selector: 'app-payment-details-to-confirm',
  standalone: true,
  imports: [CommonModule, FormsModule, BanbifBxiUiModule, AdjustWidthDirective, AmountFormatterDirective, ReactiveFormsModule],
  templateUrl: './payment-details-to-confirm.component.html',
  styleUrl: './payment-details-to-confirm.component.scss',
  providers: [DecimalPipe]
})
export class PaymentDetailsToConfirmComponent implements OnInit {
  @ViewChild('dropdownButton') dropdownButton!: ElementRef;
  @ViewChild('dropdownPanel') dropdownPanel!: ElementRef;
  private readonly productStoreService = inject(ProductStoreService);

  public readonly formData = signal<FormItem[]>([]);
  public readonly selectedReceiptId = signal<boolean>(true);
  public readonly isDropdownVisible = signal<boolean>(false);
  public readonly selectedAccountList = signal<Producto | null>(null);
  public readonly errorMessage = signal<string>('');
  public receiveDataFromDebts = signal<ConfirmData | null>(null);
  public exchangeRateText = signal<number>(0);
  public confirmData: any;
  public products = this.productStoreService.products;
  public allProductsInvalid = this.productStoreService.allProductsInvalid;
  public origin = signal<string>('');
  public hasExchangeRateError = false;
  public selectedAccountOF: any;
  private readonly decimalPipe = inject(DecimalPipe);

  @ViewChild('myInputAmount', { read: AdjustWidthDirective }) adjustWidthDirectiveAmount!: AdjustWidthDirective;
  @ViewChild('myInputAmount') myInputAmount!: ElementRef;
  errorMessageAmount: string = '';
  productsLoaded = false;
  form!: FormGroup;
  userInteractedWithAmount = false;
  private readonly breadcrumbService = inject(BreadcrumbService);
  private readonly router = inject(Router);
  private readonly gtmTagService = inject(GtmTagService);
  private readonly notificationService = inject(NotificationService);
  private readonly dialog = inject(MatDialog);
  private readonly exchangeRateService = inject(ExchangeRateService);
  private readonly paymentDataService = inject(PaymentDataService);
  private readonly ServicesPaymentTrackingFacade = inject(ServicesPaymentTrackingFacade);
  
  @HostListener('document:click', ['$event'])
  onClickOutside(event: MouseEvent): void {
    const target = event.target as HTMLElement;

    const clickedInside = this.dropdownButton?.nativeElement.contains(target) || this.dropdownPanel?.nativeElement.contains(target);

    if (!clickedInside && this.isDropdownVisible()) {
      this.isDropdownVisible.set(false);
    }
  }

  ngOnInit(): void {
    const me = this;
    me.mapperBreadcrumbs();
    me.loadFormGroupData();
    me.amountErrorChange();
    const chargeAccount = history?.state?.data?.chargeAccount;

    this.productStoreService.loadProductsIfNeeded(this.buildProductRequest()).subscribe({
      next: products => {
        if (chargeAccount) {
          this.selectedAccountOF = products.find(product => product.cuenta?.numero === chargeAccount);

          if (this.selectedAccountOF) {
            this.selectedAccountList.set(this.selectedAccountOF);
          }
        }
        this.productsLoaded = true;
        this.tryBuildFormData();
      },
      error: err => {
        this.productsLoaded = true;
        this.notificationService.showXhrErrorMessageTransfer(TEXT_MESSAGE.ERROR);
      }
    });

    if (history.state.origin === 'payment-confirm') {
      this.confirmData = this.paymentDataService.confirmDetailData();
      if (this.confirmData?.amountNoData) {
        const formatted = this.decimalPipe.transform(this.confirmData.amountNoData, '1.2-2');
        this.getFormControl('amount')?.setValue(formatted);
      }

      if (this.confirmData === null) {
        this.router.navigateByUrl('/home/service-payment', {
          replaceUrl: true
        });
      } else {
        this.receiveDataFromDebts.set(this.confirmData);
        this.selectedAccountList.set(this.paymentDataService.selectedAccountList());
        this.exchangeRateText.set(this.confirmData.exchangeRate);
        this.tryBuildFormData();
      }
    } else {
      me.loadConfirmData();
    }
  }

  private tryBuildFormData() {
    const hasData = this.receiveDataFromDebts();
    const hasProductOF = this.selectedAccountOF;

    if (!hasData) return;

    if (hasProductOF) {
      this.showExchangeRate(hasProductOF);
    }

    if (this.productsLoaded && hasData) {
      this.buildFormData();
    }
  }

  loadFormGroupData() {
    this.form = new FormGroup({
      amount: new FormControl(null, Validators.required)
    });
  }

  get isFormValid(): boolean {
    return this.form?.valid ?? false;
  }

  get disableConfirm(): boolean {
    const isNoDataFlow = this.receiveDataFromDebts()?.paymentNoData === true;

    return this.hasExchangeRateError ||
      !this.selectedReceiptId() ||
      !this.products() ||
      this.products().length === 0 ||
      this.allProductsInvalid() ||
      !this.selectedAccountList() ||
      !!this.errorMessage() ||
      (isNoDataFlow && (
        !this.isFormValid ||
        this.errorMessageAmount !== ''
      ));
  }

  amountErrorChange(): void {
    this.form.get('amount')?.valueChanges.subscribe(() => {
      this.validateAmountNoData();
    });
  }

  get hasAmount(): boolean {
    let val = this.getFormControl('amount')?.value?.toString().trim();
    if (!val) return false;

    val = val.replace(/,/g, '');

    if (isNaN(Number(val))) return false;
    return Number(val) !== 0;
  }

  buildProductRequest = () => REQUEST_PRODUCTS;

  loadConfirmData(): void {
    const dataOF = history.state.data;
    if (dataOF) {
      this.loadOperationFrequent(dataOF);
      return;
    }

    const baseData = this.paymentDataService.confirmDetailData();

    if (!baseData) {
      this.router.navigateByUrl('/home/service-payment', {
        replaceUrl: true
      });
      return;
    }

    this.receiveDataFromDebts.set(baseData);
    this.tryBuildFormData();
  }

  loadOperationFrequent(data: any) {
    this.receiveDataFromDebts.set(data);
    this.tryBuildFormData();
  }

  handleErrorDialog() {
    this.notificationService.showXhrErrorMessageTransfer(TEXT_MESSAGE.ERROR);
  }

  selectedAccount(item: Producto) {
    const me = this;
    me.selectedAccountList.set(item);
    me.hasExchangeRateError = false;
    me.isDropdownVisible.set(false);

    const serviceName =
      this.receiveDataFromDebts()?.serviceCompanyName ?? '';

    const specificService =
      this.receiveDataFromDebts()?.serviceName ?? '';

    this.ServicesPaymentTrackingFacade.trackAvailableReceiptsClick(
      `Pagar:Servicios:${specificService}`,
      specificService,
      `Pagar:Servicios:${serviceName}`,
      item.descripcion
    );

    me.userInteractedWithAmount = true;
    me.showExchangeRate(item);
    me.validateAmountNoData();
  }

  showExchangeRate(item: Producto) {
    const me = this;
    const debtCurrency = this.receiveDataFromDebts()?.currency;

    if (item.currencyId === VARIABLES.CURRENCY_ID_USD && debtCurrency === VARIABLES.CURRENCY_NAME_SOL) {
      this.exchangeRate('BUY');
    } else if (item.currencyId === VARIABLES.CURRENCY_ID_SOL && debtCurrency === VARIABLES.CURRENCY_NAME_USD) {
      this.exchangeRate('SELL');
    } else {
      this.exchangeRateText.set(0);
      me.validateAmount(this.selectedAccountList());
    }
  }

  getTotalAmount(item: any): number {
    if (item.currencyId === VARIABLES.CURRENCY_ID_USD) {
      return item.totalDolares;
    }
    return item.totalSoles;
  }

  validateAmount(item: any): void {
    const productTypeId = this.selectedAccountList()?.productTypeId;
    const totalAmountToPay = this.receiveDataFromDebts()?.amount ?? 0;
    const debtCurrency = this.receiveDataFromDebts()?.currency;

    const totalAmount = this.getTotalAmount(item);
    const isUSD = item.currencyId === VARIABLES.CURRENCY_ID_USD;
    const exchangeRate = this.exchangeRateText();

    const finalAmount = (isUSD && exchangeRate > 0)
      ? totalAmount * exchangeRate
      : totalAmount;

    let amountToCompare = totalAmountToPay;

    if (debtCurrency === VARIABLES.CURRENCY_NAME_USD && exchangeRate > 0) {
      amountToCompare = totalAmountToPay * exchangeRate;
    }

    const isInvalid = finalAmount < amountToCompare;

    if (!isInvalid) {
      this.setValidationError('', true);
      return;
    }

    const isCard = productTypeId === VARIABLES.PRODUCT_TYPE_3;
    const message = isCard ? TEXT.MAX_AMOUNT_CARD : TEXT.MAX_AMOUNT;
    const isValidFlag = !isCard;

    this.setValidationError(message, isValidFlag);
  }

  setValidationError(message: string, isValid: boolean): void {
    this.errorMessage.set(message);
    this.selectedReceiptId.set(isValid);
  }

  buildFormData() {
    this.formData.set([
      {
        label: 'Monto',
        value: `${this.receiveDataFromDebts()?.currency} ${formatNumber(this.receiveDataFromDebts()?.amount ?? 0)}`,
        visible: !this.receiveDataFromDebts()?.paymentNoData
      },
      {
        label: 'Servicio',
        value: this.receiveDataFromDebts()?.serviceName ?? ''
      },
      {
        label: 'Recibo a pagar',
        value: this.receiveDataFromDebts()?.receiptNumber ?? ''
      },
      {
        label: 'Vencimiento',
        value: this.receiveDataFromDebts()?.expirationDateFormat ?? ''
      }
    ]);
  }

  handleSelection(account: any): void {
    const me = this;
    const gtmTag = {
      ...PAYMENT_HANDLE_SELECTION_TAG_BASE,
      texto_elemento: account.nombre,
      moneda: account.moneda,
      monto: account.saldo
    };

    me.gtmTagService.pushTagService(gtmTag);
    me.selectedAccountList.set(account);
    me.isDropdownVisible.set(false);
  }

  getPaymentConfirmData(): ConfirmData {
    const me = this;

    return {
      serviceCompanyName: me.receiveDataFromDebts()?.serviceCompanyName ?? '',
      clientName: me.receiveDataFromDebts()?.clientName ?? '',
      companyCode: me.receiveDataFromDebts()?.companyCode ?? '',
      amount: this.receiveDataFromDebts()?.amount ?? 0,
      receiptNumber: me.receiveDataFromDebts()?.receiptNumber ?? '',
      currency: this.receiveDataFromDebts()?.currency,
      accountNumber: this.selectedAccountList()?.cuenta.numero,
      accountDescription: this.selectedAccountList()?.descripcion,
      supplyNumber: this.receiveDataFromDebts()?.supplyNumber,
      serviceCode: this.receiveDataFromDebts()?.serviceCode,
      exchangeRate: this.exchangeRateText(),
      showExchangeRate: this.exchangeRateText() !== 0,
      expirationDateFormat: this.receiveDataFromDebts()?.expirationDateFormat,
      serviceName: this.receiveDataFromDebts()?.serviceName,
      productTypeId: this.selectedAccountList()?.productTypeId,
      amountNoData: Number((this.getFormControl('amount')?.value || '0').toString().replace(/,/g, '')),
      idFrequentOperation: this.receiveDataFromDebts()?.idFrequentOperation,
      documentNumberNoData: me.receiveDataFromDebts()?.documentNumberNoData,
      clientNameNoData: this.receiveDataFromDebts()?.clientNameNoData,
      paymentNoData: this.receiveDataFromDebts()?.paymentNoData
    };
  }

  btnContinue() {
    const me = this;
    const paymentConfirmData = this.getPaymentConfirmData();

    const gtmTag = {
      ...PAYMENT_CONTINUE_TAG,
      moneda: this.receiveDataFromDebts()?.amount ?? 0,
      monto: this.receiveDataFromDebts()?.currency ?? ''
    };
    me.gtmTagService.pushTagService(gtmTag);

    me.router.navigateByUrl('/home/service-payment/payment-confirm', {
      replaceUrl: true
    });
    me.paymentDataService.selectedAccountList.set(this.selectedAccountList());
    me.paymentDataService.confirmDetailData.set(paymentConfirmData);
  }

  goBack(): void {
    const url = this.validOFBreadCrumb();
    if (url === 'of-home') this.router.navigateByUrl('/home/frecuent-operation');
    else if (url === 'of-details') this.router.navigateByUrl('/home/frecuent-operation/frequent-operations-details');
    else {
      this.router.navigateByUrl('/home/service-payment/available-receipts', {
        state: {
          paymentDetailsToConfirmData: this.receiveDataFromDebts(),
          listDebts: history.state.listDebts,
          supplyNumberInput: this.receiveDataFromDebts()?.supplyNumber,
          serviceCode: this.receiveDataFromDebts()?.serviceCode,
          selectedId: this.receiveDataFromDebts()?.selectedId,
          origin: 'payment-details-to-confirm'
        }
      });
    }
  }

  mapperBreadcrumbs(): void {
    const url = this.validOFBreadCrumb();
    if (url === 'target-detail-products') this.mapperBreadcrumbsHome(breadcrumbPaySpecificCreditCard);
    else if (url === 'account-detail-products') this.mapperBreadcrumbsHome(breadcrumbPaySpecificAccount);
    else if (url === 'of-home') this.mapperBreadcrumbsHome(breadCrumbOFHome);
    else if (url === 'of-details') this.mapperBreadcrumbsHome(breadCrumbOFDetail);
    else this.mapperBreadcrumbsHome(breadcrumbPaySpecific);
  }

  validOFBreadCrumb(): string {
    let url = '';
    const dataOF = history.state.data;
    if (dataOF) {
      url = history.state.origin;
      this.paymentDataService.origin.set(url);
    } else {
      url = this.paymentDataService.origin();
      this.origin.set(url);
    }
    return url;
  }

  mapperBreadcrumbsHome(breadcrumb: any) {
    this.breadcrumbService.setBreadcrumbs(breadcrumb);
  }

  showModalActiveAccount() {
    this.notificationService.showAlertMessageLocate(ALERT_MESSAGE.activeAccount.message, ALERT_MESSAGE.activeAccount.title, 'Ubícanos', 'store');
  }

  toggleDropdown(): void {
    this.isDropdownVisible.update(value => !value);
  }

  onOpenAccount() {
    this.dialog.open(PopupDialogComponent, {
      width: '430px',
      backdropClass: 'dialog-backdrop-dark',
      data: null
    });
  }

  exchangeRate(type: 'BUY' | 'SELL') {
    const me = this;
    const request: ExchangeRateRequest = {
      clientBankIdentifier: this.receiveDataFromDebts()?.companyCode ?? '',
      sourceCurrencyId: VARIABLES.CURRENCY_ID_USD.toString(),
      currencyAlpha3Code: '',
      channelId: '1'
    };

    this.exchangeRateService.getExchangeRate(request).subscribe({
      next: (response: ExchangeRateResponse) => {
        const header = response.exchangeRateResponse.headerResponse;
        const body = response.exchangeRateResponse.bodyResponse;

        if (header.busResponseCode !== '0' || body.length === 0) {
          this.notificationService.showErrorMessage();
          this.hasExchangeRateError = true;
          return;
        }

        this.hasExchangeRateError = false;

        const rates = body[1];
        this.exchangeRateText.set(type === 'BUY' ? rates.buyRate : rates.sellRate);

        me.validateAmount(this.selectedAccountList());
      },
      error: error => {
        this.notificationService.showErrorMessage();
        this.hasExchangeRateError = true;
      }
    });
  }

  buildExchangeRateRequest() {
    return {
      clientBankIdentifier: this.receiveDataFromDebts()?.companyCode ?? '',
      sourceCurrencyId: VARIABLES.CURRENCY_ID_USD,
      currencyAlpha3Code: 'USD',
      channelId: 'WEB'
    };
  }

  canSelect(item: Producto): boolean {
    const isType1or2 = item.productTypeId === 1 || item.productTypeId === 2;
    return !(isType1or2 && item.productStatus !== 'A');
  }

  allowOnlyNumbers(event: KeyboardEvent): void {
    const allowedKeys = ['0', '1', '2', '3', '4', '5', '6', '7', '8', '9', '.'];
    const forbiddenKeys = ['´', '`', '¨'];

    const inputElement = event.target as HTMLInputElement;
    const currentValue = inputElement.value;

    const isCmdCtrl = event.ctrlKey || event.metaKey;
    const isNavigationKey = ['Backspace', 'ArrowLeft', 'ArrowRight', 'Delete'].includes(event.key);
    const isCopyPaste = isCmdCtrl && ['c', 'v', 'x', 'a'].includes(event.key.toLowerCase());

    if (isCopyPaste || isNavigationKey) return;
    if (event.key === '.' && currentValue.includes('.')) event.preventDefault();
    if (!allowedKeys.includes(event.key) || forbiddenKeys.includes(event.key)) event.preventDefault();
  }

  getFormControl(controlName: string) {
    return this.form?.get(controlName);
  }

  closeKeyboard() {
    this.myInputAmount.nativeElement.blur();
  }

  private validateAmountNoData(): void {
    const value = this.form.get('amount')?.value;
    if (!value || value.trim() === '') {
      this.errorMessageAmount = '';
      return;
    }

    const selected = this.selectedAccountList();
    const [integer, decimal] = value.split('.');

    const cleanedInteger = integer ? integer.replace(/,/g, '') : '';

    const limitedInteger = cleanedInteger.length > 6 ? cleanedInteger.substring(0, 6) : cleanedInteger;

    const finalInteger = limitedInteger.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

    let formattedValue = decimal !== undefined ? `${finalInteger}.${decimal}` : finalInteger;

    if (decimal && decimal.length > 2) {
      formattedValue = `${finalInteger}.${decimal.substring(0, 2)}`;
    }

    const parsedValue = formattedValue.includes(',') ? parseFloat(formattedValue.replace(/,/g, '')) : parseFloat(formattedValue);

    if (parsedValue < 1) {
      this.errorMessageAmount = `Monto mínimo S/ 1.00`;
      return;
    }

    const currency = this.receiveDataFromDebts()?.currency === 'S/' ? 604 : 840;

    if (selected) {
      let availableAmount = selected.currencyId === 604 ? selected.totalSoles : selected.totalDolares;

      if (selected.currencyId !== currency && this.exchangeRateText()) {
        if (selected.currencyId === 604 && currency === 840) {
          availableAmount = availableAmount / this.exchangeRateText();
        } else if (selected.currencyId === 840 && currency === 604) {
          availableAmount = availableAmount * this.exchangeRateText();
        }
      }

      if (parsedValue > availableAmount) {
        this.errorMessageAmount = TEXT.MAX_AMOUNT;
        return;
      }
    }

    this.errorMessageAmount = '';
  }

  formatAmount() {
    const control = this.form.get('amount');
    let value = control?.value?.toString().trim();

    if (!value) {
      control?.setValue('', { emitEvent: false });
      return;
    }

    value = value.replace(/,/g, '');

    if (isNaN(Number(value))) {
      control?.setValue('', { emitEvent: false });
      return;
    }

    if (!value.includes('.')) {
      const formatted = Number(value).toFixed(2);
      control?.setValue(formatted, { emitEvent: false });

      const inputEl = document.querySelector<HTMLInputElement>('[formControlName="amount"]');
      if (inputEl) {
        inputEl.dispatchEvent(new Event('input'));
      }
    }
  }

  getMessage(): string {
    let message = '';
    if (Number(this.receiveDataFromDebts()?.idFrequentOperation) > 0) {
      message = 'Antes de continuar con tu transacción, asegúrate de revisar que todos los datos sean correctos.';
    } else {
      message = 'Por seguridad deberás confirmar tus operaciones con tu Token Digital.';
    }
    return message;
  }
}
