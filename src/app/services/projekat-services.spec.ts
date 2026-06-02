import { TestBed } from '@angular/core/testing';

import { ProjekatServices } from './projekat-services';

describe('ProjekatServices', () => {
  let service: ProjekatServices;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ProjekatServices);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
