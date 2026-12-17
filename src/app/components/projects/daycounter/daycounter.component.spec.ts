import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { DaycounterComponent } from './daycounter.component';
import { testImports, testProviders } from '../../../../testing/test-setup';

describe('DaycounterComponent', () => {
  let component: DaycounterComponent;
  let fixture: ComponentFixture<DaycounterComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ DaycounterComponent ],
      imports: testImports,
      providers: testProviders
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(DaycounterComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
