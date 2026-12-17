import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { RegisterfirebaseComponent } from './registerfirebase.component';
import { testImports, testProviders } from '../../../testing/test-setup';

describe('RegisterfirebaseComponent', () => {
  let component: RegisterfirebaseComponent;
  let fixture: ComponentFixture<RegisterfirebaseComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ RegisterfirebaseComponent ],
      imports: testImports,
      providers: testProviders
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(RegisterfirebaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
