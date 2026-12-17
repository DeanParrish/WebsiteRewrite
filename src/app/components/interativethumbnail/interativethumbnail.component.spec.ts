import { ComponentFixture, TestBed, waitForAsync } from '@angular/core/testing';

import { InterativethumbnailComponent } from './interativethumbnail.component';
import { testImports, testProviders } from '../../../testing/test-setup';

describe('InterativethumbnailComponent', () => {
  let component: InterativethumbnailComponent;
  let fixture: ComponentFixture<InterativethumbnailComponent>;

  beforeEach(waitForAsync(() => {
    TestBed.configureTestingModule({
      declarations: [ InterativethumbnailComponent ],
      imports: testImports,
      providers: testProviders
    })
    .compileComponents();
  }));

  beforeEach(() => {
    fixture = TestBed.createComponent(InterativethumbnailComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
