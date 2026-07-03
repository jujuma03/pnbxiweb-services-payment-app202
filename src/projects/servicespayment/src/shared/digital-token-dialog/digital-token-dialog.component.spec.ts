import { ComponentFixture, TestBed } from '@angular/core/testing';

import { DigitalTokenDialogComponent } from './digital-token-dialog.component';

describe('DigitalTokenDialogComponent', () => {
  let component: DigitalTokenDialogComponent;
  let fixture: ComponentFixture<DigitalTokenDialogComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [DigitalTokenDialogComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(DigitalTokenDialogComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
