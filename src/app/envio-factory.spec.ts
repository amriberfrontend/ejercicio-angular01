import { TestBed } from '@angular/core/testing';

import { EnvioFactory } from './envio-factory';

describe('EnvioFactory', () => {
  let service: EnvioFactory;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(EnvioFactory);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
