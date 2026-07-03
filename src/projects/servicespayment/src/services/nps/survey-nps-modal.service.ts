import { MatDialog } from "@angular/material/dialog";
import { SurveyNpsService } from "./survey-nps.service";
import { Injectable } from "@angular/core";
import { SurveyNpsRequest, SurveyResponse } from "../../models/survey-nps.model";
import { SurveyNpsDialogComponent } from "../../shared/survey-nps-dialog/survey-nps-dialog.component";

@Injectable({
  providedIn: 'root',
})
export class SurveyNpsModalService {

  constructor(
    private surveyNpsService: SurveyNpsService,
    private dialog: MatDialog
  ) {}

  openSurvey(surveyNpsRequest: SurveyNpsRequest): void {
    this.surveyNpsService.getSurveyNps(surveyNpsRequest).subscribe({
      next: (response: SurveyResponse) => {

        const survey = response?.body?.[0];

        if (!survey || survey.timeLimit > 0) {
          return;
        }

        this.dialog.open(SurveyNpsDialogComponent, {
          disableClose: true,
          hasBackdrop: true,
          backdropClass: 'dialog-backdrop-dark',
          autoFocus: false,
          maxWidth: '92vw',
          data: survey,
        });
      },
      error: () => {},
    });
  }
}
