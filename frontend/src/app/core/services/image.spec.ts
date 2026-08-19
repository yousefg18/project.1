import { TestBed } from '@angular/core/testing';

import { image } from './image';

describe('Image', () => {
  let service: Image;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Image);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
