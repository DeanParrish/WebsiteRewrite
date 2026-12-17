import { waitForAsync, ComponentFixture, TestBed } from '@angular/core/testing';

import { LoginfirebaseComponent } from './loginfirebase.component';
import { testImports, testProviders } from '../../../testing/test-setup';

describe('LoginfirebaseComponent', () => {
  let component: LoginfirebaseComponent;
  let fixture: ComponentFixture<LoginfirebaseComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ LoginfirebaseComponent ],
      imports: testImports,
      providers: testProviders
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(LoginfirebaseComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
