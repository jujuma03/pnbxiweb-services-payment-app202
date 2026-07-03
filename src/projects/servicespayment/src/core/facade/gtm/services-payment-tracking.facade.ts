import { inject, Injectable } from "@angular/core";
import { GTM_AVAILABLE_RECEIPTS_CLICK, GTM_AVAILABLE_RECEIPTS_VIEW } from "projects/servicespayment/src/constant/services-payment-tracking/available-receipts-tracking.constants";
import { GTM_PAY_MADE_CLICK, GTM_PAY_MADE_VIEW } from "projects/servicespayment/src/constant/services-payment-tracking/pay-made-tracking.constants";
import { GTM_PAY_SPECIFIC_SERVICE_CLICK, GTM_PAY_SPECIFIC_SERVICE_VIEW } from "projects/servicespayment/src/constant/services-payment-tracking/pay-specific-service-tracking.constants";
import { GTM_PAYMENT_CONFIRM_CLICK, GTM_PAYMENT_CONFIRM_VIEW, GTM_TOKEN_DIGITAL_CLICK, GTM_TOKEN_DIGITAL_VIEW } from "projects/servicespayment/src/constant/services-payment-tracking/payment-confirm-tracking.constants";
import { GTM_SERVICES_PAYMENT_CLICK, GTM_SERVICES_PAYMENT_VIEW } from "projects/servicespayment/src/constant/services-payment-tracking/services-payment-tracking-home.constants";
import { GtmTagService } from "projects/servicespayment/src/services/gtm-tag.service/gtm-tag.service";

@Injectable({
  providedIn: 'root'
})
export class ServicesPaymentTrackingFacade {
    
        private readonly gtmService = inject(GtmTagService);
    
        //Home
        trackServicesPaymentHome(): void {
            this.gtmService.pushTag(GTM_SERVICES_PAYMENT_VIEW);
        }
        
        trackServicesPaymentClick(serviceName: string, subpaso: string): void {
            const tagged = {
                ...GTM_SERVICES_PAYMENT_CLICK,
                texto_elemento: serviceName,
                subpaso: subpaso
            };

            this.gtmService.pushTag(tagged);
        }

        //PaySpecificService
        trackPaySpecificServiceView(pageName: string, subpaso: string): void {
            const tagged = {
                ...GTM_PAY_SPECIFIC_SERVICE_VIEW,
                pageName: pageName,
                subpaso: subpaso
            };
            this.gtmService.pushTag(tagged);
        }

        trackPaySpecificServiceClick(pageName: string, subpaso: string, selectName: string): void {
            const tagged = {
                ...GTM_PAY_SPECIFIC_SERVICE_CLICK,
                pageName: pageName,
                subpaso: subpaso,
                texto_elemento: selectName
            };

            this.gtmService.pushTag(tagged);
        }

        //AvilableReceipts
        trackAvailableReceiptsView(pageName: string, subpaso: string, previousScreen: string): void {
            const tagged = {
                ...GTM_AVAILABLE_RECEIPTS_VIEW,
                pageName: pageName,
                subpaso: subpaso,
                previousScreen: previousScreen
            };
            this.gtmService.pushTag(tagged);
        }

        trackAvailableReceiptsClick(pageName: string, subpaso: string, previousScreen: string, selectName: string, ): void {
            const tagged = {
                ...GTM_AVAILABLE_RECEIPTS_CLICK,
                pageName: pageName,
                subpaso: subpaso,
                previousScreen: previousScreen,
                texto_elemento: selectName
            };
            this.gtmService.pushTag(tagged);
        }

        //paymentConfirm
        trackPaymentConfirmView(pageName: string, previousScreen: string, paso: string): void {
            const tagged = {
                ...GTM_PAYMENT_CONFIRM_VIEW,
                pageName: pageName,
                previousScreen: previousScreen,
                paso: paso
            };
            this.gtmService.pushTag(tagged);
        }

        trackPaymentConfirmClick(pageName: string, previousScreen: string, paso: string, textButton: string): void {
            const tagged = {
                ...GTM_PAYMENT_CONFIRM_CLICK,
                pageName: pageName,
                previousScreen: previousScreen,
                paso: paso,
                texto_elemento: textButton
            };
            this.gtmService.pushTag(tagged);
        }

        //token digital
        trackTokenDigitalView(pageName: string, previousScreen: string, paso: string): void {
            const tagged = {
                ...GTM_TOKEN_DIGITAL_VIEW,
                pageName: pageName,
                previousScreen: previousScreen,
                paso: paso
            };
            this.gtmService.pushTag(tagged);
        }

        trackTokenDigitalClick(pageName: string, previousScreen: string, paso: string, textButton: string): void {
            const tagged = {
                ...GTM_TOKEN_DIGITAL_CLICK,
                pageName: pageName,
                previousScreen: previousScreen,
                paso: paso,
                texto_elemento: textButton
            };
            this.gtmService.pushTag(tagged);
        }

        //PAY MADE
        trackPayMadeView(pageName: string, previousScreen: string, paso: string): void {
            const tagged = {
                ...GTM_PAY_MADE_VIEW,
                pageName: pageName,
                previousScreen: previousScreen,
                paso: paso
            };
            this.gtmService.pushTag(tagged);
        }

        trackPayMadeClick(pageName: string, previousScreen: string, paso: string, textButton: string): void {
            const tagged = {
                ...GTM_PAY_MADE_CLICK,
                pageName: pageName,
                previousScreen: previousScreen,
                paso: paso,
                texto_elemento: textButton
            };
            this.gtmService.pushTag(tagged);
        }
}