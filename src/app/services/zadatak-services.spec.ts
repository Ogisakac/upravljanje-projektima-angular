import { TestBed } from '@angular/core/testing';

import { ZadatakServices } from './zadatak-services';

describe('ZadatakServices', () => {
  let service: ZadatakServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ZadatakServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
