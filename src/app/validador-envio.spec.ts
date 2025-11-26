import { TestBed } from '@angular/core/testing';

import { ValidadorEnvio } from './validador-envio';

describe('ValidadorEnvio', () => {
  let service: ValidadorEnvio;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ValidadorEnvio);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
