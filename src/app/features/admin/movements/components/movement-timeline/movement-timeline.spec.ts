import { ComponentFixture, TestBed } from '@angular/core/testing';

import { MovementTimeline } from './movement-timeline';

describe('MovementTimeline', () => {
  let component: MovementTimeline;
  let fixture: ComponentFixture<MovementTimeline>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MovementTimeline]
    })
    .compileComponents();

    fixture = TestBed.createComponent(MovementTimeline);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
