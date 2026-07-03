import {
  Component,
  ElementRef,
  HostListener,
  inject,
  OnInit,
  signal,
  ViewChild,
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { BreadcrumbService } from '../../core/utils/breadcrumb.service';
import { GtmTagService } from '../../services/gtm-tag.service/gtm-tag.service';
import { Router } from '@angular/router';
import {
  breadcrumbPaySpecific,
  breadcrumbPaySpecificAccount,
  breadcrumbPaySpecificCreditCard,
} from '../../core/service_payment_breadcrumbs';
import { BanbifBxiUiTitleComponent } from '../../lib/banbif-bxi-ui-title/banbif-bxi-ui-title.component';
import { BanbifBxiUiActionButtonsComponent } from '../../lib/banbif-bxi-ui-action-buttons/banbif-bxi-ui-action-buttons.component';
import { BanbifBxiUiMessageComponent } from '../../lib/banbif-bxi-ui-message/banbif-bxi-ui-message.component';
import { PaymentService } from '../../services/payment/payment.service';
import { ApiResponse, Service } from '../../models/services.model';
import { HeadersDataDebt } from '../../models/headers.model';
import { BanbifBxiUiSelectButtonComponent } from '../../lib/banbif-bxi-ui-select-button/banbif-bxi-ui-select-button.component';
import { Debts } from '../../models/debts.model';
import { TEXT, TEXT_MESSAGE, VARIABLES } from '../../constant/text';
import { NotificationService } from '../../services/notification/notification.service';
import { MatDialogRef } from '@angular/material/dialog';
import { AlertDialogService } from '../../services/confirmation/alert.service';
import { ErrorDialogComponent } from '../../services/confirmation/dialog/error-dialog.component';
import { PaymentDataService } from '../../services/store/payment.service';
import { LOAD_SPECIFIC_SERVICE_TAG } from '../../core/payment-services-tag';
import { ERROR_HANDLERS } from '../payment-confirm/error-handlers';
import { ServicesPaymentTrackingFacade } from '../../core/facade/gtm/services-payment-tracking.facade';

@Component({
  selector: 'app-pay-specific-service',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    BanbifBxiUiTitleComponent,
    BanbifBxiUiActionButtonsComponent,
    BanbifBxiUiMessageComponent,
    BanbifBxiUiSelectButtonComponent,
  ],
  templateUrl: './pay-specific-service.component.html',
  styleUrl: './pay-specific-service.component.scss',
})
export class PaySpecificServiceComponent implements OnInit {
  @ViewChild('myInput') myInput!: ElementRef;
  @HostListener('keydown', ['$event'])
  onKeydown(event: KeyboardEvent) {
    if (event.key === 'Dead' || event.key === '´' || event.key === '¨' || event.key === '`' || event.key === '^') {
      this.errorMessage.set(TEXT.VALID_INPUT);
    }
  }
  public isMac: boolean = false;
  public selectedItem = signal<Service | null>(null);
  public errorMessage = signal<string>('');
  public inputFocus = signal(false);
  public isServiceOpen = signal(false);
  public listServices = signal<Service[]>([]);
  public supplyNumberInput = signal<string>('');
  public isFocused = signal<boolean>(false);
  public selectedCompanyName = signal<string>('');
  public isComposing = signal<boolean>(false);
  public selectedCategory = signal<string>('');
  private readonly breadcrumbService = inject(BreadcrumbService);
  private readonly router = inject(Router);
  private readonly gtmTagService = inject(GtmTagService);
  private readonly paymentService = inject(PaymentService);
  private readonly notificationService = inject(NotificationService);
  private readonly alertDialog = inject(AlertDialogService);
  private readonly paymentDataService = inject(PaymentDataService);
  private readonly ServicesPaymentTrackingFacade = inject(ServicesPaymentTrackingFacade);
  /**
   *
   */
  constructor() {
    this.isMac = /Mac/.test(navigator.platform);
  }

  ngOnInit(): void {
    const me = this;
    me.mapperBreadcrumbs();
    me.listServices.set(this.paymentDataService.listServices());
    me.selectedCompanyName.set(this.paymentDataService.selectedCompanyName());
    me.selectedCategory.set(this.paymentDataService.selectedCategory());

    me.tagPayServicePage();

    if (this.listServices().length === 0) {
      this.router.navigate(['/home/service-payment'], { replaceUrl: true });
    }

    if (
      this.selectedItem !== null &&
      history.state.origin === 'available-receipts'
    ) {
      this.supplyNumberInput.set(this.paymentDataService.supplyNumberInput());
      this.selectedItem.set(this.paymentDataService.selectedServiceItem());
    }

    if (this.listServices().length === 1) {
      this.selectedItem.set(this.listServices()[0]);
      this.validateInput();
    }
  }

