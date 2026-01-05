import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovementFormPage } from './movement-form-page';

describe('MovementFormPage', () => {
  let component: MovementFormPage;
  let fixture: ComponentFixture<MovementFormPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovementFormPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovementFormPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
