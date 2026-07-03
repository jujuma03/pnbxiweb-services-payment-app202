import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaySpecificServiceComponent } from './pay-specific-service.component';

describe('PaySpecificServiceComponent', () => {
  let component: PaySpecificServiceComponent;
  let fixture: ComponentFixture<PaySpecificServiceComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaySpecificServiceComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaySpecificServiceComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
