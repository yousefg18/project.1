import { ComponentFixture, TestBed } from '@angular/core/testing';

import { user } from './user';

describe('User', () => {
  let component: user;
  let fixture: ComponentFixture<user>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [user],
    }).compileComponents();

    fixture = TestBed.createComponent(user);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
