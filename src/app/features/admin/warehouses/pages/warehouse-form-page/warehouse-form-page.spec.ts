import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WarehouseFormPage } from './warehouse-form-page';

describe('WarehouseFormPage', () => {
  let component: WarehouseFormPage;
  let fixture: ComponentFixture<WarehouseFormPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WarehouseFormPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WarehouseFormPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
