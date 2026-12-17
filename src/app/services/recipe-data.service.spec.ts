import { TestBed, inject } from '@angular/core/testing';

import { RecipeDataService } from './recipe-data.service';
import { testProviders } from '../../testing/test-setup';

describe('RecipeDataService', () => {
  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [RecipeDataService, ...testProviders]
    });
  });

  it('should be created', inject([RecipeDataService], (service: RecipeDataService) => {
    expect(service).toBeTruthy();
  }));
});
