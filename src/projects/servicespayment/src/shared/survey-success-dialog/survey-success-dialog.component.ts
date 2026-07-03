import { Component } from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';

@Component({
  selector: 'app-survey-success-dialog',
  standalone: true,
  imports: [],
  templateUrl: './survey-success-dialog.component.html',
  styleUrl: './survey-success-dialog.component.scss'
})
export class SurveySuccessDialogComponent {

  constructor(
    public dialogRef: MatDialogRef<SurveySuccessDialogComponent>,
  ) { }

  close(): void {
    this.dialogRef.close();
  }
}
