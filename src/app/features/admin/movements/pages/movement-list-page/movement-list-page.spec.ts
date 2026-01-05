import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovementListPage } from './movement-list-page';

describe('MovementListPage', () => {
  let component: MovementListPage;
  let fixture: ComponentFixture<MovementListPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovementListPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovementListPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
