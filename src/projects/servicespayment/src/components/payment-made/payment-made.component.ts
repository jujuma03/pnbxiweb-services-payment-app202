import { Component, inject, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { GtmTagService } from '../../services/gtm-tag.service/gtm-tag.service';
import { Router } from '@angular/router';
import { BanbifBxiUiFormsDesignComponent } from '../../lib/banbif-bxi-ui-forms-design/banbif-bxi-ui-forms-design.component';
import {
  PAYMENT_DOWNLOAD_CONSTANCY_TAG,
  PAYMENT_OTHER_PAY_TAG,
  PAYMENT_SUCCESSFULLY_PAGE_TAG,
} from '../../core/payment-services-tag';
import { FormItem } from '../../models/form-design.model';
import { ConstancyService } from '../../services/constancy/constancy.service';
import {
  AdditionalData,
  ServicePaymentResponse,
} from '../../models/service-payment.model';
import { PaymentDataService } from '../../services/store/payment.service';
import { SurveyNpsModalService } from '../../services/nps/survey-nps-modal.service';
import { SurveyNpsRequest } from '../../models/survey-nps.model';
import { ServicesPaymentTrackingFacade } from '../../core/facade/gtm/services-payment-tracking.facade';
@Component({
  selector: 'app-payment-made',
  standalone: true,
  imports: [CommonModule, BanbifBxiUiFormsDesignComponent],
  templateUrl: './payment-made.component.html',
  styleUrl: './payment-made.component.scss',
})
export class PaymentMadeComponent implements OnInit {
  public formData = signal<FormItem[]>([]);
  public receiveData = signal<ServicePaymentResponse | null>(null);
  public additionalData = signal<AdditionalData | null>(null);
  public showSuccessMessage = signal<boolean>(false);

  private readonly router = inject(Router);
  private readonly gtmTagService = inject(GtmTagService);
  private readonly constancyService = inject(ConstancyService);
  private readonly paymentDataService = inject(PaymentDataService);
  public readonly surveyModalService = inject(SurveyNpsModalService);
  private readonly ServicesPaymentTrackingFacade = inject(ServicesPaymentTrackingFacade);

  ngOnInit(): void {
    const me = this;
    me.loadPaymentMadeData();
    me.loadServicePage();

    me.loadTagPayMade();
    if (this.receiveData()?.isOFSavedSuccessfully) {
      this.showSuccessMessage.set(true);

      setTimeout(() => {
        this.showSuccessMessage.set(false);
      }, 5000);
    }
    
    this.loadSurveyNps();
  }

  loadPaymentMadeData(): void {
    this.receiveData.set(history.state.data);
    this.additionalData.set(history.state.additionalData);
    this.buildFormData();
  }

  private specificService(): string {
    return this.additionalData()?.serviceName ?? '';
  }

  buildFormData() {
    const me = this;
    me.formData.set([
      { label: 'Monto a cargar', value: this.getCurrencyExchange() + ' ' + String(me.formatNumber(me.additionalData()?.amountExchange ?? 0)), visible: me.additionalData()?.showExchangeRate && me.additionalData()?.productTypeId !== 3 },
      { label: 'Tipo de cambio', value: String((me.additionalData()?.exchangeRate ?? 0).toFixed(4)), visible: me.additionalData()?.showExchangeRate && me.additionalData()?.productTypeId !== 3 },
      { label: 'Pagado a', value: this.additionalData()?.companyName ?? '' },
      { label: 'Servicio', value: this.additionalData()?.serviceName ?? '' },
      {
        label: 'Desde',
        value: me.additionalData()?.accountDescription ?? '',
        extraValue: me.additionalData()?.accountNumber,
      },
      {
        label: 'Titular',
        value: me.additionalData()?.paymentNoData ? me.additionalData()?.clientNameNoData ?? '' : me.additionalData()?.clientName ?? '',
        extraValue: me.additionalData()?.supplyNumber ?? '',
      },
      {
        label: 'Número de recibo',
        value: me.additionalData()?.receiptNumber ?? '',
      },
      {
        label: 'Código de operación',
        value: me.receiveData()?.paymentNumber ?? '',
      },
    ]);
  }

  loadTagPayMade() {
    const specificService = this.specificService();

    this.ServicesPaymentTrackingFacade.trackPayMadeView(
      `Pagar:${specificService}:PagoExitoso`,
       `Pagar:${specificService}:TokenDigital`, 
       specificService);
  }

  getCurrencyExchange() {
    const exchangeRate = this.additionalData()?.exchangeRate ?? 0;
    const currency = this.receiveData()?.currency;

    if (exchangeRate > 0) {
      if (currency === 'SOL') return 'US$';
      if (currency === 'USD') return 'S/';
    }

     return currency === 'USD' ? 'US$' : 'S/';
  }

  formatNumber(value: number): string {
    return new Intl.NumberFormat('en-US', {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  }

  formatDate(dateString: string): string {
    if (!dateString) return '';

    let date: Date;

    if (/^\d+$/.test(dateString)) {
      date = new Date(Number(dateString));
    } else {
      date = new Date(dateString.replace(' ', 'T'));
    }

    if (isNaN(date.getTime())) {
      return '';
    }

    const formatter = new Intl.DateTimeFormat('es-PE', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: true,
    });

    let formattedDate = formatter.format(date);

    return formattedDate
      .replace(', ', ' - ')
      .replace(/\b([ap])\.?\s?m\.?/gi, '$1. m.');
  }

  getCurrencyId(): string {
    return this.receiveData()?.currency === 'SOL' ? 'S/' : 'US$';
  }

  loadServicePage() {
    this.gtmTagService.pushTagService(PAYMENT_SUCCESSFULLY_PAGE_TAG);
  }

  downloadConstancy() {
    const specificService = this.specificService();

    this.ServicesPaymentTrackingFacade.trackPayMadeClick(
      `Pagar:${specificService}:PagoExitoso`,
      `Pagar:${specificService}:TokenDigital`, 
      specificService,
      'Descargar Constancia');


    const me = this;

    me.constancyService.generateConstancy({
      paidTo: me.additionalData()?.companyName ?? '',
      service: me.additionalData()?.serviceName ?? '',
      from: {
        name: me.additionalData()?.accountDescription ?? '',
        accountNumber: me.additionalData()?.accountNumber ?? '',
      },
      titular: {
        name: me.additionalData()?.paymentNoData ? me.additionalData()?.clientNameNoData ?? '' : me.additionalData()?.clientName ?? '',
        accountNumber: me.additionalData()?.supplyNumber ?? '',
      },
      receiptNumber: me.additionalData()?.receiptNumber ?? '',
      operationCode: me.receiveData()?.paymentNumber ?? '',
      currencyId: me.getCurrencyId(),
      productTypeId: me.additionalData()?.productTypeId ?? 0,
      currencyIdExchange: me.getCurrencyExchange(),
      amount: me.receiveData()?.payments?.[0]?.amount ?? 0,
      operationDate: me.formatDate(me.receiveData()?.paymentDate ?? ''),
      amountExchange: me.formatNumber(me.additionalData()?.amountExchange ?? 0),
      exchangeRate: (me.additionalData()?.exchangeRate ?? 0).toFixed(4),
      showExchangeRate: me.additionalData()?.showExchangeRate ?? false,
    });
  }

  makeOtherPayment() {
    const specificService = this.specificService();

    this.ServicesPaymentTrackingFacade.trackPayMadeClick(
      `Pagar:${specificService}:PagoExitoso`,
      `Pagar:${specificService}:TokenDigital`, 
      specificService,
      'RealizarOtroPago');

    const me = this;

    me.paymentDataService.clearData();
    me.router.navigateByUrl('/home/service-payment', { replaceUrl: true });
  }

  goHome() {
    this.router.navigateByUrl('/home', { replaceUrl: true });
  }

  loadSurveyNps(): void {
    const request: SurveyNpsRequest = {
      CodTransService: 'PagServB'
    };

    this.surveyModalService.openSurvey(request);
  }
}
