import { Injectable } from '@angular/core';
import { environment } from '../../../../../environments/environment';
import { Router } from '@angular/router';
import { AlertDialogService } from '../confirmation/alert.service';
import { ALERT_MESSAGE, HTTP_STATUS_MESSAGE } from '../../constant/http-status-message';

// Message Types
export type MessageType = 'info' | 'success' | 'warning' | 'error';

@Injectable({
    providedIn: 'root',
})
export class NotificationService {

    noConnectionErrorMessage = 'No se pudo establecer conexión con el servidor';
    unknownErrorMessage = 'Estamos trabajando para solucionarlos a la brevedad. Intenta de nuevo en unos minutos.';
    titleErrorMessage = 'Tenemos problemas en este momento';

    constructor(
        public alertDialogService: AlertDialogService,
        public router: Router,
    ) { }

    handleXhrError(xhr: XMLHttpRequest | any): void {
        const me = this;
        const status = xhr.status;
        me.logXhr(xhr);
        // No server response
        if (status === undefined || status === null || status === 0) {
            me.showXhrErrorMessage(me.noConnectionErrorMessage);
            return;
        }
        // Bad Request: 400
        if (status === 400) {
            this.showBadRequestNotification(xhr);
            return;
        }
        // Authentication Required: 401
        if (status === 401) {
            me.showXhrErrorMessage(me.buildXhrErrorMessage(HTTP_STATUS_MESSAGE.status401));
            return;
        }
        // Not Found: 404
        if (status === 404) {
            me.showXhrErrorMessage(xhr);
            return;
        }
        // Not Found: 403
        if (status === 403) {
            this.showBadRequestNotification(me.buildXhrErrorMessage(HTTP_STATUS_MESSAGE.status403));
            return;
        }
        // Not Found: 405
        if (status === 405) {
            this.showBadRequestNotification(xhr);
            return;
        }
        // Server Error: 500
        if (status === 500) {
            this.showBadRequestNotification(xhr);
            return;
        }
        // Server Error: 502
        if (status === 502) {
            this.showBadRequestNotification(xhr);
            return;
        }
        // Server Error: 503
        if (status === 503) {
            this.showBadRequestNotification(xhr);
            return;
        }
        // Other errors
        me.showXhrErrorMessage(me.unknownErrorMessage);
    }

    // Error 400
    showBadRequestNotification(xhr: XMLHttpRequest | any): void {
        const me = this;
        const error = xhr.error?.toString() === '[object Object]' ? xhr.error : {};
        const message = error.message || HTTP_STATUS_MESSAGE.status400;
        me.showXhrErrorMessage(message);
    }

    private showXhrErrorMessage(message: string): void {
        const alertDialog = this.alertDialogService.openErrorModal({
            title: this.titleErrorMessage,
            message: message,
            primaryButtonText: 'Entendido',
            primaryButtonAction: () => alertDialog?.close(),
        });
    }

    showAlertMessage(message: string, title: string, textButton: string, iconType?: string): void {
        this.alertDialogService.openErrorModal({
            title: title,
            message: message,
            showPrimaryButton: true,
            primaryButtonText: textButton,
            primaryButtonAction: () => { this.handlerRedirect() },
            iconType: iconType,
            showCloseButton: true,
        });
    }

    showAlertMessageLocate(message: string, title: string, textButton: string, iconType?: string): void {
        this.alertDialogService.openErrorModal({
            title: title,
            message: message,
            showPrimaryButton: true,
            primaryButtonText: textButton,
            primaryButtonAction: () => { this.handlerRedirectLocate() },
            iconType: iconType,
            showCloseButton: true,
        });
    }

    showXhrErrorMessageTransfer(message: string, title?: string, iconType?: string, showClose?: boolean): void {
        const dialogRef = this.alertDialogService.openErrorModal({
            title: title ?? this.titleErrorMessage,
            message: message ?? this.titleErrorMessage,
            primaryButtonText: 'Entendido',
            iconType: iconType,
            showCloseButton: showClose || false,
            primaryButtonAction: () => dialogRef.close(),
        });
    }

    showXhrErrorMessageAllowMax(message: string, title?: string, iconType?: string,): void {
        this.alertDialogService.openErrorModal({
            title: title ?? this.titleErrorMessage,
            message: message,
            primaryButtonText: 'Contáctanos',
            iconType: iconType,
            primaryButtonAction: () => { this.handlerRedirect() },
            showSecondaryButton: false,
            showCloseButton: true,
        });
    }

    showMessageInfo(title: string, message: string, iconType?: string, showClose?: boolean): void {
        const dialogRef = this.alertDialogService.openErrorModal({
            title: title,
            message: message,
            primaryButtonText: 'Entendido',
            iconType: iconType,
            showCloseButton: showClose || false,
            primaryButtonAction: () => dialogRef.close(),
        });
    }

    showErrorMessage(iconType?: string, showClose?: boolean): void {
        const dialogRef = this.alertDialogService.openErrorModal({
            title: this.titleErrorMessage,
            message: this.unknownErrorMessage,
            primaryButtonText: 'Entendido',
            iconType: iconType,
            showCloseButton: showClose || false,
            primaryButtonAction: () => dialogRef.close(),
        });
    }

    showMessageInfoGeneral(title: string, message: string, iconType?: string, showClose?: boolean): void {
        const dialogRef = this.alertDialogService.openInfoModal({
            title: title,
            message: message,
            primaryButtonText: 'Entendido',
            iconType: iconType,
            showCloseButton: showClose || false,
            primaryButtonAction: () => dialogRef.close(),
        });
    }

    openOutOfScheduleModal(): void {
        this.alertDialogService.openErrorModal({
            title: ALERT_MESSAGE.messagePAYMENT024.title,
            message: ALERT_MESSAGE.messagePAYMENT024.message,
            showPrimaryButton: true,
            primaryButtonText: 'Entendido',
            primaryButtonAction: () => { this.handlerRedirectHome() },
        });
    }

    handlerRedirect() {
        const phoneNumber = '51988598380';
        const whatsappUrl = `https://wa.me/${phoneNumber}`;
        window.open(whatsappUrl, '_blank', 'noopener,noreferrer')
    }

    handlerRedirectLocate() {
        this.router.navigateByUrl('/home/contact-us/ubicanos', { replaceUrl: true });
    }

    handlerRedirectHome() {
        this.router.navigateByUrl('/home', { replaceUrl: true });
    }

    private buildXhrErrorMessage(message: string): string {
        return this.unknownErrorMessage
            .replace('{message}', message)
    }

    private logXhr(xhr: XMLHttpRequest): void {
        if (!environment.production) {
            console.error(xhr);
        }
    }
}
