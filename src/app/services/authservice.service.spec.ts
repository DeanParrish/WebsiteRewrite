import { TestBed } from '@angular/core/testing';

import { AuthService } from './authservice.service';
import { testProviders } from '../../testing/test-setup';

describe('AuthserviceService', () => {
  let service: AuthService;

  beforeEach(() => {
    TestBed.configureTestingModule({ providers: testProviders });
    service = TestBed.inject(AuthService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
