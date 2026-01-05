import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InventoryReportPage } from './inventory-report-page';

describe('InventoryReportPage', () => {
  let component: InventoryReportPage;
  let fixture: ComponentFixture<InventoryReportPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventoryReportPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InventoryReportPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
