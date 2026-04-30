import { TestBed } from '@angular/core/testing';

import { Navbarservar } from './navbarservar';

describe('Navbarservar', () => {
  let service: Navbarservar;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(Navbarservar);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
