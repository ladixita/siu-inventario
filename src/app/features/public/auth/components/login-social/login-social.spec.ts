import { ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginSocial } from './login-social';

describe('LoginSocial', () => {
  let component: LoginSocial;
  let fixture: ComponentFixture<LoginSocial>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [LoginSocial]
    })
    .compileComponents();

    fixture = TestBed.createComponent(LoginSocial);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
