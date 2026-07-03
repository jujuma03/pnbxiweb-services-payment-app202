import { ComponentFixture, TestBed } from '@angular/core/testing';

import { AvailableReceiptsComponent } from './available-receipts.component';

describe('AvailableReceiptsComponent', () => {
  let component: AvailableReceiptsComponent;
  let fixture: ComponentFixture<AvailableReceiptsComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [AvailableReceiptsComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(AvailableReceiptsComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
