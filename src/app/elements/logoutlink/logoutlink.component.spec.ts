import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { LogoutlinkComponent } from './logoutlink.component';
import { testImports, testProviders } from '../../../testing/test-setup';

describe('LogoutlinkComponent', () => {
  let component: LogoutlinkComponent;
  let fixture: ComponentFixture<LogoutlinkComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ LogoutlinkComponent ],
      imports: testImports,
      providers: testProviders
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LogoutlinkComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
