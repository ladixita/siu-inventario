import { ComponentFixture, TestBed } from '@angular/core/testing';

import { StockReportPage } from './stock-report-page';

describe('StockReportPage', () => {
  let component: StockReportPage;
  let fixture: ComponentFixture<StockReportPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [StockReportPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(StockReportPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
