import { ComponentFixture, TestBed } from '@angular/core/testing';

import { SurveyNpsDialogComponent } from './survey-nps-dialog.component';

describe('SurveyNpsDialogComponent', () => {
  let component: SurveyNpsDialogComponent;
  let fixture: ComponentFixture<SurveyNpsDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [SurveyNpsDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(SurveyNpsDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
