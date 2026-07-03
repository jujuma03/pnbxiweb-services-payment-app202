import { Component, EventEmitter, inject, Input, Output } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { ConfirmDialogComponent } from '../../shared/confirm-dialog/confirm-dialog.component';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-banbif-bxi-ui-action-buttons',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './banbif-bxi-ui-action-buttons.component.html',
  styleUrl: './banbif-bxi-ui-action-buttons.component.scss'
})
export class BanbifBxiUiActionButtonsComponent {

  @Input() disableConfirm?: boolean = false;
  @Input() confirmButtonText: string = 'Siguiente';
  @Output() onConfirm = new EventEmitter<void>();
  @Input() verticalReverse: boolean = false;
  @Output() onCancelClick = new EventEmitter<void>();
  private readonly dialog = inject(MatDialog);

  onCancel() {

    this.onCancelClick.emit();

    this.dialog.open(ConfirmDialogComponent, {
      hasBackdrop: true,
      backdropClass: 'dialog-backdrop-dark',
      width: '400px',
      disableClose: true,
    });
  }
}
