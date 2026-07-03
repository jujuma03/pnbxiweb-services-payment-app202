import { Injectable } from '@angular/core';
import { MatDialog, MatDialogRef } from '@angular/material/dialog';
import { ErrorDialogComponent } from './dialog/error-dialog.component';
import { DialogInfComponent } from './dialog-inf/dialog-inf.component';

@Injectable({
    providedIn: 'root'
})
export class AlertDialogService {
    constructor(private readonly dialog: MatDialog) { }

    openErrorModal({
        title,
        message,
        primaryButtonText,
        secondaryButtonText,
        showPrimaryButton = true,
        showSecondaryButton = false,
        primaryButtonAction,
        secondaryButtonAction,
        iconType,
        showCloseButton,
    }: {
        title: string;
        message: string;
        primaryButtonText: string;
        secondaryButtonText?: string;
        showPrimaryButton?: boolean;
        showSecondaryButton?: boolean;
        primaryButtonAction?: () => void;
        secondaryButtonAction?: () => void;
        iconType?: string;
        showCloseButton?: boolean,
    }): MatDialogRef<ErrorDialogComponent> {
        return this.dialog.open(ErrorDialogComponent, {
            hasBackdrop: true,
            backdropClass: 'dialog-backdrop-dark',
            data: {
                title,
                message,
                primaryButtonText,
                secondaryButtonText,
                showPrimaryButton,
                showSecondaryButton,
                primaryButtonAction,
                secondaryButtonAction,
                iconType,
                showCloseButton,
            },
            disableClose: true,
        });
    }

    openInfoModal({
        title,
        message,
        primaryButtonText,
        secondaryButtonText,
        showPrimaryButton = true,
        showSecondaryButton = false,
        primaryButtonAction,
        secondaryButtonAction,
        iconType,
        showCloseButton,
    }: {
        title: string;
        message: string;
        primaryButtonText: string;
        secondaryButtonText?: string;
        showPrimaryButton?: boolean;
        showSecondaryButton?: boolean;
        primaryButtonAction?: () => void;
        secondaryButtonAction?: () => void;
        iconType?: string;
        showCloseButton?: boolean,
    }): MatDialogRef<DialogInfComponent> {
        return this.dialog.open(DialogInfComponent, {
            hasBackdrop: true,
            backdropClass: 'dialog-backdrop-dark',
            data: {
                title,
                message,
                primaryButtonText,
                secondaryButtonText,
                showPrimaryButton,
                showSecondaryButton,
                primaryButtonAction,
                secondaryButtonAction,
                iconType,
                showCloseButton,
            },
            disableClose: true,
        });
    }
}