  closeKeyboard() {
    this.myInput.nativeElement.blur();
  }

  get isSingleItem(): boolean {
    return this.listServices().length === 1;
  }

  handleBeforeInput(event: InputEvent): void {
    // bloquear cualquier carácter de espacio tecleado
    if (event.inputType === 'insertText' && /\s/.test(event.data ?? '')) {
      event.preventDefault();
    }
    if (event.inputType === 'insertFromPaste' || event.inputType === 'insertFromDrop') {
      event.preventDefault();
    }
  }

  // VALIDACIÓN DESDE BACK
  validateInput() {

    const value = this.supplyNumberInput().replace(/\s+/g, '');

    this.supplyNumberInput.set(value);

    if (!value) {
      this.errorMessage.set('');
      return;
    }

    const pattern =
      this.selectedField?.regularExpression ||
      '^[a-zA-Z0-9ñÑ]*$';

    const regex = new RegExp(pattern);

    if (!regex.test(value)) {

      this.errorMessage.set(
        this.selectedField?.allowedCharactersMessage ||
        TEXT.VALID_INPUT
      );

    } else {
      this.errorMessage.set('');
    }
  }

  // validateInput() {
  //   this.supplyNumberInput.set(
  //     this.supplyNumberInput().replace(/\s+/g, '')
  //   );
  //   const regex = /^[a-zA-Z0-9ñÑ]*$/;
  //   if (!regex.test(this.supplyNumberInput())) {
  //     this.errorMessage.set(TEXT.VALID_INPUT);
  //   } else {
  //     this.errorMessage.set('');
  //   }
  // }

  blockEmptyPaste(event: ClipboardEvent): void {
    // impedir acción por defecto
    event.preventDefault();

    // obtener texto pegado (soporta iOS/Safari)
    const raw = event.clipboardData
      ? event.clipboardData.getData('text/plain')
      : (window as any).clipboardData?.getData('Text') || '';


    const cleaned = raw.replace(/\s+/g, '');
    if (!cleaned) {
      return; // nada que pegar
    }

    const input = event.target as HTMLInputElement;
    const current = this.supplyNumberInput();
    const max = input.maxLength > 0 ? input.maxLength : 15;
    const selectionStart = input.selectionStart ?? current.length;
    const selectionEnd = input.selectionEnd ?? selectionStart;
    const baseLen = current.length - (selectionEnd - selectionStart);
    const allowedCount = Math.max(0, max - baseLen);

    if (allowedCount <= 0) {
      return; // ya no cabe nada
    }

    const toInsert = cleaned.slice(0, allowedCount);

    const newValue =
      current.slice(0, selectionStart) +
      toInsert +
      current.slice(selectionEnd);
    this.supplyNumberInput.set(newValue);

    input.value = newValue;
    const cursorPos = selectionStart + toInsert.length;
    setTimeout(() => {
      input.setSelectionRange(cursorPos, cursorPos);
      input.dispatchEvent(new Event('input'));
    }, 0);
  }

  btnContinue() {
    const serviceName =
      this.selectedCompanyName();

    const category =
      this.selectedCategory();

    this.ServicesPaymentTrackingFacade.trackPaySpecificServiceClick(
      `Pagar:Servicios:${serviceName}`,
      `${category}`,
      `Siguiente`
    );

    const me = this;
    me._loadDebts();
  }
  btnCancel(): void {
    const serviceName =
      this.selectedCompanyName();

    const category =
      this.selectedCategory();

    this.ServicesPaymentTrackingFacade.trackPaySpecificServiceClick(
      `Pagar:Servicios:${serviceName}`,
      `${category}`,
      `Cancelar`
    );
  }

  tagPayServicePage() {
    const serviceName =
      this.selectedCompanyName();

    const category =
      this.selectedCategory();
    this.ServicesPaymentTrackingFacade.trackPaySpecificServiceView(`Pagar:Servicios:${serviceName}`, `${category}`);
  }

