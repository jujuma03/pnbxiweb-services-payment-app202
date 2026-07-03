import { ComponentFixture, TestBed } from '@angular/core/testing';

import { PaymentDetailsToConfirmComponent } from './payment-details-to-confirm.component';

describe('PaymentDetailsToConfirmComponent', () => {
  let component: PaymentDetailsToConfirmComponent;
  let fixture: ComponentFixture<PaymentDetailsToConfirmComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [PaymentDetailsToConfirmComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(PaymentDetailsToConfirmComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
