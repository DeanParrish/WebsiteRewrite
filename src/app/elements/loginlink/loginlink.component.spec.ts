import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginlinkComponent } from './loginlink.component';
import { testImports, testProviders } from '../../../testing/test-setup';

describe('LoginlinkComponent', () => {
  let component: LoginlinkComponent;
  let fixture: ComponentFixture<LoginlinkComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ LoginlinkComponent ],
      imports: testImports,
      providers: testProviders
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LoginlinkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
