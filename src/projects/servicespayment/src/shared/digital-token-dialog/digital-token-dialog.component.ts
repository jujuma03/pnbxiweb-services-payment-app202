import { Component, Inject, inject, OnInit, signal } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialog, MatDialogRef } from '@angular/material/dialog';
import { FormsModule } from '@angular/forms';
import { CommonModule, Location } from '@angular/common';
import { ViewTokenDigitalComponent } from '../view-token-digital/view-token-digital.component';
import { KEYS, SCOPES } from '../../constant/text';
import { AuthService } from '@auth0/auth0-angular';
import { environment } from 'environments/environment';
import { CryptoService } from '../../utils/crypto.service';
import { NoInternetModalComponent } from '../no-internet-modal/no-internet-modal.component';
import { ServicesPaymentTrackingFacade } from '../../core/facade/gtm/services-payment-tracking.facade';

@Component({
  selector: 'app-digital-token-dialog',
  standalone: true,
  imports: [FormsModule, CommonModule],
  templateUrl: './digital-token-dialog.component.html',
  styleUrl: './digital-token-dialog.component.scss'
})
export class DigitalTokenDialogComponent implements OnInit {

  public readonly token = signal<string[]>(Array(6).fill(''));
  public readonly mfaToken = signal<string>('');
  public readonly isButtonDisabled = signal<boolean>(true);
  public readonly numbers = signal<number[]>([]);

  private readonly dialogRef = inject(MatDialogRef<DigitalTokenDialogComponent>);
  private readonly cryptoService = inject(CryptoService);
  private readonly dialog = inject(MatDialog);
  private readonly location = inject(Location);
  private readonly auth = inject(AuthService);
  private readonly ServicesPaymentTrackingFacade = inject(ServicesPaymentTrackingFacade);

  constructor(
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  ngOnInit(): void {
    const me = this;
    me.shuffleNumbers();
  }

  shuffleNumbers() {
    const shuffled = Array.from({ length: 10 }, (_, i) => i);
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    this.numbers.set(shuffled);
  }

  closeDialog(): void {
    this.dialogRef.close();
  }

  onKeyPress(value: number) {
    if (this.token().filter(val => val !== '').length < 6) {
      const firstEmptyIndex = this.token().findIndex(val => val === '');
      this.token()[firstEmptyIndex] = value.toString();
    }
    this.updateButtonState();
  }

  onBackPress() {
    const lastFilledIndex = this.token().findIndex(val => val === '');

    if (lastFilledIndex === -1) {
      this.token()[5] = '';
    } else if (lastFilledIndex > 0) {
      this.token()[lastFilledIndex - 1] = '';
    }
    this.updateButtonState();
  }

  onClear(): void {
    this.token.set(Array(6).fill(''));
    this.updateButtonState();
  }

  private specificService(): string {
    return this.data?.receivedData?.serviceName ?? '';
  }

  async sendCode() {
    const specificService = this.specificService();

    this.ServicesPaymentTrackingFacade.trackTokenDigitalClick(
      `Pagar:${specificService}:TokenDigital`,
      `Pagar:Servicios:${specificService}`,
      specificService,
      'Confirmar'
    );

    if (!navigator.onLine) {
      this.offline();
      return;
    }

    const path_return = this.location.path();
    const path = path_return.includes("?") ? path_return.split("?")[0] : path_return;
    const formValues = this.data.formValues;
    const mergedData = {
      ...this.data.receivedData,
      ...formValues,
      selectedAccount: this.data.selectedAccountList
    };

    const encrypted = this.cryptoService.encrypt(JSON.stringify(mergedData));
    sessionStorage.setItem(KEYS.c8R9y1P7t0_K3yP4YmEnt9, encrypted);


    const scope = SCOPES.SERVICE_PAYMENT_SCOPE;
    this.auth.loginWithRedirect({
      appState: { target: `${path}?rpt=0` },
      authorizationParams: {
        scope: scope,
        audience: environment.auth.audience,
        'ext-otp': this.token().join(''),
        'ext-target': `${path.startsWith("/") ? path.slice(1) : path}`
      }
    });
  }

  private updateButtonState(): void {
    this.isButtonDisabled.set(this.token().filter(val => val !== '').length !== 6)
  }

  offline() {
    this.dialog.open(NoInternetModalComponent, {
      hasBackdrop: true,
      backdropClass: 'dialog-backdrop-dark',
      disableClose: true,
    });
  }

  viewTokenDigital() {
    const specificService = this.specificService();

    this.ServicesPaymentTrackingFacade.trackTokenDigitalClick(
      `Pagar:${specificService}:TokenDigital`,
      `Pagar:Servicios:${specificService}`,
      specificService,
      'Donde encontrar tu token digital'
    );
    const me = this;
    me.dialog.open(ViewTokenDigitalComponent, {
      hasBackdrop: true,
      backdropClass: 'dialog-backdrop-none',
      width: '438px',
      height: '713px',
      disableClose: true,
    });
  }
}
