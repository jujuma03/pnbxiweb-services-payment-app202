import { Component, Inject, ViewEncapsulation } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatIconModule } from '@angular/material/icon';
import { CommonModule } from '@angular/common';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Component({
    selector: 'error-dialog',
    templateUrl: './error-dialog.component.html',
    encapsulation: ViewEncapsulation.None,
    standalone: true,
    styleUrl: './error-dialog.component.scss',
    imports: [CommonModule, MatButtonModule, MatDialogModule, MatIconModule]

})
export class ErrorDialogComponent {

    imageMap: { [key: string]: string } = {
        placeholder64x64: './assets/img/other-accounts/64x64.svg',
        warning: './assets/img/other-accounts/warn.svg',
        check: './assets/img/other-accounts/check.svg',
        store: './assets/img/other-accounts/store.svg',
        transactionLimit: './assets/img/credit-card/transaction-limit.svg',
    }

    constructor(
        public dialogRef: MatDialogRef<ErrorDialogComponent>,
        private readonly sanitizer: DomSanitizer,
        @Inject(MAT_DIALOG_DATA) public data: {
            title: string,
            message: string,
            primaryButtonText: string,
            secondaryButtonText?: string,
            showPrimaryButton?: boolean,
            showSecondaryButton?: boolean,
            primaryButtonAction?: () => void
            secondaryButtonAction?: () => void
            iconType?: string,
            showCloseButton?: boolean,
        }
    ) {}

    getIconUrl(iconType?: string): string | null {
        return iconType ? this.imageMap[iconType] || null : null;
    }

    getSanitizedMessage(): SafeHtml {
        return this.sanitizer.bypassSecurityTrustHtml(this.data.message);
    }

    close(): void {
        this.dialogRef.close();
    }

    primaryAction(): void {
        if (this.data.primaryButtonAction) {
            this.data.primaryButtonAction();
        }
        this.dialogRef.close('primary');
    }

    secondaryAction(): void {
        if (this.data.secondaryButtonAction) {
            this.data.secondaryButtonAction();
        }
        this.dialogRef.close('primary');
    }
}