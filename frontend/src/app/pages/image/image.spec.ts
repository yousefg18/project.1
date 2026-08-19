import { ComponentFixture, TestBed } from '@angular/core/testing';

import { image, } from './image';

describe('Image', () => {
  let component: image;
  let fixture: ComponentFixture<image>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [image],
    }).compileComponents();

    fixture = TestBed.createComponent(image);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
