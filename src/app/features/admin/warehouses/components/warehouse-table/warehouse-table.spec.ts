import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WarehouseTable } from './warehouse-table';

describe('WarehouseTable', () => {
  let component: WarehouseTable;
  let fixture: ComponentFixture<WarehouseTable>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WarehouseTable]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WarehouseTable);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
