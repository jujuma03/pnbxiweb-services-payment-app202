import { Component, inject } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-no-internet-modal',
  standalone: true,
  imports: [],
  templateUrl: './no-internet-modal.component.html',
})
export class NoInternetModalComponent {
  private readonly dialogRef = inject(MatDialogRef<NoInternetModalComponent>);

  closeSession(): void {
    this.dialogRef.close();
  }
}
