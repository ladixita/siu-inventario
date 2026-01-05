import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ReportDashboardPage } from './report-dashboard-page';

describe('ReportDashboardPage', () => {
  let component: ReportDashboardPage;
  let fixture: ComponentFixture<ReportDashboardPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReportDashboardPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ReportDashboardPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
