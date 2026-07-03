import { Component, Inject, OnInit } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { CommonModule } from '@angular/common';
import { URLS } from '../../constant/urls';
import { PopUp } from '../../models/popups.model';

@Component({
  selector: 'lib-popup-dialog',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './popup-dialog.component.html',
  styleUrl: './popup-dialog.component.css'
})
export class PopupDialogComponent implements OnInit{
  currentPopupIndex: number = 0;
  popups: PopUp[] = [];
  slideInterval: any;
  url: string = '';
  tipoPopup: string = '';
  imgRoute: string = '';
  constructor(public dialogRef: MatDialogRef<PopupDialogComponent>, @Inject(MAT_DIALOG_DATA) public data: { popups: PopUp[], tipoPopup: string }) { }

  ngOnInit(): void {
    this.getTipoPopup();
    
    if (this.data.popups && this.data.popups.length > 0) {
      this.popups = this.data.popups;
      this.startAutoSlide();
    }
  }
  getTipoPopup() {
    if (this.data.tipoPopup === 'noTc') {
      this.url = URLS.BANBIF_GET_TC;
      this.imgRoute = '/assets/img/banners/bannertc.jpg';
      this.tipoPopup = 'Solicitar ahora';
    } else if (this.data.tipoPopup === 'noAccounts') {
      this.url = URLS.BANBIF_OPEN_ACCOUNT;
      this.tipoPopup = 'Abre tu cuenta';
      this.imgRoute = '/assets/img/banners/bannerac.jpg';
    }
  }

  closeDialog(): void {
    clearInterval(this.slideInterval);
    this.dialogRef.close();
  }

  openUrl(): void {
    window.open('https://www.banbif.com.pe/personas/abrir-cuenta-digital', '_blank', 'noopener,noreferrer');
  }

  selectPopup(index: number): void {
    this.currentPopupIndex = index;
    this.resetAutoSlide();
  }

  startAutoSlide(): void {
    this.slideInterval = setInterval(() => {
      this.currentPopupIndex = (this.currentPopupIndex + 1) % this.popups.length;
    }, 5000);
  }

  resetAutoSlide(): void {
    clearInterval(this.slideInterval);
    this.startAutoSlide();
  }

}
