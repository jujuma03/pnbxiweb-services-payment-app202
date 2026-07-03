import { Component, Inject } from '@angular/core';
import { MAT_DIALOG_DATA, MatDialogRef } from '@angular/material/dialog';
import { Router } from '@angular/router';

@Component({
  selector: 'app-confirm-dialog',
  standalone: true,
  imports: [],
  templateUrl: './confirm-dialog.component.html',
  styleUrl: './confirm-dialog.component.scss'
})
export class ConfirmDialogComponent {

  constructor(
    public dialogRef: MatDialogRef<ConfirmDialogComponent>,
    public router: Router,
    @Inject(MAT_DIALOG_DATA) public data: any
  ) { }

  close(): void {
    this.dialogRef.close();
  }

  goCancel(): void {
    const me = this;
    me.data ? me.goTransferHome() : me.goHome();
  }

  goTransferHome() {
    const me = this;
    me.router.navigateByUrl('/home/other-card-pay/pay-credit-card', { replaceUrl: true });
    me.dialogRef.close();
  }

  goHome() {
    const me = this;
    me.router.navigate(['/home']);
    me.dialogRef.close();
  }
}
