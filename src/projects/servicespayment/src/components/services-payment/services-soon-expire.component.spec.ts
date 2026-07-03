import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ServicesSoonExpireComponent } from './services-soon-expire.component';

describe('ServicesSoonExpireComponent', () => {
  let component: ServicesSoonExpireComponent;
  let fixture: ComponentFixture<ServicesSoonExpireComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ServicesSoonExpireComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ServicesSoonExpireComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