  // LIMPIEZA DE COMBOX
  selectService(oSelectedService: Service): void {
    const serviceName =
      this.selectedCompanyName();

    const category =
      this.selectedCategory();
      
    this.ServicesPaymentTrackingFacade.trackPaySpecificServiceClick(
      `Pagar:Servicios:${serviceName}`,
      `${category}`,
      `${oSelectedService.description}`
    );
    this.isServiceOpen.set(false);
    this.selectedItem.set(oSelectedService);
    this.supplyNumberInput.set('');
    this.errorMessage.set('');
  }
  // selectService(oSelectedService: Service): void {
  //   const me = this;
  //   me.isServiceOpen.set(false);
  //   me.selectedItem.set(oSelectedService);
  // }

  _loadDebts(): void {
    const me = this;
    const data = this.buildHeaderDebts();
    me.paymentService.getDebts(data).subscribe({
      next: (response: ApiResponse<Debts>) => {
        const code = response.meta.mensajes[0].codigo;
        me.handleSuccessDebts(code, response);
      },
      error: () => me.handleErrorDialog(),
    });
  }

  private buildHeaderDebts(): HeadersDataDebt {
    const me = this;

    return {
      SupplyNumber: encodeURIComponent(me.supplyNumberInput()),
      ServiceCode: me.selectedItem()!.code,
      CompanyDocument: me.selectedItem()!.company.document,
      ServiceName: me.selectedItem()!.description,
      CompanyCode: me.selectedItem()!.company.code,
      CompanyName: me.selectedItem()!.company.name,
    };
  }

  goBack(): void {
    this.paymentDataService.clearData();
    this.router.navigateByUrl('home/service-payment', {
      state: { origin: 'pay-specific-service' },
      replaceUrl: true,
    });
  }

  toggleSelectService(): void {
    this.isServiceOpen.update(value => !value);
  }

  mapperBreadcrumbs(): void {
    const url = this.paymentDataService.origin();
    if (url === 'target-detail-products')
      this.mapperBreadcrumbsHome(breadcrumbPaySpecificCreditCard);
    else if (url === 'account-detail-products')
      this.mapperBreadcrumbsHome(breadcrumbPaySpecificAccount);
    else this.mapperBreadcrumbsHome(breadcrumbPaySpecific);
  }

  mapperBreadcrumbsHome(breadcrumb: any) {
    this.breadcrumbService.setBreadcrumbs(breadcrumb);
  }

  handleSuccessDebts(code: string, response: ApiResponse<Debts>): void {
    const me = this;
    if (code === VARIABLES.SUCCESS_CODE && response.datos) {
      me.handleNavigateTo(response);
    }  else {
      const handlers = ERROR_HANDLERS(me, response);
            (handlers[code] || (() => me.handleErrorDialog()))();
    }
  }

  handleNavigateTo(response: ApiResponse<Debts>): void {
    this.paymentDataService.listDebts.set(response.datos);
    this.paymentDataService.supplyNumberInput.set(this.supplyNumberInput());
    this.paymentDataService.selectedServiceItem.set(this.selectedItem());

    this.router.navigate(['/home/service-payment/available-receipts'], {
      replaceUrl: true,
    });
  }

  handleErrorDialog() {
    this.notificationService.showXhrErrorMessageTransfer(TEXT_MESSAGE.ERROR);
  }

  showXhrErrorMessageDebts(
    message: string,
    title?: string,
    iconType?: string,
    showClose?: boolean,
  ): void {
    const dialogRef = this.alertDialog.openErrorModal({
      title: title ?? '',
      message: message,
      primaryButtonText: 'Entendido',
      iconType: iconType,
      showCloseButton: showClose || false,
      primaryButtonAction: () => this.handleCloseDialog(dialogRef),
    });
  }

  handleCloseDialog(dialogRef: MatDialogRef<ErrorDialogComponent>): void {
    dialogRef.close();
    this.supplyNumberInput.set('');
  }

  _loadGtmTag(elementType: string, eventType: string, elementText?: string) {
    const gtmTag = {
      ...LOAD_SPECIFIC_SERVICE_TAG,
      event: eventType === 'visualizar' ? 'virtualPage' : 'select_content',
      tipo_elemento: elementType,
      tipo_evento: eventType,
      ...(elementText && { texto_elemento: elementText }),
    };

    this.gtmTagService.pushTagService(gtmTag);
  }

  get selectedServiceLabel(): string {
    return this.selectedItem()?.description ?? 'Selecciona un servicio';
  }

  get selectedField() {
    return this.selectedItem()?.field?.[0];
  }

  clearInput() {
    this.supplyNumberInput.set('');
    this.validateInput();
  }
}
