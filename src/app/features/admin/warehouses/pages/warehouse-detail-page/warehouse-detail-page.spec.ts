import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WarehouseDetailPage } from './warehouse-detail-page';

describe('WarehouseDetailPage', () => {
  let component: WarehouseDetailPage;
  let fixture: ComponentFixture<WarehouseDetailPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WarehouseDetailPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WarehouseDetailPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
