import { ComponentFixture, TestBed } from '@angular/core/testing';

import { InventoryDetailPage } from './inventory-detail-page';

describe('InventoryDetailPage', () => {
  let component: InventoryDetailPage;
  let fixture: ComponentFixture<InventoryDetailPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [InventoryDetailPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(InventoryDetailPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
