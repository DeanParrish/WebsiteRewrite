import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { RecipepopupComponent } from './recipepopup.component';
import { testImports, testProviders } from '../../../../testing/test-setup';

describe('RecipepopupComponent', () => {
  let component: RecipepopupComponent;
  let fixture: ComponentFixture<RecipepopupComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ RecipepopupComponent ],
      imports: testImports,
      providers: testProviders
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RecipepopupComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
