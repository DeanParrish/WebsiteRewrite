import { TestBed } from '@angular/core/testing';

import { AuthGuard } from './authguard.component';
import { testProviders } from '../../testing/test-setup';

describe('AuthGuard', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({ providers: testProviders });
  });

  it('should be created', () => {
    expect(TestBed.inject(AuthGuard)).toBeTruthy();
  });
});
