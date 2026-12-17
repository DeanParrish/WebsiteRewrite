import { TestBed, inject } from '@angular/core/testing';

import { CustomerDataService } from './customer-data.service';
import { testProviders } from '../../testing/test-setup';

describe('CustomerDataService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [CustomerDataService, ...testProviders]
    });
  });

  it('should be created', inject([CustomerDataService], (service: CustomerDataService) => {
    expect(service).toBeTruthy();
  }));
});
