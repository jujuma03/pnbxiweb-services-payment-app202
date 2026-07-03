import { CommonModule } from '@angular/common';
import { Component, inject, Inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {
  MAT_DIALOG_DATA,
  MatDialog,
  MatDialogRef,
} from '@angular/material/dialog';
import { NoInternetModalComponent } from '../no-internet-modal/no-internet-modal.component';
import { SurveyNpsService } from '../../services/nps/survey-nps.service';
import { SurveyNpsViewModel } from '../../models/survey-nps-view.model';
import { SaveSurveyRequest, SaveSurveyResponse } from '../../models/survey-nps.model';
import { NoAutocompleteDirective } from '../../directives/noAutocomplete.directive';
import { SingleSpaceDirective } from '../../directives/single-space.directive';
import { questionText } from '../../constant/question-text';
import { SurveySuccessDialogComponent } from '../survey-success-dialog/survey-success-dialog.component';

@Component({
  selector: 'app-survey-nps-dialog',
  standalone: true,
  imports: [
    CommonModule,
    FormsModule,
    SingleSpaceDirective,
    NoAutocompleteDirective
  ],
  templateUrl: './survey-nps-dialog.component.html',
  styleUrl: './survey-nps-dialog.component.scss',
})
export class SurveyNpsDialogComponent {
  isSelectNumber: boolean = false;
  selectedNumber: number | null = null;
  comment: string = '';

  private readonly dialog = inject(MatDialog);

  constructor(
    public dialogRef: MatDialogRef<SurveyNpsDialogComponent>,
    public surveyNpsService: SurveyNpsService,
    @Inject(MAT_DIALOG_DATA) public data: SurveyNpsViewModel,
  ) {}

  close(): void {
    this.sendSurvey(true);
  }

  selectValue(number: number): void {
    this.selectedNumber = number;
    this.isSelectNumber = true;
  }

  sendSurvey(isEmpty: boolean = false): void {
    this.dialogRef.close();

    if (!navigator.onLine) {
      this.offline();
      return;
    }

    const request = this.buildRequest(isEmpty);
    console.log('request', request);

    this.surveyNpsService.saveSurveyNps(request).subscribe({
      next: ({ body }: SaveSurveyResponse) => {
        if (!isEmpty && body?.result) {
          this.openSuccessDialog();
        }
      },
    });
  }

  buildRequest(isEmpty: boolean): SaveSurveyRequest {
    const userAgent =
      typeof window !== 'undefined'
        ? window.navigator.userAgent
        : 'ServerSideRender';

    const navigatorName = this.getNavigator(userAgent);

    if (
      !isEmpty &&
      (this.selectedNumber === null || this.selectedNumber === undefined)
    ) {
      throw new Error(
        'Debe seleccionar una puntuación antes de enviar la encuesta.',
      );
    }

    return {
      IdSerQuest: this.data.idSerQuest,
      Score: isEmpty ? 0 : this.selectedNumber!,
      Comentario: isEmpty ? questionText.noResponse : this.comment,
      Channel: questionText.channel,
      SO: navigatorName,
      Model: '',
    };
  }

  private openSuccessDialog(): void {
    this.dialog.open(SurveySuccessDialogComponent, {
      disableClose: true,
      hasBackdrop: true,
      backdropClass: 'dialog-backdrop-dark',
      autoFocus: false,
      width: '400px',
      maxWidth: '92vw'
    });
  }

  sendComment(): void {
    this.sendSurvey(false);
  }

  getNavigator(ua: string): string {
    if (ua.indexOf('Edg') > -1) {
      return 'Edge';
    } else if (ua.indexOf('Chrome') > -1 && ua.indexOf('Edg') === -1) {
      return 'Chrome';
    } else if (ua.indexOf('Safari') > -1 && ua.indexOf('Chrome') === -1) {
      return 'Safari';
    } else if (ua.indexOf('Firefox') > -1) {
      return 'Firefox';
    } else if (ua.indexOf('MSIE') > -1 || ua.indexOf('Trident') > -1) {
      return 'IE';
    }
    return 'Undefined';
  }

  offline() {
    this.dialog.open(NoInternetModalComponent, {
      hasBackdrop: true,
      backdropClass: 'dialog-backdrop-dark',
      disableClose: true,
    });
  }

  autoResize(event: Event): void {
    const textarea = event.target as HTMLTextAreaElement;
    const minHeight = 64; // px
    textarea.style.height = 'auto';
    textarea.style.height = Math.max(textarea.scrollHeight, minHeight) + 'px';
  }

  handleCommentInput(event: Event): void {
    const textarea = event.target as HTMLTextAreaElement;

    const sanitizedValue = textarea.value.replace(
      /[^a-zA-Z0-9áéíóúÁÉÍÓÚñÑüÜ\s.,;:¿?¡!()\-]/g,
      ''
    );

    this.comment = sanitizedValue;
    textarea.value = sanitizedValue;

    this.autoResize(event);
  }

  get question(): string {
    if (this.selectedNumber === null) return '';
    if (this.selectedNumber >= 0 && this.selectedNumber <= 6)
      return questionText.firstQuestion;
    if (this.selectedNumber >= 7 && this.selectedNumber <= 8)
      return questionText.secondQuestion;
    if (this.selectedNumber >= 9 && this.selectedNumber <= 10)
      return questionText.thirdQuestion;
    return '';
  }
}
