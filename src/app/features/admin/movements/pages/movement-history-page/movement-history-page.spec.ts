import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovementHistoryPage } from './movement-history-page';

describe('MovementHistoryPage', () => {
  let component: MovementHistoryPage;
  let fixture: ComponentFixture<MovementHistoryPage>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovementHistoryPage]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovementHistoryPage);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
